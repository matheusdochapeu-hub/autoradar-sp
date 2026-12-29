#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AutoRadar SP — motor contínuo e acumulativo de atualização do catálogo (v24).

O que faz a cada execução (4x/dia no GitHub Actions ou manualmente via updater.py):
  1. Auditoria rotativa inteligente das ofertas já publicadas:
     - Mercado Livre (carro.mercadolivre.com.br)
     - Chaves na Mão (www.chavesnamao.com.br/carro/...)
     - Mobiauto (www.mobiauto.com.br/.../detalhes/...)
     - Fiat Oficial (Argo X)
     Re-audita as ofertas mais antigas a cada rodada, atualizando preços/FIPE e
     removendo anúncios vendidos/404 automaticamente.
  2. Atualiza as versões oficiais do novo Fiat Argo X (fiat.com.br/carros/argo-x.html)
     e monitora concessionárias paulistas para unidades do Argo X.
  3. Descoberta ACUMULATIVA multi-portal e multi-página em SP (sem teto baixo por modelo):
     - Chaves na Mão: busca estadual + rotação entre cidades/polos de SP (com FIPE real!);
     - Mobiauto: busca multi-página (?page=1..N rotativo) em +30 modelos em SP
       (4 modelos alvo + SUVs, hatches, sedans automáticos e elétricos até R$ 120 mil).
  4. Recalcula financiamento (Tabela Price 48x 2,5% a.m.), priceTier, badges e
     metadados/estatísticas em data/cars.json.

Uso:
  python scripts/auto_radar_update.py [--dry-run] [--full-audit] [--pages 2] [--max-new-per-model 10]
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

MAX_TOTAL_CARS = 1800
AUDIT_BATCH_LIMIT = 100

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

# Polos regionais de SP para rotação contínua no Chaves na Mão (cada cidade entrega 30 anúncios diferentes)
CNM_SP_CITIES = [
    "sp-sao-paulo",
    "sp-campinas",
    "sp-sorocaba",
    "sp-ribeirao-preto",
    "sp-santos",
    "sp-sao-jose-dos-campos",
    "sp-sao-bernardo-do-campo",
    "sp-jundiai",
    "sp-piracicaba",
    "sp-bauru",
    "sp-sao-jose-do-rio-preto",
    "sp-guarulhos",
    "sp-osasco",
]


def norm(txt) -> str:
    s = unicodedata.normalize("NFKD", str(txt or "")).encode("ascii", "ignore").decode()
    return re.sub(r"\s+", " ", s.lower()).strip()


def sanitize_https_url(url: str) -> str:
    """Aceita apenas URLs https:// válidas (sem espaços ou caracteres de controle/HTML)."""
    u = str(url or "").strip()
    if not u:
        return ""
    if u.lower().startswith("https://") and not re.search(r"[\s\"'<>]", u):
        return u
    return ""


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


def fetch_html(url: str, timeout: int = 20) -> str:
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


def calc_badge(preco, fipe, fallback="Oferta Verificada") -> str:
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
    "compass": {
        "engine": "1.3 T270 Turbo Flex / 2.0 Flex ou Diesel",
        "power": "166 cv a 185 cv",
        "consumptionCity": "10,3 km/l (G) / 7,2 km/l (E)",
        "consumptionRoad": "12,1 km/l (G) / 8,6 km/l (E)",
        "trunk": "410 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["SUV Médio premium", "Freio Eletrônico + Auto-Hold", "Ar Digital Dual Zone", "Multimídia Uconnect"],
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
    "virtus": {
        "engine": "1.0 170 TSI / 200 TSI Turbo Flex",
        "power": "116 cv a 128 cv • 20,4 kgfm",
        "consumptionCity": "12,1 km/l (G) / 8,5 km/l (E)",
        "consumptionRoad": "15,0 km/l (G) / 10,6 km/l (E)",
        "trunk": "521 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Porta-malas de 521L", "Câmbio Automático 6 marchas", "6 Airbags (5 estrelas Latin NCAP)", "VW Play"],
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
    "corolla": {
        "engine": "2.0 Dynamic Force Flex / 1.8 Hybrid",
        "power": "122 cv (Hybrid) a 177 cv (2.0)",
        "consumptionCity": "11,9 km/l (2.0 G) / 18,5 km/l (Hybrid)",
        "consumptionRoad": "14,2 km/l (2.0 G) / 15,7 km/l (Hybrid)",
        "trunk": "470 Litros",
        "warranty": "Consultar garantia Toyota no anúncio",
        "features": ["Referência de confiabilidade e revenda", "Câmbio Direct Shift CVT", "7 Airbags + Toyota Safety Sense", "Suspensão traseira independente"],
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
    "fit": {
        "engine": "1.5 i-VTEC FlexOne",
        "power": "116 cv (E) / 115 cv (G)",
        "consumptionCity": "12,3 km/l (G) / 8,3 km/l (E)",
        "consumptionRoad": "14,1 km/l (G) / 9,9 km/l (E)",
        "trunk": "363 Litros (Magic Seat)",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Sistema Magic Seat modular", "Câmbio CVT Honda", "Manutenção super previsível", "Excelente revenda"],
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
    "duster": {
        "engine": "1.6 SCe / 1.3 TCe Turbo Flex",
        "power": "120 cv (1.6) / 170 cv (1.3 Turbo)",
        "consumptionCity": "10,8 km/l (G) / 7,6 km/l (E)",
        "consumptionRoad": "11,7 km/l (G) / 8,3 km/l (E)",
        "trunk": "475 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Porta-malas de 475L", "Suspensão robusta", "Câmbio X-Tronic CVT", "Amplo espaço interno"],
    },
    "versa": {
        "engine": "1.6 16V Flex",
        "power": "113 cv (E) / 110 cv (G)",
        "consumptionCity": "11,5 km/l (G) / 7,9 km/l (E)",
        "consumptionRoad": "14,7 km/l (G) / 10,2 km/l (E)",
        "trunk": "482 Litros",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Câmbio XTRONIC CVT", "6 Airbags de série", "Espaço traseiro gigante", "Porta-malas de 482L"],
    },
    "spin": {
        "engine": "1.8 Flex (5 ou 7 lugares)",
        "power": "111 cv (E) / 106 cv (G)",
        "consumptionCity": "10,5 km/l (G) / 7,4 km/l (E)",
        "consumptionRoad": "13,4 km/l (G) / 9,3 km/l (E)",
        "trunk": "710 Litros (5 lugares)",
        "warranty": "Consultar garantia no anúncio",
        "features": ["Opções 5 ou 7 lugares", "Câmbio Automático 6 marchas", "Manutenção barata e robusta", "MyLink"],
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
# Alvos de descoberta (Chaves na Mão + Mobiauto em SP)
# `per_run_cnm` / `per_run_mobi`: quantos NOVOS anúncios importar POR EXECUÇÃO
# (acumulando ao longo dos dias — "mais é melhor"!).
# =============================================================================
DISCOVERY_TARGETS = [
    # --- 4 MODELOS ALVO (isTarget = True) ---
    {
        "cnm_slug": "fiat-pulse",
        "mobi": ("fiat", "pulse"),
        "brand_kw": "fiat",
        "model_kw": "pulse",
        "category": "Fiat Pulse Automático",
        "specs_key": "pulse",
        "is_target": True,
        "require_auto": True,
        "min_price": 65000,
        "max_price": 130000,
        "min_year": 2022,
        "per_run_cnm": 6,
        "per_run_mobi": 14,
    },
    {
        "cnm_slug": "byd-dolphin-mini",
        "mobi": ("byd", "dolphin-mini"),
        "brand_kw": "byd",
        "model_kw": "dolphin",
        "category": "BYD Dolphin Mini",
        "specs_key": "dolphin-mini",
        "is_target": True,
        "require_auto": False,
        "force_electric": True,
        "min_price": 70000,
        "max_price": 128000,
        "min_year": 2024,
        "per_run_cnm": 5,
        "per_run_mobi": 12,
    },
    {
        "cnm_slug": "byd-dolphin",
        "mobi": ("byd", "dolphin"),
        "brand_kw": "byd",
        "model_kw": "dolphin",
        "exclude_kw": "mini",
        "category": "BYD Dolphin EV",
        "specs_key": "dolphin",
        "is_target": True,
        "require_auto": False,
        "force_electric": True,
        "min_price": 85000,
        "max_price": 140000,
        "min_year": 2023,
        "per_run_cnm": 4,
        "per_run_mobi": 10,
    },
    {
        "cnm_slug": "volkswagen-tera",
        "mobi": ("volkswagen", "tera"),
        "brand_kw": "volkswagen",
        "model_kw": "tera",
        "category": "Volkswagen Tera Automático",
        "specs_key": "tera",
        "is_target": True,
        "require_auto": True,
        "min_price": 95000,
        "max_price": 140000,
        "min_year": 2025,
        "per_run_cnm": 5,
        "per_run_mobi": 12,
    },
    {
        "cnm_slug": "volkswagen-tera",
        "mobi": ("volkswagen", "tera"),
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
        "per_run_cnm": 3,
        "per_run_mobi": 6,
    },
    # Monitoramento ativo do novo Fiat Argo X nos portais SP
    {
        "cnm_url_override": "https://www.chavesnamao.com.br/carros-novos/sp/fiat/",
        "mobi": ("fiat", "argo-x"),
        "brand_kw": "fiat",
        "model_kw": "argo x",
        "category": "Fiat Argo X",
        "specs_key": "argo-x",
        "is_target": True,
        "require_auto": False,
        "min_price": 80000,
        "max_price": 135000,
        "min_year": 2026,
        "per_run_cnm": 6,
        "per_run_mobi": 10,
    },
    # 5º Modelo Alvo: VW T-Cross (qualquer versão, estritamente abaixo de 90.000 km)
    {
        "cnm_slug": "volkswagen-t-cross",
        "mobi": ("volkswagen", "t-cross"),
        "brand_kw": "volkswagen",
        "model_kw": "t-cross",
        "category": "Volkswagen T-Cross",
        "specs_key": "t-cross",
        "is_target": True,
        "require_auto": False,
        "min_price": 70000,
        "max_price": 165000,
        "min_year": 2020,
        "max_km": 89999,
        "per_run_cnm": 8,
        "per_run_mobi": 18,
    },

    # --- OUTROS MODELOS ATÉ R$ 120.000 EM SP (isSuggestion = True) ---
    {
        "cnm_slug": "renault-kardian",
        "mobi": ("renault", "kardian"),
        "brand_kw": "renault",
        "model_kw": "kardian",
        "category": "Renault Kardian Automático",
        "specs_key": "kardian",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2024,
        "per_run_cnm": 4,
        "per_run_mobi": 10,
    },
    {
        "cnm_slug": "fiat-fastback",
        "mobi": ("fiat", "fastback"),
        "brand_kw": "fiat",
        "model_kw": "fastback",
        "category": "Fiat Fastback Automático",
        "specs_key": "fastback",
        "is_target": False,
        "require_auto": False,
        "force_auto": True,
        "min_price": 85000,
        "max_price": 120000,
        "min_year": 2023,
        "per_run_cnm": 4,
        "per_run_mobi": 10,
    },
    {
        "cnm_slug": "volkswagen-nivus",
        "mobi": ("volkswagen", "nivus"),
        "brand_kw": "volkswagen",
        "model_kw": "nivus",
        "category": "Volkswagen Nivus Automático",
        "specs_key": "nivus",
        "is_target": False,
        "require_auto": False,
        "force_auto": True,
        "min_price": 80000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 4,
        "per_run_mobi": 10,
    },
    {
        "cnm_slug": "chevrolet-tracker",
        "mobi": ("chevrolet", "tracker"),
        "brand_kw": "chevrolet",
        "model_kw": "tracker",
        "category": "Chevrolet Tracker Automático",
        "specs_key": "tracker",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 4,
        "per_run_mobi": 10,
    },
    {
        "cnm_slug": "hyundai-creta",
        "mobi": ("hyundai", "creta"),
        "brand_kw": "hyundai",
        "model_kw": "creta",
        "category": "Hyundai Creta Automático",
        "specs_key": "creta",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 4,
        "per_run_mobi": 10,
    },
    {
        "cnm_slug": "nissan-kicks",
        "mobi": ("nissan", "kicks"),
        "brand_kw": "nissan",
        "model_kw": "kicks",
        "category": "Nissan Kicks Automático",
        "specs_key": "kicks",
        "is_target": False,
        "require_auto": True,
        "min_price": 70000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 4,
        "per_run_mobi": 10,
    },
    {
        "cnm_slug": "jeep-renegade",
        "mobi": ("jeep", "renegade"),
        "brand_kw": "jeep",
        "model_kw": "renegade",
        "category": "Jeep Renegade Automático",
        "specs_key": "renegade",
        "is_target": False,
        "require_auto": True,
        "min_price": 70000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "jeep-compass",
        "mobi": ("jeep", "compass"),
        "brand_kw": "jeep",
        "model_kw": "compass",
        "category": "Jeep Compass Automático",
        "specs_key": "compass",
        "is_target": False,
        "require_auto": True,
        "min_price": 85000,
        "max_price": 120000,
        "min_year": 2020,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "caoa-chery-tiggo-5x",
        "mobi": ("caoa-chery", "tiggo-5x"),
        "brand_kw": "chery",
        "model_kw": "tiggo 5x",
        "category": "CAOA Chery Tiggo 5X Automático",
        "specs_key": "tiggo-5x",
        "is_target": False,
        "require_auto": True,
        "min_price": 72000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "honda-hr-v",
        "mobi": ("honda", "hr-v"),
        "brand_kw": "honda",
        "model_kw": "hr-v",
        "category": "Honda HR-V Automático",
        "specs_key": "hr-v",
        "is_target": False,
        "require_auto": True,
        "min_price": 78000,
        "max_price": 120000,
        "min_year": 2020,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "peugeot-2008",
        "mobi": ("peugeot", "2008"),
        "brand_kw": "peugeot",
        "model_kw": "2008",
        "category": "Peugeot 2008 Automático",
        "specs_key": "2008",
        "is_target": False,
        "require_auto": True,
        "min_price": 68000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "citroen-c4-cactus",
        "mobi": ("citroen", "c4-cactus"),
        "brand_kw": "citroen",
        "model_kw": "cactus",
        "category": "Citroën C4 Cactus Automático",
        "specs_key": "c4-cactus",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 115000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "citroen-basalt",
        "mobi": ("citroen", "basalt"),
        "brand_kw": "citroen",
        "model_kw": "basalt",
        "category": "Citroën Basalt Automático",
        "specs_key": "basalt",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2024,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "volkswagen-polo",
        "mobi": ("volkswagen", "polo"),
        "brand_kw": "volkswagen",
        "model_kw": "polo",
        "category": "Volkswagen Polo Automático",
        "specs_key": "polo",
        "is_target": False,
        "require_auto": True,
        "min_price": 65000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "volkswagen-virtus",
        "mobi": ("volkswagen", "virtus"),
        "brand_kw": "volkswagen",
        "model_kw": "virtus",
        "category": "Volkswagen Virtus Automático",
        "specs_key": "virtus",
        "is_target": False,
        "require_auto": True,
        "min_price": 72000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "chevrolet-onix",
        "mobi": ("chevrolet", "onix"),
        "brand_kw": "chevrolet",
        "model_kw": "onix",
        "category": "Chevrolet Onix Automático",
        "specs_key": "onix",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 115000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "hyundai-hb20",
        "mobi": ("hyundai", "hb20"),
        "brand_kw": "hyundai",
        "model_kw": "hb20",
        "category": "Hyundai HB20 Automático",
        "specs_key": "hb20",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 118000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "toyota-yaris",
        "mobi": ("toyota", "yaris"),
        "brand_kw": "toyota",
        "model_kw": "yaris",
        "category": "Toyota Yaris Automático",
        "specs_key": "yaris",
        "is_target": False,
        "require_auto": True,
        "min_price": 68000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "toyota-corolla",
        "mobi": ("toyota", "corolla"),
        "brand_kw": "toyota",
        "model_kw": "corolla",
        "exclude_kw": "cross",
        "category": "Toyota Corolla Automático",
        "specs_key": "corolla",
        "is_target": False,
        "require_auto": True,
        "min_price": 85000,
        "max_price": 120000,
        "min_year": 2020,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "honda-city",
        "mobi": ("honda", "city"),
        "brand_kw": "honda",
        "model_kw": "city",
        "category": "Honda City Automático",
        "specs_key": "city",
        "is_target": False,
        "require_auto": True,
        "min_price": 75000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "honda-fit",
        "mobi": ("honda", "fit"),
        "brand_kw": "honda",
        "model_kw": "fit",
        "category": "Honda Fit Automático",
        "specs_key": "fit",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 105000,
        "min_year": 2019,
        "per_run_cnm": 2,
        "per_run_mobi": 6,
    },
    {
        "cnm_slug": "peugeot-208",
        "mobi": ("peugeot", "208"),
        "brand_kw": "peugeot",
        "model_kw": "208",
        "category": "Peugeot 208 Automático",
        "specs_key": "208",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 115000,
        "min_year": 2022,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "fiat-argo",
        "mobi": ("fiat", "argo"),
        "brand_kw": "fiat",
        "model_kw": "argo",
        "exclude_kw": "argo x",
        "category": "Fiat Argo Automático",
        "specs_key": "argo",
        "is_target": False,
        "require_auto": True,
        "min_price": 62000,
        "max_price": 108000,
        "min_year": 2022,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "fiat-cronos",
        "mobi": ("fiat", "cronos"),
        "brand_kw": "fiat",
        "model_kw": "cronos",
        "category": "Fiat Cronos Automático",
        "specs_key": "cronos",
        "is_target": False,
        "require_auto": True,
        "min_price": 65000,
        "max_price": 110000,
        "min_year": 2022,
        "per_run_cnm": 3,
        "per_run_mobi": 8,
    },
    {
        "cnm_slug": "renault-duster",
        "mobi": ("renault", "duster"),
        "brand_kw": "renault",
        "model_kw": "duster",
        "category": "Renault Duster Automático",
        "specs_key": "duster",
        "is_target": False,
        "require_auto": True,
        "min_price": 72000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 2,
        "per_run_mobi": 6,
    },
    {
        "cnm_slug": "nissan-versa",
        "mobi": ("nissan", "versa"),
        "brand_kw": "nissan",
        "model_kw": "versa",
        "category": "Nissan Versa Automático",
        "specs_key": "versa",
        "is_target": False,
        "require_auto": True,
        "min_price": 72000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 2,
        "per_run_mobi": 6,
    },
    {
        "cnm_slug": "chevrolet-spin",
        "mobi": ("chevrolet", "spin"),
        "brand_kw": "chevrolet",
        "model_kw": "spin",
        "category": "Chevrolet Spin Automático",
        "specs_key": "spin",
        "is_target": False,
        "require_auto": True,
        "min_price": 70000,
        "max_price": 120000,
        "min_year": 2021,
        "per_run_cnm": 2,
        "per_run_mobi": 6,
    },
    {
        "cnm_slug": "gwm-ora",
        "mobi": ("gwm", "ora-03"),
        "brand_kw": "gwm",
        "model_kw": "ora",
        "category": "Sugestão: 100% Elétrico",
        "specs_key": "ora-03",
        "is_target": False,
        "require_auto": False,
        "force_electric": True,
        "min_price": 95000,
        "max_price": 140000,
        "min_year": 2024,
        "per_run_cnm": 3,
        "per_run_mobi": 6,
    },
    {
        "cnm_slug": "renault-kwid",
        "mobi": None,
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
        "per_run_cnm": 3,
        "per_run_mobi": 0,
    },
]


# =============================================================================
# Extratores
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

    fipe = None
    m_fipe = re.search(r'Fipe\\?"[^R]{0,180}R\$\s*([\d\.]+)', html_text)
    if m_fipe:
        try:
            val = int(m_fipe.group(1).replace(".", ""))
            if 15000 <= val <= 500000:
                fipe = val
        except ValueError:
            pass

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
        "image": sanitize_https_url(image),
        "url": sanitize_https_url(url),
    }


def extract_ml_listing(url: str) -> dict:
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
        "image": sanitize_https_url(m_img.group(1).split("?")[0]) if m_img else "",
    }


def build_official_argo_x_offers() -> list:
    url = "https://www.fiat.com.br/carros/argo-x.html"
    drive_price = 89990
    audace_price = 94990
    mhev_price = 119990

    try:
        fx = html_lib.unescape(fetch_html(url, timeout=20))
        if "89.990" in fx:
            drive_price = 89990
        elif "92.990" in fx:
            drive_price = 92990
        if "94.990" in fx:
            audace_price = 94990
        elif "97.990" in fx:
            audace_price = 97990
    except Exception as exc:
        log(f"[WARN] Não foi possível consultar {url} agora ({exc}); mantendo tabela oficial registrada.")

    today = datetime.date.today().isoformat()
    base_dealer = {
        "name": "Fiat Brasil — Lançamento Oficial (SP)",
        "city": "São Paulo",
        "state": "SP",
        "neighborhood": "Rede de Concessionárias SP",
        "whatsapp": "",
        "verified": True,
    }

    return [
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


# =============================================================================
# 1. Auditoria rotativa das ofertas existentes
# =============================================================================
def audit_existing_car(car: dict) -> tuple:
    cid = car.get("id", "?")
    url = car.get("listingUrl") or ""

    if cid.startswith("fiat-argo-x-"):
        return ("skip_official", car)
    if car.get("listingStatus") == "estoque":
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

        if "mobiauto.com.br/" in url:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "pt-BR,pt;q=0.9"})
            with urllib.request.urlopen(req, timeout=18) as resp:
                body = resp.read().decode("utf-8", errors="replace")
            if "Anúncio finalizado" in body or "veículo não encontrado" in body.lower():
                return ("remove", "anúncio finalizado (Mobiauto)")
            updated = dict(car)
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
            if info["image"] and sanitize_https_url(info["image"]):
                updated["image"] = sanitize_https_url(info["image"])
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

        if url.startswith("http"):
            req = urllib.request.Request(url, headers={"User-Agent": UA}, method="HEAD")
            with urllib.request.urlopen(req, timeout=15):
                return ("keep", car)

    except urllib.error.HTTPError as e:
        if e.code in (404, 410):
            return ("remove", f"HTTP {e.code}")
        return ("keep", car)
    except Exception:
        return ("keep", car)

    return ("keep", car)


# =============================================================================
# Helpers de normalização
# =============================================================================
def format_car_title(raw_name: str, is_hybrid: bool, is_electric: bool, year=None) -> str:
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
        "Xei": "XEi", "Gli": "GLi", "Altis": "Altis", "Sce": "SCe", "Pcd": "PCD",
    }
    cleaned = raw_name or ""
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
    elif is_hybrid and "hibrido" not in norm(title) and "hybrid" not in norm(title) and "mhev" not in norm(title):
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
    if "at6" in n_name or "automatic" in n_tr or "aut" in n_name.split() or force_auto:
        return "Automático"
    if "manual" in n_tr or "mecanico" in n_tr or "mt" in n_name.split():
        return "Manual"
    return raw_trans or "Automático"


def infer_fuel(raw_fuel: str, raw_name: str, force_electric: bool) -> str:
    n_name = norm(raw_name)
    n_fuel = norm(raw_fuel)
    if force_electric or "eletrico" in n_fuel or "eletrico" in n_name or "e-tech" in n_name:
        return "100% Elétrico"
    if "hibrid" in n_fuel or "hybrid" in n_fuel or "hibrid" in n_name or "hybrid" in n_name or "mhev" in n_name:
        return "Híbrido Flex"
    if "diesel" in n_fuel or "diesel" in n_name:
        return "Diesel"
    if "gasolina" in n_fuel and "flex" not in n_fuel:
        return "Gasolina"
    return "Flex (Etanol/Gasolina)"


def is_listing_automatic(raw_trans: str, raw_name: str, force_auto: bool = False) -> bool:
    if force_auto:
        return True
    n_tr = norm(raw_trans)
    n_name = norm(raw_name)
    if "automatic" in n_tr or "cvt" in n_tr or "automatiz" in n_tr:
        return True
    if any(tok in n_name.split() for tok in ("cvt", "at", "at6", "aut", "automatico", "automatica", "edc", "tiptronic", "mhev", "hybrid", "hibrido")):
        return True
    return False


# =============================================================================
# 2A. Descoberta Chaves na Mão (SP geral + cidades rotativas com FIPE real)
# =============================================================================
def discover_cnm_for_target(target: dict, existing_urls: set, existing_keys: set, city_slugs: list, limit_override=None) -> list:
    if not target.get("cnm_slug") and not target.get("cnm_url_override"):
        return []

    urls_to_scan = []
    if target.get("cnm_url_override"):
        urls_to_scan.append(target["cnm_url_override"])
    else:
        slug = target["cnm_slug"]
        urls_to_scan.append(f"https://www.chavesnamao.com.br/carros-usados/sp/{slug}/")
        for cslug in city_slugs:
            urls_to_scan.append(f"https://www.chavesnamao.com.br/carros-usados/{cslug}/{slug}/")

    brand_kw = norm(target["brand_kw"])
    model_kw = norm(target["model_kw"])
    exclude_kw = norm(target.get("exclude_kw", ""))
    min_price = target["min_price"]
    max_price = target["max_price"]
    min_year = target["min_year"]
    max_km = target.get("max_km")
    limit = limit_override if limit_override is not None else target.get("per_run_cnm", 3)
    if limit <= 0:
        return []

    seen_cand = set()
    candidates = []
    for list_url in urls_to_scan:
        try:
            html_text = fetch_html(list_url, timeout=18)
        except Exception:
            continue
        blocks = parse_json_ld_blocks(html_text)
        item_list = []
        for obj in blocks:
            if obj.get("@type") == "ItemList":
                item_list = obj.get("itemListElement", [])
                break
        for entry in item_list:
            car = entry.get("item") if isinstance(entry, dict) else None
            if not isinstance(car, dict):
                continue
            listing_url = sanitize_https_url(car.get("url") or "")
            if not listing_url or listing_url in existing_urls or listing_url in seen_cand:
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
            if max_km is not None:
                km_list = clean_num((car.get("mileageFromOdometer") or {}).get("value"))
                if km_list is None or km_list > max_km:
                    continue
            trans = car.get("vehicleTransmission") or ""
            if target.get("require_auto") and not is_listing_automatic(trans, name, target.get("force_auto", False)):
                continue

            seen_cand.add(listing_url)
            candidates.append((price, listing_url))

    candidates.sort(key=lambda x: x[0])
    to_inspect = candidates[: min(len(candidates), max(limit * 2, limit + 3))]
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
        if max_km is not None and (det.get("km") is None or det["km"] > max_km):
            continue
        fipe = det["fipe"]
        if fipe and not (0.70 <= (price / fipe) <= 1.35):
            continue

        m_id = re.search(r"/id-(\d+)/?", cand_url)
        cid = f"cnm-{m_id.group(1)}" if m_id else f"cnm-{abs(hash(cand_url)) % 10**9}"
        dedup_key = (norm(target["category"]), int(round(price)), norm(det["city"]), det.get("year") or 0)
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


# =============================================================================
# 2B. Descoberta Mobiauto (SP multi-página, 24 anúncios estruturados por página)
# =============================================================================
def discover_mobi_for_target(target: dict, existing_urls: set, existing_keys: set, pages: list, limit_override=None) -> list:
    mobi = target.get("mobi")
    if not mobi:
        return []
    limit = limit_override if limit_override is not None else target.get("per_run_mobi", 6)
    if limit <= 0:
        return []

    brand_slug, model_slug = mobi
    brand_kw = norm(target["brand_kw"])
    model_kw = norm(target["model_kw"])
    exclude_kw = norm(target.get("exclude_kw", ""))
    min_price = target["min_price"]
    max_price = target["max_price"]
    min_year = target["min_year"]
    max_km = target.get("max_km")
    today = datetime.date.today().isoformat()
    specs_tpl = MODEL_SPECS.get(target["specs_key"], MODEL_SPECS["pulse"])

    imported = []
    for pg in pages:
        if len(imported) >= limit:
            break
        list_url = (
            f"https://www.mobiauto.com.br/comprar/carros/sp/{brand_slug}/{model_slug}"
            if pg == 1
            else f"https://www.mobiauto.com.br/comprar/carros/sp/{brand_slug}/{model_slug}?page={pg}"
        )
        try:
            html_text = fetch_html(list_url, timeout=18)
        except Exception:
            continue

        blocks = parse_json_ld_blocks(html_text)
        item_list = []
        for obj in blocks:
            if obj.get("@type") == "ItemList":
                item_list = obj.get("itemListElement", [])
                break
        if not item_list:
            break

        for entry in item_list:
            if len(imported) >= limit:
                break
            if not isinstance(entry, dict):
                continue
            item = entry.get("item") or {}
            offers = item.get("offers") or {}
            if isinstance(offers, list):
                offers = offers[0] if offers else {}

            raw_url = (entry.get("url") or offers.get("url") or "").strip()
            listing_url = sanitize_https_url(raw_url.split("?")[0]) if raw_url else ""
            if not listing_url:
                continue
            if listing_url in existing_urls:
                continue

            avail = str(offers.get("availability") or "")
            if avail and "OutOfStock" in avail:
                continue

            seller = offers.get("seller") or {}
            addr = seller.get("address") or {}
            uf = (addr.get("addressRegion") or "").strip().upper()
            city = (addr.get("addressLocality") or "").strip()
            if uf != "SP" or not city:
                continue

            name = (item.get("name") or "").strip()
            brand = ((item.get("brand") or {}).get("name") or "").strip()
            model = (item.get("model") or "").strip()
            haystack = norm(f"{brand} {model} {name}")
            if brand_kw and brand_kw not in haystack:
                continue
            if model_kw and model_kw not in haystack:
                continue
            if exclude_kw and exclude_kw in haystack:
                continue

            price = clean_num(offers.get("price"))
            if not price or not (min_price <= price <= max_price):
                continue

            year = clean_num(item.get("vehicleModelDate"))
            if year and year < min_year:
                continue

            raw_trans = (item.get("vehicleTransmission") or "").strip()
            if target.get("require_auto") and not is_listing_automatic(raw_trans, name, target.get("force_auto", False)):
                continue

            km_val = (item.get("mileageFromOdometer") or {}).get("value")
            km = clean_num(km_val)
            if km is not None and km < 0:
                km = None
            if max_km is not None and (km is None or km > max_km):
                continue

            m_id = re.search(r"/detalhes/(\d+)", listing_url)
            cid = f"mobi-{m_id.group(1)}" if m_id else f"mobi-{abs(hash(listing_url)) % 10**9}"
            dedup_key = (norm(target["category"]), int(round(price)), norm(city), year or 0)
            if dedup_key in existing_keys:
                continue

            fuel = infer_fuel(item.get("fuelType") or "", name, target.get("force_electric", False))
            is_elec = "eletrico" in norm(fuel)
            is_hyb = "hibrid" in norm(fuel)
            trans = infer_transmission(raw_trans, name, is_elec, target.get("force_auto", False))
            if target.get("require_auto") and "manual" in norm(trans):
                continue

            img = (item.get("image") or "").strip()
            if isinstance(img, list):
                img = img[0] if img else ""
            if img and ",w_250" in img:
                img = img.replace(",w_250", ",w_640")
            img = sanitize_https_url(img)

            seller_name = (seller.get("name") or "").strip()
            if seller_name:
                seller_name = seller_name.title() if seller_name.isupper() else seller_name
            else:
                seller_name = "Loja na Mobiauto"

            title = format_car_title(name, is_hyb, is_elec, year)
            is_target = bool(target["is_target"])
            tags = ["Anúncio verificado", "Mobiauto"]
            if is_elec:
                tags.append("100% Elétrico")
            elif is_hyb:
                tags.append("Híbrido")
            if price <= 80000:
                tags.append("Até R$ 80k")
            elif price <= 120000:
                tags.append("Até R$ 120k")

            car_obj = {
                "id": cid,
                "isTarget": is_target,
                "modelCategory": target["category"],
                "title": title,
                "badge": "100% Elétrico" if is_elec else "Híbrido" if is_hyb else "Oferta Mobiauto",
                "year": int(year) if year else None,
                "km": int(km) if km is not None else None,
                "color": "Não informada",
                "fuel": fuel,
                "transmission": trans,
                "price": price,
                "fipePrice": None,
                "priceVsFipe": "FIPE indisponível",
                "image": img,
                "listingUrl": listing_url,
                "dealer": {
                    "name": seller_name,
                    "city": city,
                    "state": "SP",
                    "neighborhood": "",
                    "whatsapp": "",
                    "verified": True,
                },
                "specs": json.loads(json.dumps(specs_tpl)),
                "financing": build_financing(price),
                "cautelarStatus": "",
                "tags": tags,
                "portal": "Mobiauto",
                "verifiedAt": today,
            }
            if not is_target:
                car_obj["isSuggestion"] = True
                car_obj["priceTier"] = calc_tier(price)
            else:
                car_obj["priceTier"] = None

            imported.append(car_obj)
            existing_urls.add(listing_url)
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
        "Volkswagen T-Cross (<90k km)",
    ]
    meta["lastUpdated"] = agora
    meta["generatedAt"] = agora
    meta["catalogVersion"] = "v25"
    meta["totalCars"] = len(cars)
    meta["dailyUpdateSchedule"] = "A cada 6 horas (00h, 06h, 12h, 18h BRT — GitHub Actions)"

    db["stats"] = {
        "lastCheckDate": datetime.date.today().strftime("%d/%m/%Y"),
        "totalVehicles": len(cars),
        "targetModelsCount": len(alvos),
        "underBudgetCount": len(dentro_teto),
        "under120kCount": len(ate_120k),
        "electricCount": len(eletricos),
        "averagePulsePrice": round(sum(pulses) / len(pulses), 2) if pulses else 0,
        "status": "Radar contínuo ativo (Chaves na Mão + Mobiauto + Mercado Livre + Fiat Oficial)",
    }


def main():
    ap = argparse.ArgumentParser(description="AutoRadar SP — atualização automática contínua multi-portal")
    ap.add_argument("--dry-run", action="store_true", help="Não grava data/cars.json")
    ap.add_argument("--skip-audit", action="store_true", help="Pula auditoria dos anúncios existentes")
    ap.add_argument("--full-audit", action="store_true", help="Audita toda a base (ignora janela rotativa)")
    ap.add_argument("--pages", type=int, default=2, help="Quantidade de páginas Mobiauto por modelo nesta rodada")
    ap.add_argument("--max-new-per-model", type=int, default=None, help="Override de novos anúncios por modelo")
    ap.add_argument("--only-slug", default="", help="Executa descoberta apenas para o slug informado")
    args = ap.parse_args()

    now_utc = datetime.datetime.now(datetime.timezone.utc)
    slot = (now_utc.timetuple().tm_yday * 4 + (now_utc.hour // 6))
    # Rotaciona 2 cidades SP no Chaves na Mão e 2 páginas na Mobiauto a cada execução de 6h
    c_idx = (slot * 2) % len(CNM_SP_CITIES)
    rotated_cities = [CNM_SP_CITIES[c_idx], CNM_SP_CITIES[(c_idx + 1) % len(CNM_SP_CITIES)]]
    p_start = (slot % 4) + 1
    mobi_pages = sorted({1, p_start, p_start + 1} if args.pages >= 3 else {1, p_start if p_start > 1 else 2})[: max(1, args.pages)]

    log(f"=== AutoRadar SP Contínuo v24 (slot={slot}, CNM cidades={rotated_cities}, Mobiauto páginas={mobi_pages}) ===")
    with open(DATA_FILE, encoding="utf-8") as f:
        db = json.load(f)

    orig_cars = db.get("cars", [])
    kept_cars = []
    removed_log = []
    updated_count = 0
    today_iso = datetime.date.today().isoformat()

    # 1. Auditoria rotativa inteligente
    if args.skip_audit:
        kept_cars = [c for c in orig_cars if not c.get("id", "").startswith("fiat-argo-x-")]
    else:
        # Prioriza carros não verificados hoje (os mais antigos primeiro)
        to_audit = []
        skipped_recent = []
        for c in orig_cars:
            if c.get("id", "").startswith("fiat-argo-x-"):
                continue
            ver = c.get("verifiedAt") or "2000-01-01"
            if args.full_audit or ver < today_iso:
                to_audit.append(c)
            else:
                skipped_recent.append(c)

        to_audit.sort(key=lambda c: c.get("verifiedAt") or "2000-01-01")
        if not args.full_audit and len(to_audit) > AUDIT_BATCH_LIMIT:
            skipped_recent.extend(to_audit[AUDIT_BATCH_LIMIT:])
            to_audit = to_audit[:AUDIT_BATCH_LIMIT]

        log(f"Auditando {len(to_audit)} oferta(s) (pulando {len(skipped_recent)} já verificadas recentemente)...")
        with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
            results = list(ex.map(audit_existing_car, to_audit))
        for car, (action, payload) in zip(to_audit, results):
            if action == "skip_official":
                continue
            elif action == "remove":
                removed_log.append((car.get("id"), payload))
            elif action == "update":
                kept_cars.append(payload)
                updated_count += 1
            else:
                kept_cars.append(car)
        kept_cars.extend(skipped_recent)
        log(f"Auditoria concluída: {updated_count} atualizada(s), {len(removed_log)} removida(s) por 404/vendido.")
        for rid, reason in removed_log[:20]:
            log(f"  [DEL ] {rid}: {reason}")

    # 2. Versões oficiais Fiat Argo X + regra global do alvo VW T-Cross (< 90.000 km)
    argo_x_official = build_official_argo_x_offers()

    cars_by_id = {}
    tcross_pruned = 0
    for c in kept_cars + argo_x_official:
        hay_tc = norm(f"{c.get('modelCategory', '')} {c.get('title', '')}")
        if "t-cross" in hay_tc or "tcross" in hay_tc:
            km_v = c.get("km")
            if km_v is None or float(km_v) >= 90000:
                tcross_pruned += 1
                continue
            c["isTarget"] = True
            c.pop("isSuggestion", None)
            c["priceTier"] = None
            c["modelCategory"] = "Volkswagen T-Cross"
        cars_by_id[c["id"]] = c
    if tcross_pruned:
        log(f"Regra T-Cross (<90k km): {tcross_pruned} oferta(s) >= 90.000 km removida(s).")
    current_cars = list(cars_by_id.values())

    existing_urls = {c.get("listingUrl") for c in current_cars if c.get("listingUrl")}
    existing_keys = {
        (
            norm(c.get("modelCategory")),
            int(round(float(c.get("price") or 0))),
            norm((c.get("dealer") or {}).get("city")),
            int(c.get("year") or 0) if str(c.get("year") or "").isdigit() else 0,
        )
        for c in current_cars
    }

    # 3. Descoberta paralela acumulativa (Mobiauto + Chaves na Mão)
    capacity_left = max(0, MAX_TOTAL_CARS - len(cars_by_id))
    newly_discovered = []

    active_targets = DISCOVERY_TARGETS
    if args.only_slug:
        active_targets = [t for t in DISCOVERY_TARGETS if t.get("cnm_slug") == args.only_slug]

    if capacity_left > 0 and active_targets:
        log(f"Buscando novos anúncios em SP ({len(active_targets)} frentes × Chaves na Mão + Mobiauto; espaço={capacity_left})...")

        def run_both(tgt):
            out = []
            # Mobiauto (rápido: 1 request = 24 ofertas estruturadas)
            out.extend(
                discover_mobi_for_target(
                    tgt, set(existing_urls), set(existing_keys), mobi_pages, limit_override=args.max_new_per_model
                )
            )
            # Chaves na Mão (com FIPE oficial publicada no anúncio)
            out.extend(
                discover_cnm_for_target(
                    tgt, set(existing_urls), set(existing_keys), rotated_cities, limit_override=args.max_new_per_model
                )
            )
            return out

        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
            for batch in ex.map(run_both, active_targets):
                for c in batch:
                    if len(cars_by_id) >= MAX_TOTAL_CARS:
                        break
                    k = (
                        norm(c["modelCategory"]),
                        int(round(float(c["price"]))),
                        norm(c["dealer"]["city"]),
                        int(c.get("year") or 0),
                    )
                    if c["id"] not in cars_by_id and c["listingUrl"] not in existing_urls and k not in existing_keys:
                        cars_by_id[c["id"]] = c
                        existing_urls.add(c["listingUrl"])
                        existing_keys.add(k)
                        newly_discovered.append(c)
    else:
        log(f"Teto de {MAX_TOTAL_CARS} ofertas atingido — apenas auditoria/renovação executada.")

    log(f"Descoberta concluída: +{len(newly_discovered)} nova(s) oferta(s) real(is) em SP!")
    for c in newly_discovered[:25]:
        log(f"  [NEW ] {c['id']:<14} R$ {c['price']:>9,.0f}  {c['dealer']['city']}/SP  ({c['portal']}) {c['title'][:46]}")
    if len(newly_discovered) > 25:
        log(f"  ... e mais {len(newly_discovered) - 25} nova(s) oferta(s)!")

    final_cars = []
    for c in cars_by_id.values():
        raw_lu = str(c.get("listingUrl") or "").strip()
        if raw_lu:
            clean_lu = sanitize_https_url(raw_lu)
            if not clean_lu:
                continue
            c["listingUrl"] = clean_lu
        raw_img = str(c.get("image") or "").strip()
        if raw_img and not raw_img.startswith(("img/", "./img/")):
            c["image"] = sanitize_https_url(raw_img)
        final_cars.append(c)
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
        log("[dry-run] Nenhuma alteração gravada.")
        return 0

    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(db, f, indent=2, ensure_ascii=False)
        f.write("\n")
    log("data/cars.json atualizado com sucesso.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
