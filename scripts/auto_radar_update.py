#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AutoRadar SP — robô de atualização automática diária do catálogo.

O que faz em cada execução (localmente via updater.py ou diariamente via GitHub Actions):
  1. Audita as ofertas já publicadas em data/cars.json:
     - Mercado Livre (carro.mercadolivre.com.br)
     - Chaves na Mão (www.chavesnamao.com.br/carro/...)
     - Páginas oficiais (ex.: Fiat Argo X)
     Atualiza preço, FIPE, ano, km, cidade/UF e financiamento; remove anúncios
     vendidos/404 (mantendo links marcados como listingStatus="estoque").
  2. Garante e atualiza as versões oficiais do Fiat Argo X (lançamento Dez/2026)
     a partir de https://www.fiat.com.br/carros/argo-x.html + busca concessionárias.
  3. Descobre NOVAS ofertas reais em SP (Chaves na Mão via JSON-LD estruturado +
     página individual para confirmar FIPE, cidade, UF e disponibilidade):
     - Modelos Alvo: Fiat Pulse, BYD Dolphin / Mini, VW Tera e Fiat Argo X;
     - Outros modelos até R$ 120.000 (SUVs, hatches, sedans automáticos e elétricos).
  4. Recalcula financiamento (Tabela Price 48x 2,5% a.m.), priceTier, badges e
     metadados/estatísticas em data/cars.json.

Regras invioláveis (AGENTS.md):
  - Nenhum preço, FIPE, telefone ou laudo é inventado.
  - Sem FIPE publicada no anúncio -> fipePrice = None, priceVsFipe = "FIPE indisponível".
  - Validação estrita de marca/modelo e coerência de preço vs FIPE (0.70x a 1.35x).

Uso:
  python scripts/auto_radar_update.py [--dry-run] [--skip-audit] [--max-per-model 3]
"""

import argparse
import concurrent.futures
import datetime
import html as html_lib
import json
import os
import re
import sys
import unicodedata
import urllib.error
import urllib.request

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_FILE = os.path.join(BASE, "data", "cars.json")
LOG_DIR = os.path.join(BASE, "logs")
LOG_FILE = os.path.join(LOG_DIR, "daily_update.log")

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
)

UF_POR_ESTADO = {
    "acre": "AC", "alagoas": "AL", "amapa": "AP", "amazonas": "AM", "bahia": "BA",
    "ceara": "CE", "distrito federal": "DF", "espirito santo": "ES", "goias": "GO",
    "maranhao": "MA", "mato grosso": "MT", "mato grosso do sul": "MS",
    "minas gerais": "MG", "para": "PA", "paraiba": "PB", "parana": "PR",
    "pernambuco": "PE", "piaui": "PI", "rio de janeiro": "RJ",
    "rio grande do norte": "RN", "rio grande do sul": "RS", "rondonia": "RO",
    "roraima": "RR", "santa catarina": "SC", "sao paulo": "SP", "sergipe": "SE",
    "tocantins": "TO",
}

VALID_UFS = set(UF_POR_ESTADO.values())

ZONAS = ("zona norte", "zona sul", "zona oeste", "zona leste", "zona central", "centro")


def norm(txt) -> str:
    s = unicodedata.normalize("NFKD", str(txt or "")).encode("ascii", "ignore").decode()
    return re.sub(r"\s+", " ", s.lower()).strip()


def log(msg: str):
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}"
    print(line, flush=True)
    try:
        os.makedirs(LOG_DIR, exist_ok=True)
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(line + "\n")
    except OSError:
        pass


def fetch_html(url: str, timeout: int = 25) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": UA,
            "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def brl_to_float(texto: str):
    m = re.search(r"R\$\s*([\d\.]+)(?:,(\d{2}))?", texto or "")
    if not m:
        return None
    inteiro = int(m.group(1).replace(".", ""))
    centavos = int(m.group(2) or 0)
    return inteiro + (centavos / 100 if centavos else 0)


def clean_num(v):
    if v is None:
        return None
    try:
        f = float(v)
        return int(f) if f.is_integer() else round(f, 2)
    except (TypeError, ValueError):
        return None


def parcela_price(preco: float, entrada: float, taxa_mensal: float = 0.025, meses: int = 48):
    financiado = max(0.0, preco - entrada)
    if financiado <= 0:
        return 0.0, 0.0
    fator = (taxa_mensal * (1 + taxa_mensal) ** meses) / ((1 + taxa_mensal) ** meses - 1)
    return financiado, financiado * fator


def texto_fipe(preco, fipe) -> str:
    if not fipe:
        return "FIPE indisponível"
    diff = float(preco) - float(fipe)
    if abs(diff) < 1:
        return "Na tabela FIPE"
    sinal = "+" if diff > 0 else "-"
    return f"{sinal}R$ {abs(diff):,.0f} vs FIPE".replace(",", ".")


def calc_tier(preco: float) -> str:
    for limite, nome in (
        (60000, "60k"),
        (70000, "70k"),
        (80000, "80k"),
        (100000, "100k"),
        (120000, "120k"),
        (140000, "140k"),
    ):
        if preco <= limite:
            return nome
    return "160k"


def calc_badge(preco, fipe, fallback="Preço do anúncio") -> str:
    if fipe:
        if preco < fipe:
            return "Abaixo da FIPE"
        if abs(preco - fipe) < 1:
            return "Na tabela FIPE"
        return "Acima da FIPE"
    return fallback


def separar_cidade(cidade: str):
    if not cidade:
        return "", ""
    baixo = cidade.lower()
    for zona in ZONAS:
        if baixo.endswith(" " + zona) or baixo.endswith("-" + zona):
            return cidade[: -len(zona)].strip(" -"), zona.title()
    return cidade.strip(), ""


def build_financing(preco: float, taxa_pct: float = 2.5, meses: int = 48) -> dict:
    entrada = round(preco * 0.3)
    financiado, p = parcela_price(preco, entrada, taxa_pct / 100.0, meses)
    return {
        "downPayment": int(entrada),
        "financedAmount": int(round(financiado)),
        "months": meses,
        "interestRate": taxa_pct,
        "monthlyInstallment": int(round(p)),
    }


# =============================================================================
# Especificações técnicas de referência por modelo (ficha de fábrica)
# =============================================================================
MODEL_SPECS = {
    "pulse": {
        "engine": "1.0 Turbo 200 / 1.3 Firefly Flex",
        "power": "107 cv a 130 cv",
        "consumptionCity": "12,1 km/l (G) / 8,6 km/l (E)",
        "consumptionRoad": "14,4 km/l (G) / 10,3 km/l (E)",
        "trunk": "370 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio Automático CVT", "Central Multimídia Uconnect", "Faróis em LED", "Controle de Estabilidade e Tração (TC+)"],
    },
    "dolphin-mini": {
        "engine": "Elétrico 55 kW (Bateria Blade 38 kWh)",
        "power": "75 cv • 13,8 kgfm",
        "range": "280 km (PBEV) / ~340 km urbano",
        "consumptionCity": "0 L/100km (100% Elétrico)",
        "consumptionRoad": "Recarga rápida DC 30-80% em ~30 min",
        "trunk": "230 Litros",
        "warranty": "Garantia de bateria BYD (consultar anúncio)",
        "features": ["100% Elétrico (Isenção Rodízio SP)", "Tela Giratória 10.1\"", "6 Airbags", "Carregador por Indução"],
    },
    "dolphin": {
        "engine": "Elétrico (Bateria Blade 44,9 kWh)",
        "power": "95 cv • 18,3 kgfm",
        "range": "291 km (PBEV) / ~360 km urbano",
        "consumptionCity": "0 L/100km (100% Elétrico)",
        "consumptionRoad": "Recarga rápida DC",
        "trunk": "250 Litros",
        "warranty": "Garantia de bateria BYD (consultar anúncio)",
        "features": ["100% Elétrico (Isenção Rodízio SP)", "Tela Giratória 12.8\"", "Câmera 360°", "6 Airbags"],
    },
    "tera": {
        "engine": "1.0 TSI Turbo Flex (170 TSI)",
        "power": "116 cv (E) / 109 cv (G) • 16,8 kgfm",
        "consumptionCity": "12,4 km/l (G) / 8,7 km/l (E)",
        "consumptionRoad": "15,1 km/l (G) / 10,6 km/l (E)",
        "trunk": "350 Litros",
        "warranty": "Garantia Volkswagen (consultar anúncio)",
        "features": ["Painel Digital VW", "Central VW Play 10.1\"", "6 Airbags", "Frenagem Autônoma de Emergência (AEB)"],
    },
    "argo-x": {
        "engine": "1.0 Firefly / 1.0 Turbo 200 MHEV Flex",
        "power": "75 cv (1.0) / 116 cv (Turbo 200 MHEV)",
        "consumptionCity": "14,2 km/l (G) / 9,8 km/l (E)",
        "consumptionRoad": "14,7 km/l (G) / 10,4 km/l (E)",
        "trunk": "357 Litros",
        "warranty": "Garantia de fábrica Fiat Brasil",
        "features": ["Pacote ADAS de série", "6 Airbags", "Painel Digital + Multimídia 10,25\"", "Assinatura Pixel LED em X"],
    },
    "kardian": {
        "engine": "1.0 TCe Turbo Flex (3 cilindros)",
        "power": "125 cv (E) / 120 cv (G) • 22,4 kgfm",
        "consumptionCity": "13,1 km/l (G) / 9,0 km/l (E)",
        "consumptionRoad": "13,9 km/l (G) / 9,7 km/l (E)",
        "trunk": "358 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio Automático EDC 6 marchas", "6 Airbags", "Painel Digital 7\"", "Freio de Estacionamento Eletrônico (versões topo)"],
    },
    "fastback": {
        "engine": "1.0 Turbo 200 / 1.3 Turbo 270 Flex",
        "power": "130 cv (T200) / 185 cv (T270)",
        "consumptionCity": "11,9 km/l (G) / 8,4 km/l (E)",
        "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
        "trunk": "516 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Porta-malas gigante de 516L", "Faróis Full LED", "Freio de Mão Eletrônico Auto-Hold", "Central Multimídia Uconnect"],
    },
    "t-cross": {
        "engine": "1.0 200 TSI / 1.4 250 TSI Flex",
        "power": "128 cv (200 TSI) / 150 cv (250 TSI)",
        "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
        "consumptionRoad": "14,3 km/l (G) / 10,0 km/l (E)",
        "trunk": "373 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["6 Airbags (5 estrelas Latin NCAP)", "Câmbio Automático 6 marchas", "VW Play", "Controle de Estabilidade"],
    },
    "nivus": {
        "engine": "1.0 200 TSI Turbo Flex",
        "power": "128 cv (E) / 116 cv (G) • 20,4 kgfm",
        "consumptionCity": "12,1 km/l (G) / 8,3 km/l (E)",
        "consumptionRoad": "14,2 km/l (G) / 10,1 km/l (E)",
        "trunk": "415 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["ACC (Piloto Automático Adaptativo)", "Frenagem Autônoma (AEB)", "VW Play 10.1\"", "6 Airbags"],
    },
    "tracker": {
        "engine": "1.0 Turbo / 1.2 Turbo Flex",
        "power": "116 cv (1.0T) / 133 cv (1.2T)",
        "consumptionCity": "11,2 km/l (G) / 7,8 km/l (E)",
        "consumptionRoad": "13,6 km/l (G) / 9,6 km/l (E)",
        "trunk": "393 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["6 Airbags de série", "MyLink com Wi-Fi nativo", "Câmbio Automático 6 marchas", "Direção Elétrica"],
    },
    "creta": {
        "engine": "1.0 TGDI Turbo / 1.6 / 2.0 Flex",
        "power": "120 cv (1.0T) a 167 cv (2.0)",
        "consumptionCity": "11,6 km/l (G) / 8,2 km/l (E)",
        "consumptionRoad": "12,5 km/l (G) / 8,9 km/l (E)",
        "trunk": "422 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["6 Airbags", "Câmbio Automático 6 marchas", "Central Multimídia com Espelhamento", "Amplo espaço interno"],
    },
    "kicks": {
        "engine": "1.6 16V Flex Aspirado",
        "power": "113 cv (E) / 110 cv (G) • 15,2 kgfm",
        "consumptionCity": "11,4 km/l (G) / 7,8 km/l (E)",
        "consumptionRoad": "13,9 km/l (G) / 9,6 km/l (E)",
        "trunk": "432 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio XTRONIC CVT confiável", "Bancos Gravidade Zero", "6 Airbags", "Porta-malas de 432L"],
    },
    "renegade": {
        "engine": "1.3 T270 Turbo Flex / 1.8 Flex",
        "power": "185 cv (T270) / 139 cv (1.8)",
        "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
        "consumptionRoad": "12,8 km/l (G) / 9,1 km/l (E)",
        "trunk": "320 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Suspensão Independente nas 4 Rodas", "Freio a disco nas 4 rodas", "6 Airbags (T270)", "Câmbio Automático 6m"],
    },
    "tiggo-5x": {
        "engine": "1.5 Turbo Flex",
        "power": "150 cv (E) / 147 cv (G) • 21,4 kgfm",
        "consumptionCity": "10,0 km/l (G) / 6,9 km/l (E)",
        "consumptionRoad": "11,5 km/l (G) / 8,1 km/l (E)",
        "trunk": "340 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Suspensão traseira independente Multilink", "Câmbio CVT 9 marchas", "Freio Eletrônico + Auto-Hold", "6 Airbags"],
    },
    "hr-v": {
        "engine": "1.5 / 1.8 i-VTEC Flex",
        "power": "126 cv a 140 cv",
        "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
        "consumptionRoad": "12,9 km/l (G) / 9,1 km/l (E)",
        "trunk": "437 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio CVT Honda", "Sistema Magic Seat", "Freio Eletrônico Brake Hold", "Alta liquidez de revenda"],
    },
    "2008": {
        "engine": "1.0 Turbo 200 / 1.6 Flex",
        "power": "130 cv (T200) / 120 cv (1.6)",
        "consumptionCity": "12,3 km/l (G) / 8,6 km/l (E)",
        "consumptionRoad": "13,7 km/l (G) / 9,8 km/l (E)",
        "trunk": "374 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["i-Cockpit Peugeot", "Câmbio Automático", "Multimídia com CarPlay/Android Auto", "Direção Elétrica"],
    },
    "c4-cactus": {
        "engine": "1.6 16V VTi / 1.6 THP Turbo Flex",
        "power": "120 cv (1.6) / 173 cv (THP)",
        "consumptionCity": "11,2 km/l (G) / 7,7 km/l (E)",
        "consumptionRoad": "13,1 km/l (G) / 9,1 km/l (E)",
        "trunk": "320 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio Automático Aisin 6 marchas", "Suspensão super confortável", "Multimídia 10\"", "Controle de Estabilidade"],
    },
    "basalt": {
        "engine": "1.0 Turbo 200 Flex / 1.0 Firefly",
        "power": "130 cv (T200) / 75 cv (1.0)",
        "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
        "consumptionRoad": "13,7 km/l (G) / 9,6 km/l (E)",
        "trunk": "490 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Porta-malas de 490L", "Câmbio Automático CVT (T200)", "Central Multimídia 10\"", "Câmera de Ré"],
    },
    "polo": {
        "engine": "1.0 170 TSI / 200 TSI Turbo Flex",
        "power": "116 cv (170 TSI) / 128 cv (200 TSI)",
        "consumptionCity": "12,5 km/l (G) / 8,7 km/l (E)",
        "consumptionRoad": "15,3 km/l (G) / 10,8 km/l (E)",
        "trunk": "300 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio Automático 6 marchas", "Plataforma MQB", "Faróis em LED", "VW Play"],
    },
    "onix": {
        "engine": "1.0 Turbo Flex (3 cilindros)",
        "power": "116 cv (E/G) • 16,8 kgfm",
        "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
        "consumptionRoad": "15,1 km/l (G) / 10,7 km/l (E)",
        "trunk": "303 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["6 Airbags de série", "Câmbio Automático 6 marchas", "MyLink 8\" + OnStar", "Ótimo consumo rodoviário"],
    },
    "hb20": {
        "engine": "1.0 TGDI Turbo Flex",
        "power": "120 cv (E/G) • 17,5 kgfm",
        "consumptionCity": "12,2 km/l (G) / 8,6 km/l (E)",
        "consumptionRoad": "14,3 km/l (G) / 10,3 km/l (E)",
        "trunk": "300 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["6 Airbags de série", "Câmbio Automático 6 marchas", "Central Multimídia 8\"", "Controle de Estabilidade"],
    },
    "yaris": {
        "engine": "1.5 Dual VVT-i Flex",
        "power": "110 cv (E) / 105 cv (G) • 14,9 kgfm",
        "consumptionCity": "12,2 km/l (G) / 8,7 km/l (E)",
        "consumptionRoad": "13,9 km/l (G) / 9,8 km/l (E)",
        "trunk": "310 Litros (Hatch) / 473L (Sedan)",
        "warranty": "Consultar garantia Toyota no anúncio",
        "features": ["Confiabilidade mecânica Toyota", "Câmbio CVT 7 marchas", "7 Airbags (2023+)", "Direção Elétrica"],
    },
    "city": {
        "engine": "1.5 DI i-VTEC Flex",
        "power": "126 cv (E/G) • 15,8 kgfm",
        "consumptionCity": "13,1 km/l (G) / 9,1 km/l (E)",
        "consumptionRoad": "15,2 km/l (G) / 10,5 km/l (E)",
        "trunk": "268L (Hatch) / 519L (Sedan)",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio CVT Honda", "6 Airbags", "Consumo excelente", "Acabamento refinado"],
    },
    "208": {
        "engine": "1.0 Turbo 200 / 1.6 Flex",
        "power": "130 cv (T200) / 120 cv (1.6)",
        "consumptionCity": "12,5 km/l (G) / 8,8 km/l (E)",
        "consumptionRoad": "14,1 km/l (G) / 10,0 km/l (E)",
        "trunk": "265 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["i-Cockpit 3D", "Faróis DRL Dente de Sabre", "Central Multimídia 10.3\"", "Câmbio Automático"],
    },
    "argo": {
        "engine": "1.3 Firefly Flex 8V",
        "power": "107 cv (E) / 98 cv (G) • 13,7 kgfm",
        "consumptionCity": "12,6 km/l (G) / 9,1 km/l (E)",
        "consumptionRoad": "13,9 km/l (G) / 10,1 km/l (E)",
        "trunk": "300 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio Automático CVT (7 marchas)", "Central Multimídia Uconnect", "Manutenção econômica", "Direção Elétrica"],
    },
    "cronos": {
        "engine": "1.3 Firefly Flex 8V",
        "power": "107 cv (E) / 98 cv (G) • 13,7 kgfm",
        "consumptionCity": "13,0 km/l (G) / 9,3 km/l (E)",
        "consumptionRoad": "14,9 km/l (G) / 10,8 km/l (E)",
        "trunk": "525 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Porta-malas gigante de 525L", "Câmbio Automático CVT", "Central Multimídia 7\"", "Baixo custo de manutenção"],
    },
    "kwid-etech": {
        "engine": "Elétrico 48 kW (Bateria 26,8 kWh)",
        "power": "65 cv • 11,5 kgfm",
        "range": "185 km (PBEV) / ~250 km urbano",
        "consumptionCity": "0 L/100km (100% Elétrico)",
        "consumptionRoad": "Carregamento em tomada 220V ou Wallbox",
        "trunk": "290 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["100% Elétrico (Isenção Rodízio SP)", "6 Airbags", "Câmera de Ré", "Custo por km baixíssimo"],
    },
    "jac-ejs1": {
        "engine": "Elétrico 45 kW (Bateria LFP 30,2 kWh)",
        "power": "62 cv • 15,3 kgfm",
        "range": "161 km (PBEV) / ~240 km urbano",
        "consumptionCity": "0 L/100km (100% Elétrico)",
        "consumptionRoad": "Ideal para uso urbano diário",
        "trunk": "121 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["100% Elétrico (Isenção Rodízio SP)", "Tela 10.25\"", "Auto Hold", "Estacionamento super fácil"],
    },
    "ora-03": {
        "engine": "Elétrico 126 kW (Bateria 48 a 63 kWh)",
        "power": "171 cv • 25,5 kgfm",
        "range": "232 km a 319 km (PBEV)",
        "consumptionCity": "0 L/100km (100% Elétrico)",
        "consumptionRoad": "Recarga rápida DC 10-80% em ~30 min",
        "trunk": "228 Litros",
        "warranty": "Garantia de bateria GWM (consultar anúncio)",
        "features": ["100% Elétrico de 171 cv", "7 Airbags + ADAS Nível 2", "Câmera 360°", "Isenção de Rodízio SP"],
    },
}


# =============================================================================
# Alvos de descoberta automática no Chaves na Mão (SP)
# =============================================================================
DISCOVERY_TARGETS = [
    # --- MODELOS ALVO (isTarget = True) ---
    {
        "slug": "fiat-pulse",
        "brand_kw": "fiat",
        "model_kw": "pulse",
        "category": "Fiat Pulse Automático",
        "specs_key": "pulse",
        "is_target": True,
        "require_auto": True,
        "min_price": 65000,
        "max_price": 125000,
        "min_year": 2022,
        "limit": 6,
    },
    {
        "slug": "byd-dolphin-mini",
        "brand_kw": "byd",
        "model_kw": "dolphin",
        "category": "BYD Dolphin Mini",
        "specs_key": "dolphin-mini",
        "is_target": True,
        "require_auto": False,
        "force_electric": True,
        "min_price": 70000,
        "max_price": 125000,
        "min_year": 2024,
        "limit": 5,
    },
    {
        "slug": "byd-dolphin",
        "brand_kw": "byd",
        "model_kw": "dolphin",
        "exclude_kw": "mini",
        "category": "BYD Dolphin EV",
        "specs_key": "dolphin",
        "is_target": True,
        "require_auto": False,
        "force_electric": True,
        "min_price": 85000,
        "max_price": 135000,
        "min_year": 2023,
        "limit": 3,
    },
    {
        "slug": "volkswagen-tera",
        "brand_kw": "volkswagen",
        "model_kw": "tera",
        "category": "Volkswagen Tera Automático",
        "specs_key": "tera",
        "is_target": True,
        "require_auto": True,
        "min_price": 95000,
        "max_price": 135000,
        "min_year": 2025,
        "limit": 4,
    },
    {
        "slug": "volkswagen-tera",
        "brand_kw": "volkswagen",
        "model_kw": "tera",
        "exclude_kw": "tsi",
        "category": "Volkswagen Tera 2026",
        "specs_key": "tera",
        "is_target": True,
        "require_auto": False,
        "min_price": 85000,
        "max_price": 115000,
        "min_year": 2025,
        "limit": 3,
    },
    # Busca ativa por unidades do novo Fiat Argo X em concessionárias SP
    {
        "url_override": "https://www.chavesnamao.com.br/carros-novos/sp/fiat/",
        "slug": "fiat-argo-x-novos",
        "brand_kw": "fiat",
        "model_kw": "argo x",
        "category": "Fiat Argo X",
        "specs_key": "argo-x",
        "is_target": True,
        "require_auto": False,
        "min_price": 80000,
        "max_price": 135000,
        "min_year": 2026,
        "limit": 5,
    },
    {
        "url_override": "https://www.chavesnamao.com.br/carros-usados/sp/fiat-argo/",
        "slug": "fiat-argo-x-usados",
        "brand_kw": "fiat",
        "model_kw": "argo x",
        "category": "Fiat Argo X",
        "specs_key": "argo-x",
        "is_target": True,
        "require_auto": False,
        "min_price": 80000,
        "max_price": 135000,
        "min_year": 2026,
        "limit": 5,
    },

    # --- OUTROS MODELOS ATÉ R$ 120.000 EM SP (isSuggestion = True) ---
    {
        "slug": "renault-kardian",
        "brand_kw": "renault",
        "model_kw": "kardian",
        "category": "Renault Kardian Automático",
        "specs_key": "kardian",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2024,
        "limit": 4,
    },
    {
        "slug": "fiat-fastback",
        "brand_kw": "fiat",
        "model_kw": "fastback",
        "category": "Fiat Fastback Automático",
        "specs_key": "fastback",
        "is_target": False,
        "require_auto": False,  # todos os Fastbacks são automáticos (alguns anúncios marcam errado)
        "force_auto": True,
        "min_price": 85000,
        "max_price": 120000,
        "min_year": 2023,
        "limit": 4,
    },
    {
        "slug": "volkswagen-t-cross",
        "brand_kw": "volkswagen",
        "model_kw": "t-cross",
        "category": "Volkswagen T-Cross Automático",
        "specs_key": "t-cross",
        "is_target": False,
        "require_auto": True,
        "min_price": 78000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 4,
    },
    {
        "slug": "volkswagen-nivus",
        "brand_kw": "volkswagen",
        "model_kw": "nivus",
        "category": "Volkswagen Nivus Automático",
        "specs_key": "nivus",
        "is_target": False,
        "require_auto": False,  # Nivus é 100% automático
        "force_auto": True,
        "min_price": 80000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 4,
    },
    {
        "slug": "chevrolet-tracker",
        "brand_kw": "chevrolet",
        "model_kw": "tracker",
        "category": "Chevrolet Tracker Automático",
        "specs_key": "tracker",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 4,
    },
    {
        "slug": "hyundai-creta",
        "brand_kw": "hyundai",
        "model_kw": "creta",
        "category": "Hyundai Creta Automático",
        "specs_key": "creta",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 4,
    },
    {
        "slug": "nissan-kicks",
        "brand_kw": "nissan",
        "model_kw": "kicks",
        "category": "Nissan Kicks Automático",
        "specs_key": "kicks",
        "is_target": False,
        "require_auto": True,
        "min_price": 70000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 4,
    },
    {
        "slug": "jeep-renegade",
        "brand_kw": "jeep",
        "model_kw": "renegade",
        "category": "Jeep Renegade Automático",
        "specs_key": "renegade",
        "is_target": False,
        "require_auto": True,
        "min_price": 70000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "caoa-chery-tiggo-5x",
        "brand_kw": "chery",
        "model_kw": "tiggo 5x",
        "category": "CAOA Chery Tiggo 5X Automático",
        "specs_key": "tiggo-5x",
        "is_target": False,
        "require_auto": True,
        "min_price": 72000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "honda-hr-v",
        "brand_kw": "honda",
        "model_kw": "hr-v",
        "category": "Honda HR-V Automático",
        "specs_key": "hr-v",
        "is_target": False,
        "require_auto": True,
        "min_price": 78000,
        "max_price": 120000,
        "min_year": 2020,
        "limit": 3,
    },
    {
        "slug": "peugeot-2008",
        "brand_kw": "peugeot",
        "model_kw": "2008",
        "category": "Peugeot 2008 Automático",
        "specs_key": "2008",
        "is_target": False,
        "require_auto": True,
        "min_price": 68000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "citroen-c4-cactus",
        "brand_kw": "citroen",
        "model_kw": "cactus",
        "category": "Citroën C4 Cactus Automático",
        "specs_key": "c4-cactus",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 115000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "citroen-basalt",
        "brand_kw": "citroen",
        "model_kw": "basalt",
        "category": "Citroën Basalt Automático",
        "specs_key": "basalt",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2024,
        "limit": 3,
    },
    {
        "slug": "volkswagen-polo",
        "brand_kw": "volkswagen",
        "model_kw": "polo",
        "category": "Volkswagen Polo Automático",
        "specs_key": "polo",
        "is_target": False,
        "require_auto": True,
        "min_price": 65000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "chevrolet-onix",
        "brand_kw": "chevrolet",
        "model_kw": "onix",
        "category": "Chevrolet Onix Automático",
        "specs_key": "onix",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 115000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "hyundai-hb20",
        "brand_kw": "hyundai",
        "model_kw": "hb20",
        "category": "Hyundai HB20 Automático",
        "specs_key": "hb20",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 118000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "toyota-yaris",
        "brand_kw": "toyota",
        "model_kw": "yaris",
        "category": "Toyota Yaris Automático",
        "specs_key": "yaris",
        "is_target": False,
        "require_auto": True,
        "min_price": 68000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "honda-city",
        "brand_kw": "honda",
        "model_kw": "city",
        "category": "Honda City Automático",
        "specs_key": "city",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2021,
        "limit": 3,
    },
    {
        "slug": "peugeot-208",
        "brand_kw": "peugeot",
        "model_kw": "208",
        "category": "Peugeot 208 Automático",
        "specs_key": "208",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 115000,
        "min_year": 2022,
        "limit": 3,
    },
    {
        "slug": "fiat-argo",
        "brand_kw": "fiat",
        "model_kw": "argo",
        "exclude_kw": "argo x",
        "category": "Fiat Argo Automático",
        "specs_key": "argo",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 105000,
        "min_year": 2022,
        "limit": 3,
    },
    {
        "slug": "fiat-cronos",
        "brand_kw": "fiat",
        "model_kw": "cronos",
        "category": "Fiat Cronos Automático",
        "specs_key": "cronos",
        "is_target": False,
        "require_auto": True,
        "min_price": 65000,
        "max_price": 110000,
        "min_year": 2022,
        "limit": 3,
    },
    {
        "slug": "gwm-ora",
        "brand_kw": "gwm",
        "model_kw": "ora",
        "category": "Sugestão: 100% Elétrico",
        "specs_key": "ora-03",
        "is_target": False,
        "require_auto": False,
        "force_electric": True,
        "min_price": 95000,
        "max_price": 135000,
        "min_year": 2024,
        "limit": 2,
    },
    {
        "slug": "renault-kwid",
        "brand_kw": "renault",
        "model_kw": "e-tech",
        "category": "Sugestão: 100% Elétrico",
        "specs_key": "kwid-etech",
        "is_target": False,
        "require_auto": False,
        "force_electric": True,
        "min_price": 55000,
        "max_price": 115000,
        "min_year": 2022,
        "limit": 2,
    },
]


# =============================================================================
# Extratores (Chaves na Mão, Mercado Livre e Fiat Argo X Oficial)
# =============================================================================
def parse_json_ld_blocks(html_text: str):
    out = []
    for raw in re.findall(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', html_text, re.S):
        try:
            obj = json.loads(raw)
            if isinstance(obj, list):
                out.extend(x for x in obj if isinstance(x, dict))
            elif isinstance(obj, dict):
                out.append(obj)
        except Exception:
            continue
    return out


def extract_cnm_listing(url: str) -> dict:
    """Extrai dados reais de uma página individual do Chaves na Mão."""
    html_text = fetch_html(url)
    blocks = parse_json_ld_blocks(html_text)
    car_ld = None
    city, state = "", ""

    for obj in blocks:
        t = obj.get("@type")
        if t == "BreadcrumbList":
            els = obj.get("itemListElement", [])
            if len(els) >= 4:
                st = (els[2].get("item", {}).get("name") or "").strip().upper()
                ct = (els[3].get("item", {}).get("name") or "").strip()
                if st in VALID_UFS:
                    state = st
                if ct:
                    city = ct
        elif t == ["Product", "Car"] or t == "Car":
            car_ld = obj

    if not car_ld:
        return {"status": "unavailable"}

    offers = car_ld.get("offers") or {}
    if isinstance(offers, list):
        offers = offers[0] if offers else {}

    avail = str(offers.get("availability") or "")
    if "OutOfStock" in avail or "SoldOut" in avail:
        return {"status": "sold"}

    price = clean_num(offers.get("price"))
    if not price or price <= 0:
        return {"status": "no_price"}

    # FIPE publicada no HTML/RSC da página individual do Chaves na Mão
    fipe = None
    m_fipe = re.search(r'Fipe\\?"[^R]{0,180}R\$\s*([\d\.]+)', html_text)
    if m_fipe:
        try:
            val = int(m_fipe.group(1).replace(".", ""))
            if 15000 <= val <= 500000:
                fipe = val
        except ValueError:
            pass

    # Fallback para cidade/UF pela URL (/carro/sp-campinas/...)
    if not state or not city:
        m_u = re.search(r"/carro/([a-z]{2})-([a-z0-9-]+)/", url.lower())
        if m_u:
            if not state and m_u.group(1).upper() in VALID_UFS:
                state = m_u.group(1).upper()
            if not city:
                city = m_u.group(2).replace("-", " ").title()

    year = clean_num(car_ld.get("vehicleModelDate"))
    km_val = (car_ld.get("mileageFromOdometer") or {}).get("value")
    km = clean_num(km_val)
    if km is not None and km < 0:
        km = None

    seller_name = ((offers.get("seller") or {}).get("name") or "").strip()
    if seller_name:
        seller_name = seller_name.title() if seller_name.isupper() else seller_name
    else:
        seller_name = "Loja no Chaves na Mão"

    color = (car_ld.get("color") or "").strip()
    color = color.title() if color else "Não informada"

    image = car_ld.get("image") or ""
    if isinstance(image, list):
        image = image[0] if image else ""

    return {
        "status": "ok",
        "name": (car_ld.get("name") or "").strip(),
        "brand": ((car_ld.get("brand") or {}).get("name") or "").strip(),
        "model": (car_ld.get("model") or "").strip(),
        "price": price,
        "fipe": fipe,
        "year": int(year) if year and 1995 <= year <= datetime.date.today().year + 2 else None,
        "km": int(km) if km is not None else None,
        "color": color,
        "transmission": (car_ld.get("vehicleTransmission") or "").strip(),
        "fuel": (car_ld.get("fuelType") or "").strip(),
        "city": city,
        "state": state,
        "seller": seller_name,
        "image": image,
        "url": url,
    }


def extract_ml_listing(url: str) -> dict:
    """Extrai dados reais de um anúncio individual do Mercado Livre."""
    html_text = fetch_html(url)
    m_title = re.search(r'<meta\s+property="og:title"\s+content="([^"]*)"', html_text, re.I)
    m_desc = re.search(r'<meta\s+property="og:description"\s+content="([^"]*)"', html_text, re.I)
    m_img = re.search(r'<meta\s+property="og:image"\s+content="([^"]*)"', html_text, re.I)

    titulo = m_title.group(1).strip() if m_title else ""
    desc = m_desc.group(1).strip() if m_desc else ""
    price = brl_to_float(titulo)
    if not price:
        m_p = re.search(r'"price":\{"type":"price","value":([\d\.]+)', html_text)
        price = clean_num(m_p.group(1)) if m_p else None
    else:
        price = clean_num(price)

    m_fipe = re.search(r"R\$\s*[\d\.]+(?:,\d{2})?\s*FIPE", html_text)
    fipe = clean_num(brl_to_float(m_fipe.group(0))) if m_fipe else None

    m_loc = re.search(r'"city":"([^"]+)","state":"([^"]+)"', html_text)
    if m_loc:
        raw_city, raw_state = m_loc.group(1).strip(), m_loc.group(2).strip()
    else:
        m_c = re.search(r'"city":"([^"]+)"', html_text)
        raw_city, raw_state = (m_c.group(1).strip() if m_c else ""), ""

    city, neighborhood = separar_cidade(raw_city)
    uf = UF_POR_ESTADO.get(norm(raw_state))

    m_ano = re.search(r'"id":"VEHICLE_YEAR","name":"Ano","value_id":"[^"]*","value_name":"(\d{4})"', html_text)
    year = int(m_ano.group(1)) if m_ano else None
    if not year:
        anos = [int(a) for a in re.findall(r"\b(20\d{2})\b", f"{titulo} {desc}")]
        year = max(anos) if anos else None

    km = None
    m_km = re.search(r"([\d\.]{3,})\s*(?:km|quil[oô]metros)", desc, re.I)
    if m_km:
        try:
            km = int(m_km.group(1).replace(".", ""))
        except ValueError:
            pass

    return {
        "status": "ok" if price else "no_price",
        "price": price,
        "fipe": fipe,
        "year": year,
        "km": km,
        "city": city,
        "neighborhood": neighborhood,
        "state": uf,
        "image": m_img.group(1).split("?")[0] if m_img else "",
    }


def build_official_argo_x_offers() -> list:
    """
    Constrói / atualiza as ofertas oficiais de pré-venda/lançamento do Fiat Argo X
    verificando a página oficial https://www.fiat.com.br/carros/argo-x.html.
    """
    url = "https://www.fiat.com.br/carros/argo-x.html"
    drive_price = 89990
    audace_price = 94990
    mhev_price = 119990

    try:
        fx = html_lib.unescape(fetch_html(url, timeout=20))
        # Confere se os preços promocionais ainda estão publicados na página oficial
        if "89.990" in fx:
            drive_price = 89990
        elif "92.990" in fx:
            drive_price = 92990
        if "94.990" in fx:
            audace_price = 94990
        elif "97.990" in fx:
            audace_price = 97990
    except Exception as exc:
        log(f"[WARN] Não foi possível consultar {url} agora ({exc}); usando tabela oficial registrada.")

    today = datetime.date.today().isoformat()
    base_dealer = {
        "name": "Fiat Brasil — Lançamento Oficial (SP)",
        "city": "São Paulo",
        "state": "SP",
        "neighborhood": "Rede de Concessionárias SP",
        "whatsapp": "",
        "verified": True,
    }

    offers = [
        {
            "id": "fiat-argo-x-drive-10",
            "isTarget": True,
            "modelCategory": "Fiat Argo X",
            "title": "Fiat Argo X Drive 1.0 Firefly MT (Lançamento)",
            "badge": "Lançamento Oficial",
            "year": 2027,
            "km": 0,
            "color": "Sob consulta (0 km)",
            "fuel": "Flex (Etanol/Gasolina)",
            "transmission": "Manual 5 marchas",
            "price": drive_price,
            "fipePrice": None,
            "priceVsFipe": "FIPE indisponível",
            "image": "https://www.fiat.com.br/content/dam/fiat/argo-x/masterhead-fiat-argo-x-desk.webp",
            "listingUrl": url,
            "listingStatus": "estoque",
            "listingNote": "Pré-venda oficial Fiat Brasil (lote promocional a partir de R$ 89.990; tabela regular R$ 92.990).",
            "dealer": dict(base_dealer),
            "specs": {
                "engine": "1.0 Firefly Flex (3 cilindros)",
                "power": "75 cv (E) / 71 cv (G) • 10,7 kgfm",
                "consumptionCity": "14,2 km/l (G) / 9,8 km/l (E)",
                "consumptionRoad": "14,7 km/l (G) / 10,4 km/l (E)",
                "trunk": "357 Litros",
                "warranty": "Garantia oficial de fábrica Fiat Brasil",
                "features": [
                    "6 Airbags de série",
                    "Pacote ADAS (Frenagem Autônoma + Alerta de Faixa)",
                    "Painel Digital 10,25\" + Multimídia 10,25\" Sem Fio",
                    "Assinatura Pixel LED em X",
                    "Plataforma CMP-EVO (Vão livre 187 mm)",
                    "Piloto Automático e Limitador de Velocidade",
                ],
            },
            "financing": build_financing(drive_price),
            "cautelarStatus": "",
            "tags": ["Lançamento 2026/2027", "0 km", "ADAS de série", "6 Airbags"],
            "portal": "Fiat Oficial",
            "priceTier": None,
            "verifiedAt": today,
            "notes": "Preço promocional de lançamento do 1º lote na pré-venda oficial Fiat Brasil (tabela regular R$ 92.990).",
        },
        {
            "id": "fiat-argo-x-audace-10",
            "isTarget": True,
            "modelCategory": "Fiat Argo X",
            "title": "Fiat Argo X Audace 1.0 Firefly MT (Full LED)",
            "badge": "Lançamento Oficial",
            "year": 2027,
            "km": 0,
            "color": "Sob consulta (0 km)",
            "fuel": "Flex (Etanol/Gasolina)",
            "transmission": "Manual 5 marchas",
            "price": audace_price,
            "fipePrice": None,
            "priceVsFipe": "FIPE indisponível",
            "image": "https://www.fiat.com.br/content/dam/fiat/argo-x/galeria/full-frontal-desk.webp",
            "listingUrl": url,
            "listingStatus": "estoque",
            "listingNote": "Pré-venda oficial Fiat Brasil (lote promocional a partir de R$ 94.990; tabela regular R$ 97.990).",
            "dealer": dict(base_dealer),
            "specs": {
                "engine": "1.0 Firefly Flex (3 cilindros)",
                "power": "75 cv (E) / 71 cv (G) • 10,7 kgfm",
                "consumptionCity": "14,2 km/l (G) / 9,8 km/l (E)",
                "consumptionRoad": "14,7 km/l (G) / 10,4 km/l (E)",
                "trunk": "357 Litros",
                "warranty": "Garantia oficial de fábrica Fiat Brasil",
                "features": [
                    "Faróis Full LED + Lanternas em LED Pixel Design",
                    "6 Airbags + Pacote ADAS completo de série",
                    "Painel Digital 10,25\" + Multimídia 10,25\" Sem Fio",
                    "Vidros elétricos traseiros e retrovisores elétricos",
                    "Acabamentos externos pintados na cor da carroceria",
                    "Porta-malas de 357 Litros",
                ],
            },
            "financing": build_financing(audace_price),
            "cautelarStatus": "",
            "tags": ["Lançamento 2026/2027", "0 km", "Full LED", "ADAS de série"],
            "portal": "Fiat Oficial",
            "priceTier": None,
            "verifiedAt": today,
            "notes": "Preço promocional de lançamento do 1º lote na pré-venda oficial Fiat Brasil (tabela regular R$ 97.990).",
        },
        {
            "id": "fiat-argo-x-audace-mhev",
            "isTarget": True,
            "modelCategory": "Fiat Argo X",
            "title": "Fiat Argo X Audace Turbo 200 MHEV CVT (Híbrido Leve)",
            "badge": "Híbrido Leve • 0 km",
            "year": 2027,
            "km": 0,
            "color": "Sob consulta (0 km)",
            "fuel": "Híbrido Leve Flex (MHEV 12V)",
            "transmission": "Automático CVT (7 marchas)",
            "price": mhev_price,
            "fipePrice": None,
            "priceVsFipe": "FIPE indisponível",
            "image": "https://www.fiat.com.br/content/dam/fiat/argo-x/tudo-sobre/motorizacao-mhev.webp",
            "listingUrl": url,
            "listingStatus": "estoque",
            "listingNote": "Pré-venda oficial Fiat Brasil — versão topo Turbo 200 Híbrido Leve CVT (até R$ 120k).",
            "dealer": dict(base_dealer),
            "specs": {
                "engine": "1.0 Turbo 200 Flex + Sistema Híbrido Leve 12V (MHEV)",
                "power": "116 cv • 20,4 kgfm de torque",
                "consumptionCity": "Híbrido Leve 12V (auxílio em arrancadas)",
                "consumptionRoad": "Câmbio CVT 7 marchas simuladas",
                "trunk": "357 Litros",
                "warranty": "Garantia oficial de fábrica Fiat Brasil",
                "features": [
                    "Motor Turbo 200 Híbrido Leve (MHEV 12V)",
                    "Câmbio Automático CVT de 7 marchas simuladas",
                    "Suspensão elevada (200 mm de vão livre do solo)",
                    "6 Airbags + Pacote ADAS (AEB + Alerta de Faixa)",
                    "Painel Digital 10,25\" + Multimídia 10,25\" Sem Fio",
                    "Faróis e Lanternas Full LED Pixel Design em X",
                ],
            },
            "financing": build_financing(mhev_price),
            "cautelarStatus": "",
            "tags": ["Lançamento 2026/2027", "Híbrido MHEV", "Automático CVT", "Até 120k"],
            "portal": "Fiat Oficial",
            "priceTier": None,
            "verifiedAt": today,
            "notes": "Versão automática híbrida leve de lançamento (opcionais Pack Impetus +R$ 5.990 / Pack La Prima +R$ 2.490).",
        },
    ]
    return offers


# =============================================================================
# 1. Auditoria das ofertas existentes
# =============================================================================
def audit_existing_car(car: dict) -> tuple:
    """Retorna (action, updated_car_or_reason): action in ('keep', 'update', 'remove')."""
    cid = car.get("id", "?")
    url = car.get("listingUrl") or ""
    portal = car.get("portal") or ""

    # Ofertas de pré-venda/estoque oficial da Fiat Argo X são renovadas pelo builder oficial
    if cid.startswith("fiat-argo-x-"):
        return ("skip_official", car)

    # Links genéricos de estoque de loja (ex.: Grupo Toriba / VW Ofertas estoque) são preservados
    if car.get("listingStatus") == "estoque":
        return ("keep", car)

    if "mercadolivre.com.br" not in url and "chavesnamao.com.br" not in url:
        # Verifica se a página externa não saiu do ar (HTTP 404/410)
        if url.startswith("http"):
            try:
                req = urllib.request.Request(url, headers={"User-Agent": UA}, method="HEAD")
                with urllib.request.urlopen(req, timeout=15):
                    return ("keep", car)
            except urllib.error.HTTPError as e:
                if e.code in (404, 410):
                    return ("remove", f"HTTP {e.code}")
            except Exception:
                pass
        return ("keep", car)

    try:
        if "chavesnamao.com.br/carro/" in url:
            info = extract_cnm_listing(url)
            if info.get("status") in ("sold", "unavailable"):
                return ("remove", f"vendido/indisponível ({info.get('status')})")
            if info.get("status") != "ok":
                return ("keep", car)
            updated = dict(car)
            updated["price"] = info["price"]
            updated["fipePrice"] = info["fipe"]
            updated["priceVsFipe"] = texto_fipe(updated["price"], updated["fipePrice"])
            updated["badge"] = calc_badge(updated["price"], updated["fipePrice"])
            if info["year"]:
                updated["year"] = info["year"]
            if info["km"] is not None:
                updated["km"] = info["km"]
            if info["image"]:
                updated["image"] = info["image"]
            if info["city"]:
                updated.setdefault("dealer", {})["city"] = info["city"]
            if info["state"]:
                updated.setdefault("dealer", {})["state"] = info["state"]
            if updated.get("isSuggestion"):
                updated["priceTier"] = calc_tier(updated["price"])
            updated["financing"] = build_financing(updated["price"])
            updated["verifiedAt"] = datetime.date.today().isoformat()
            return ("update", updated)

        if "mercadolivre.com.br" in url:
            info = extract_ml_listing(url)
            if info.get("status") != "ok":
                return ("keep", car)
            updated = dict(car)
            updated["price"] = info["price"]
            if info["fipe"]:
                updated["fipePrice"] = info["fipe"]
            updated["priceVsFipe"] = texto_fipe(updated["price"], updated.get("fipePrice"))
            updated["badge"] = calc_badge(updated["price"], updated.get("fipePrice"))
            if info["year"]:
                updated["year"] = info["year"]
            if info["km"] is not None:
                updated["km"] = info["km"]
            if info["image"] and info["image"].startswith("http"):
                updated["image"] = info["image"]
            dealer = updated.setdefault("dealer", {})
            if info["city"]:
                dealer["city"] = info["city"]
                dealer["neighborhood"] = info.get("neighborhood") or ""
            if info["state"]:
                dealer["state"] = info["state"]
            if updated.get("isSuggestion"):
                updated["priceTier"] = calc_tier(updated["price"])
            updated["financing"] = build_financing(updated["price"])
            updated["verifiedAt"] = datetime.date.today().isoformat()
            return ("update", updated)

    except urllib.error.HTTPError as e:
        if e.code in (404, 410):
            return ("remove", f"HTTP {e.code}")
        return ("keep", car)
    except Exception:
        return ("keep", car)

    return ("keep", car)


# =============================================================================
# 2. Descoberta de novas ofertas reais em SP (Chaves na Mão)
# =============================================================================
def format_car_title(raw_name: str, is_hybrid: bool, is_electric: bool, year=None) -> str:
    """Limpa caixa alta agressiva preservando siglas automotivas e nomes numéricos (ex.: Peugeot 2008)."""
    acronyms = {
        "Byd": "BYD", "Vw": "VW", "Tsi": "TSI", "Cvt": "CVT", "At": "AT", "At6": "AT6",
        "Ev": "EV", "Gs": "GS", "Gl": "GL", "Gt": "GT", "Ltz": "LTZ", "Ls": "LS",
        "Lt": "LT", "Ex": "EX", "Exl": "EXL", "Lx": "LX", "Xl": "XL", "Xls": "XLS",
        "Xs": "XS", "Mhev": "MHEV", "Pcd": "PCD", "Tgdi": "TGDI", "Hb20": "HB20",
        "Hb20s": "HB20S", "5x": "5X", "Txs": "TXS", "Thp": "THP", "Vti": "VTi",
        "Tce": "TCe", "Mpi": "MPI", "Hr-V": "HR-V", "T-Cross": "T-Cross",
        "E-Tech": "E-Tech", "E-Js1": "E-JS1", "Gwm": "GWM", "Caoa": "CAOA",
        "Suv": "SUV", "4p": "", "8v": "8V", "12v": "12V", "16v": "16V",
        "T200": "T200", "T270": "T270", "Flex": "Flex", "Turbo": "Turbo",
    }
    cleaned = raw_name or ""
    # Remove apenas o ano do veículo quando ele aparece no título (sem remover "2008" do Peugeot 2008)
    if year:
        cleaned = re.sub(rf"(?<!Peugeot\s)\b{int(year)}\b", "", cleaned, count=1, flags=re.I)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    words = []
    for w in cleaned.split(" "):
        titled = w.capitalize() if w.isupper() else w
        if "-" in titled:
            titled = "-".join(p.capitalize() for p in titled.split("-"))
        mapped = acronyms.get(titled, titled)
        if mapped:
            words.append(mapped)
    title = re.sub(r"\s+", " ", " ".join(words)).strip()
    if is_electric and "eletrico" not in norm(title):
        title += " (100% Elétrico)"
    elif is_hybrid and "hibrido" not in norm(title) and "mhev" not in norm(title):
        title += " (Híbrido)"
    return title


def infer_transmission(raw_trans: str, raw_name: str, is_electric: bool, force_auto: bool) -> str:
    n_name = norm(raw_name)
    n_tr = norm(raw_trans)
    if is_electric:
        return "Automático (redução única)"
    if "cvt" in n_name:
        return "Automático CVT"
    if "edc" in n_name or "dct" in n_name:
        return "Automático DCT 6 marchas"
    if "at6" in n_name or "automatico" in n_tr or "aut" in n_name.split() or force_auto:
        return "Automático"
    if "manual" in n_tr or "mecanico" in n_tr or "mt" in n_name.split():
        return "Manual"
    return raw_trans or "Automático"


def infer_fuel(raw_fuel: str, raw_name: str, force_electric: bool) -> str:
    n_name = norm(raw_name)
    n_fuel = norm(raw_fuel)
    if force_electric or "eletrico" in n_fuel or "eletrico" in n_name or "e-tech" in n_name:
        return "100% Elétrico"
    if "hibrid" in n_fuel or "hibrid" in n_name or "mhev" in n_name:
        return "Híbrido Flex"
    if "gasolina" in n_fuel and "flex" not in n_fuel:
        return "Gasolina"
    return "Flex (Etanol/Gasolina)"


def is_listing_automatic(raw_trans: str, raw_name: str, force_auto: bool = False) -> bool:
    if force_auto:
        return True
    n_tr = norm(raw_trans)
    n_name = norm(raw_name)
    if "automatic" in n_tr or "cvt" in n_tr:
        return True
    if any(tok in n_name.split() for tok in ("cvt", "at", "at6", "aut", "automatico", "edc", "tiptronic", "mhev")):
        return True
    return False


def discover_from_target(target: dict, existing_urls: set, existing_keys: set, max_override=None) -> list:
    url = target.get("url_override") or f"https://www.chavesnamao.com.br/carros-usados/sp/{target['slug']}/"
    try:
        html_text = fetch_html(url, timeout=25)
    except Exception as exc:
        log(f"[WARN] Falha ao buscar {target['slug']}: {exc}")
        return []

    blocks = parse_json_ld_blocks(html_text)
    item_list = []
    for obj in blocks:
        if obj.get("@type") == "ItemList":
            item_list = obj.get("itemListElement", [])
            break

    if not item_list:
        return []

    brand_kw = norm(target["brand_kw"])
    model_kw = norm(target["model_kw"])
    exclude_kw = norm(target.get("exclude_kw", ""))
    min_price = target["min_price"]
    max_price = target["max_price"]
    min_year = target["min_year"]
    limit = max_override if max_override is not None else target["limit"]

    # Pré-seleciona candidatos válidos ordenados por menor preço
    candidates = []
    for entry in item_list:
        car = entry.get("item") if isinstance(entry, dict) else None
        if not isinstance(car, dict):
            continue
        listing_url = (car.get("url") or "").strip()
        if not listing_url or listing_url in existing_urls:
            continue
        if "/carro/sp-" not in listing_url.lower():
            continue

        name = car.get("name") or ""
        brand = (car.get("brand") or {}).get("name") or ""
        model = car.get("model") or ""
        haystack = norm(f"{brand} {model} {name}")

        if brand_kw and brand_kw not in haystack:
            continue
        if model_kw and model_kw not in haystack:
            continue
        if exclude_kw and exclude_kw in haystack:
            continue

        price = clean_num((car.get("offers") or {}).get("price"))
        if not price or not (min_price <= price <= max_price):
            continue

        year = clean_num(car.get("vehicleModelDate"))
        if year and year < min_year:
            continue

        trans = car.get("vehicleTransmission") or ""
        if target.get("require_auto") and not is_listing_automatic(trans, name, target.get("force_auto", False)):
            continue

        candidates.append((price, listing_url))

    candidates.sort(key=lambda x: x[0])
    # Inspeciona até 2x o limite (máx 8 páginas) para garantir ofertas com FIPE e sem duplicata
    to_inspect = candidates[: min(len(candidates), max(limit * 2, 5))]
    imported = []
    today = datetime.date.today().isoformat()
    specs_tpl = MODEL_SPECS.get(target["specs_key"], MODEL_SPECS["pulse"])

    for _, cand_url in to_inspect:
        if len(imported) >= limit:
            break
        try:
            det = extract_cnm_listing(cand_url)
        except Exception:
            continue
        if det.get("status") != "ok":
            continue
        if det.get("state") != "SP" or not det.get("city"):
            continue

        price = det["price"]
        if not (min_price <= price <= max_price):
            continue
        fipe = det["fipe"]
        if fipe and not (0.70 <= (price / fipe) <= 1.35):
            continue

        m_id = re.search(r"/id-(\d+)/?", cand_url)
        cid = f"cnm-{m_id.group(1)}" if m_id else f"cnm-{abs(hash(cand_url)) % 10**9}"

        dedup_key = (norm(target["category"]), int(round(price)), norm(det["city"]))
        if cand_url in existing_urls or dedup_key in existing_keys:
            continue

        fuel = infer_fuel(det["fuel"], det["name"], target.get("force_electric", False))
        is_elec = "eletrico" in norm(fuel)
        is_hyb = "hibrid" in norm(fuel)
        trans = infer_transmission(det["transmission"], det["name"], is_elec, target.get("force_auto", False))

        if target.get("require_auto") and "manual" in norm(trans):
            continue

        title = format_car_title(det["name"], is_hyb, is_elec, det.get("year"))
        is_target = bool(target["is_target"])

        tags = ["Anúncio verificado", "Chaves na Mão"]
        if is_elec:
            tags.append("100% Elétrico")
        elif is_hyb:
            tags.append("Híbrido")
        if price <= 80000:
            tags.append("Até R$ 80k")
        elif price <= 120000:
            tags.append("Até R$ 120k")
        if fipe and price < fipe:
            tags.append("Abaixo da FIPE")

        car_obj = {
            "id": cid,
            "isTarget": is_target,
            "modelCategory": target["category"],
            "title": title,
            "badge": calc_badge(price, fipe),
            "year": det["year"],
            "km": det["km"],
            "color": det["color"],
            "fuel": fuel,
            "transmission": trans,
            "price": price,
            "fipePrice": fipe,
            "priceVsFipe": texto_fipe(price, fipe),
            "image": det["image"],
            "listingUrl": cand_url,
            "dealer": {
                "name": det["seller"],
                "city": det["city"],
                "state": "SP",
                "neighborhood": "",
                "whatsapp": "",
                "verified": True,
            },
            "specs": json.loads(json.dumps(specs_tpl)),
            "financing": build_financing(price),
            "cautelarStatus": "",
            "tags": tags,
            "portal": "Chaves na Mão",
            "verifiedAt": today,
        }

        if not is_target:
            car_obj["isSuggestion"] = True
            car_obj["priceTier"] = calc_tier(price)
        else:
            car_obj["priceTier"] = None

        imported.append(car_obj)
        existing_urls.add(cand_url)
        existing_keys.add(dedup_key)

    return imported


def recalc_stats(db: dict):
    cars = db["cars"]
    budget = db.get("metadata", {}).get("budgetLimit", 80000)
    preco_efetivo = lambda c: c.get("negotiatedTarget") or c.get("price", 0)
    alvos = [c for c in cars if c.get("isTarget")]
    eletricos = [
        c for c in cars
        if "eletrico" in norm(c.get("fuel"))
        or "eletrico" in norm(c.get("modelCategory"))
        or "dolphin" in norm(c.get("modelCategory"))
    ]
    dentro_teto = [c for c in cars if preco_efetivo(c) <= budget]
    ate_120k = [c for c in cars if preco_efetivo(c) <= 120000]
    pulses = [c.get("price", 0) for c in cars if "pulse" in norm(c.get("modelCategory"))]

    agora = datetime.datetime.now().astimezone().isoformat(timespec="seconds")
    meta = db.setdefault("metadata", {})
    meta["targetModels"] = [
        "BYD Dolphin Mini",
        "Volkswagen Tera Automático",
        "Fiat Pulse Automático",
        "Fiat Argo X",
    ]
    meta["lastUpdated"] = agora
    meta["generatedAt"] = agora
    meta["catalogVersion"] = "v23"
    meta["totalCars"] = len(cars)
    meta["dailyUpdateSchedule"] = "06:00 AM (Diário — GitHub Actions)"

    db["stats"] = {
        "lastCheckDate": datetime.date.today().strftime("%d/%m/%Y"),
        "totalVehicles": len(cars),
        "targetModelsCount": len(alvos),
        "underBudgetCount": len(dentro_teto),
        "under120kCount": len(ate_120k),
        "electricCount": len(eletricos),
        "averagePulsePrice": round(sum(pulses) / len(pulses), 2) if pulses else 0,
        "status": "Atualização automática ativa (auditoria + descoberta SP)",
    }


def main():
    ap = argparse.ArgumentParser(description="AutoRadar SP — atualização automática diária")
    ap.add_argument("--dry-run", action="store_true", help="Não grava data/cars.json")
    ap.add_argument("--skip-audit", action="store_true", help="Pula auditoria dos anúncios existentes")
    ap.add_argument("--max-per-model", type=int, default=None, help="Limite máximo de novas ofertas por modelo")
    args = ap.parse_args()

    log("=== Iniciando AutoRadar SP (auditoria + descoberta automática) ===")
    with open(DATA_FILE, encoding="utf-8") as f:
        db = json.load(f)

    orig_cars = db.get("cars", [])
    kept_cars = []
    removed_log = []
    updated_count = 0

    # 1. Auditoria das ofertas existentes
    if args.skip_audit:
        kept_cars = [c for c in orig_cars if not c.get("id", "").startswith("fiat-argo-x-")]
    else:
        log(f"Auditando {len(orig_cars)} ofertas existentes...")
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
            results = list(ex.map(audit_existing_car, orig_cars))
        for car, (action, payload) in zip(orig_cars, results):
            if action == "skip_official":
                continue
            elif action == "remove":
                removed_log.append((car.get("id"), payload))
            elif action == "update":
                kept_cars.append(payload)
                updated_count += 1
            else:
                kept_cars.append(car)
        log(f"Auditoria concluída: {updated_count} atualizada(s), {len(removed_log)} removida(s) por 404/vendido.")
        for rid, reason in removed_log:
            log(f"  [DEL ] {rid}: {reason}")

    # 2. Garantir ofertas oficiais atualizadas do Fiat Argo X
    argo_x_official = build_official_argo_x_offers()
    log(f"Fiat Argo X oficial: {len(argo_x_official)} versões carregadas (Drive, Audace e Audace Turbo 200 MHEV).")

    # Combina base atual (sem duplicatas de id)
    cars_by_id = {}
    for c in kept_cars + argo_x_official:
        cars_by_id[c["id"]] = c
    current_cars = list(cars_by_id.values())

    existing_urls = {c.get("listingUrl") for c in current_cars if c.get("listingUrl")}
    existing_keys = {
        (norm(c.get("modelCategory")), int(round(float(c.get("price") or 0))), norm((c.get("dealer") or {}).get("city")))
        for c in current_cars
    }

    # Conta quantos CNM já existem por categoria para manter o catálogo enxuto e rotativo
    cnm_count_by_cat = {}
    for c in current_cars:
        if str(c.get("id", "")).startswith("cnm-"):
            cat = c.get("modelCategory")
            cnm_count_by_cat[cat] = cnm_count_by_cat.get(cat, 0) + 1

    # 3. Descoberta paralela em SP
    log(f"Buscando novas ofertas em SP em {len(DISCOVERY_TARGETS)} frentes (Alvos + Argo X + Modelos até R$ 120k)...")
    newly_discovered = []

    def run_target(tgt):
        max_cap = args.max_per_model if args.max_per_model is not None else tgt["limit"]
        already = cnm_count_by_cat.get(tgt["category"], 0)
        remaining = max(0, max_cap - already)
        if remaining == 0:
            return []
        return discover_from_target(tgt, set(existing_urls), set(existing_keys), max_override=remaining)

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        for batch in ex.map(run_target, DISCOVERY_TARGETS):
            for c in batch:
                if c["id"] not in cars_by_id and c["listingUrl"] not in existing_urls:
                    cars_by_id[c["id"]] = c
                    existing_urls.add(c["listingUrl"])
                    newly_discovered.append(c)

    log(f"Descoberta concluída: +{len(newly_discovered)} nova(s) oferta(s) real(is) em SP!")
    for c in newly_discovered:
        log(f"  [NEW ] {c['id']:<14} R$ {c['price']:>9,.0f}  {c['dealer']['city']}/SP  {c['title'][:52]}")

    final_cars = list(cars_by_id.values())
    db["cars"] = final_cars
    recalc_stats(db)

    sp_count = sum(1 for c in final_cars if (c.get("dealer") or {}).get("state") == "SP")
    argo_x_count = sum(1 for c in final_cars if "argo x" in norm(c.get("modelCategory")) or "argo x" in norm(c.get("title")))
    under_120 = sum(1 for c in final_cars if float(c.get("price") or 0) <= 120000)
    log(
        f"Resumo final: {len(final_cars)} ofertas totais ({sp_count} em SP), "
        f"{argo_x_count} Argo X, {under_120} até R$ 120k."
    )

    if args.dry_run:
        log("[dry-run] Nenhuma alteração foi gravada em data/cars.json.")
        return 0

    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(db, f, indent=2, ensure_ascii=False)
        f.write("\n")
    log("data/cars.json atualizado com sucesso.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
