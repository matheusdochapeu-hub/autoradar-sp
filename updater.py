# -*- coding: utf-8 -*-
"""
AutoRadar SP — rotina de atualização automática do catálogo.

Executa:
  1. Auditoria das ofertas publicadas + descoberta de novas ofertas reais em SP
     (incluindo Pulse, BYD Dolphin, VW Tera, Fiat Argo X e modelos até R$ 120k)
     via scripts/auto_radar_update.py;
  2. Validação estrutural de data/cars.json;
  3. Sincronização automática do fallback offline em js/data.js (se Node estiver disponível).

Uso:
  python updater.py                 # atualização completa (auditoria + busca + sync)
  python updater.py --validate-only # apenas valida e recalcula estatísticas locais
"""

import argparse
import datetime
import json
import os
import shutil
import subprocess
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "data", "cars.json")
LOG_DIR = os.path.join(BASE_DIR, "logs")
LOG_FILE = os.path.join(LOG_DIR, "daily_update.log")

CAMPOS_OBRIGATORIOS = ("id", "title", "modelCategory", "price", "fuel", "dealer")


def log(msg):
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    formatted = f"[{timestamp}] {msg}"
    print(formatted)
    os.makedirs(LOG_DIR, exist_ok=True)
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(formatted + "\n")


def validar(cars):
    """Retorna a lista de problemas encontrados no catálogo."""
    problemas = []

    ids = [c.get("id") for c in cars]
    repetidos = {i for i in ids if ids.count(i) > 1}
    if repetidos:
        problemas.append(f"ids repetidos: {', '.join(sorted(repetidos))}")

    for car in cars:
        cid = car.get("id", "?")
        for campo in CAMPOS_OBRIGATORIOS:
            if not car.get(campo):
                problemas.append(f"{cid}: campo obrigatório ausente ({campo})")
        if not isinstance(car.get("price"), (int, float)) or car.get("price", 0) <= 0:
            problemas.append(f"{cid}: preço inválido")
        km = car.get("km")
        if km is not None and (not isinstance(km, (int, float)) or km < 0):
            problemas.append(f"{cid}: quilometragem inválida")
        if not car.get("dealer", {}).get("city"):
            problemas.append(f"{cid}: dealer.city ausente (filtro de região)")

    return problemas


def sync_fallback_if_available():
    node_exe = shutil.which("node")
    if not node_exe:
        log("Aviso: Node.js não encontrado no PATH — rode `node scripts/sync-fallback.js` manualmente.")
        return
    sync_script = os.path.join(BASE_DIR, "scripts", "sync-fallback.js")
    res = subprocess.run([node_exe, sync_script], cwd=BASE_DIR, capture_output=True, text=True)
    if res.returncode == 0:
        log(res.stdout.strip() or "Fallback js/data.js sincronizado.")
    else:
        log(f"ERRO ao sincronizar fallback: {res.stderr.strip()}")


def run_daily_update(validate_only=False):
    if not validate_only:
        auto_script = os.path.join(BASE_DIR, "scripts", "auto_radar_update.py")
        res = subprocess.run([sys.executable, auto_script], cwd=BASE_DIR)
        if res.returncode != 0:
            log("ERRO: auto_radar_update.py encerrou com falha.")
            return False

    if not os.path.exists(DATA_FILE):
        log(f"ERRO: {DATA_FILE} não encontrado.")
        return False

    with open(DATA_FILE, encoding="utf-8") as f:
        db = json.load(f)

    cars = db.get("cars", [])
    if not cars:
        log("ERRO: catálogo vazio — nada a fazer.")
        return False

    problemas = validar(cars)
    if problemas:
        for p in problemas:
            log(f"VALIDACAO: {p}")
        log(f"ERRO: {len(problemas)} problema(s) no catálogo.")
        return False

    sync_fallback_if_available()
    log(f"Validação final concluída com sucesso ({len(cars)} veículos ativos).")
    return True


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--validate-only", action="store_true")
    args = ap.parse_args()
    sys.exit(0 if run_daily_update(validate_only=args.validate_only) else 1)
