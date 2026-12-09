#!/usr/bin/env python3
"""Read-only exporter from F:\\investing-forest into static Hugo snapshots.

Produces:
  - static/forest/forest-data.json  (full interactive Market Graph & Company Forests data)
  - data/investing_forest.json      (lightweight SSR summary for Hugo homepage & /forest/ shell)

Never writes back to the source Investing-forest workspace.
"""

from __future__ import annotations

import argparse
import json
import pathlib
import re
import subprocess
import sys
import tomllib
from collections import Counter, defaultdict
from datetime import date, datetime, timezone
from typing import Any

DEFAULT_SOURCE = pathlib.Path(r"F:\investing-forest")
REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent

# Deterministic upstream -> downstream columns for the 22 Market Graph modules.
MODULE_LAYOUT_TIER: dict[str, tuple[int, str]] = {
    # Column 0: Macro, Liquidity & Financial Faucets
    "M.MACRO": (0, "macro"),
    "M.BANKING": (0, "macro"),
    "M.CREDIT": (0, "macro"),
    "M.ASSET-MGMT": (0, "macro"),
    "M.EQUITY": (0, "macro"),
    "M.BROKER": (0, "macro"),
    # Column 1: Capital Allocators & Demand Spenders
    "M.CSP-FIN": (1, "capital"),
    "M.CSP-CAPEX": (1, "capital"),
    "M.NEOCLOUD": (1, "capital"),
    "M.DEFENSE": (1, "capital"),
    "M.HEALTH-COST": (1, "capital"),
    # Column 2: Compute, Supply Chain & Grid Bottlenecks
    "M.COMPUTE": (2, "supply"),
    "M.FOUNDRY": (2, "supply"),
    "M.MEMORY": (2, "supply"),
    "M.OEM": (2, "supply"),
    "M.POWER-GRID": (2, "supply"),
    # Column 3: Revenue Monetization & Physical Economy
    "M.CLOUD-REV": (3, "real"),
    "M.INDUSTRIAL": (3, "real"),
    "M.AERO-DEF": (3, "real"),
    "M.AIRLINE": (3, "real"),
    "M.HEALTH": (3, "real"),
    "M.PHARMA": (3, "real"),
}

# Coarse sector grouping for Company Atlas filtering.
SECTOR_GROUPS: dict[str, dict[str, str]] = {
    "ai-cloud": {"zh": "云与算力平台", "en": "Cloud & AI Compute"},
    "semis-memory": {"zh": "半导体与存储", "en": "Semis & Memory"},
    "finance": {"zh": "金融与资管", "en": "Finance & Credit"},
    "industrial-power": {"zh": "工业电力与国防", "en": "Industrial, Power & Defense"},
    "energy-materials": {"zh": "能源与大宗材料", "en": "Energy & Materials"},
    "healthcare": {"zh": "医疗与医药", "en": "Healthcare & Pharma"},
    "consumer-retail": {"zh": "消费零售与地产", "en": "Consumer, Retail & Housing"},
    "niche": {"zh": "生态位专题", "en": "Ecosystem Niches"},
}

ENTITY_TO_SECTOR: dict[str, str] = {
    "AMZN": "ai-cloud",
    "GOOGL": "ai-cloud",
    "META": "ai-cloud",
    "MSFT": "ai-cloud",
    "ORCL": "ai-cloud",
    "CRWV": "ai-cloud",
    "DLR": "ai-cloud",
    "EQIX": "ai-cloud",
    "IRM": "ai-cloud",
    "NOW": "ai-cloud",
    "CRM": "ai-cloud",
    "SNOW": "ai-cloud",
    "PLTR": "ai-cloud",
    "ADBE": "ai-cloud",
    "INTU": "ai-cloud",
    "PANW": "ai-cloud",
    "NVDA": "semis-memory",
    "AVGO": "semis-memory",
    "TSM": "semis-memory",
    "TSMC": "semis-memory",
    "ASML": "semis-memory",
    "MU": "semis-memory",
    "INTC": "semis-memory",
    "AMD": "semis-memory",
    "ANET": "semis-memory",
    "AMAT": "semis-memory",
    "LRCX": "semis-memory",
    "DELL": "semis-memory",
    "SMCI": "semis-memory",
    "KLAC": "semis-memory",
    "TXN": "semis-memory",
    "ADI": "semis-memory",
    "HPE": "semis-memory",
    "JPM": "finance",
    "APO": "finance",
    "BLK": "finance",
    "ARES": "finance",
    "GS": "finance",
    "SCHW": "finance",
    "ARCC": "finance",
    "OWL": "finance",
    "BX": "finance",
    "KKR": "finance",
    "BAC": "finance",
    "MS": "finance",
    "IBKR": "finance",
    "COF": "finance",
    "AXP": "finance",
    "V": "finance",
    "MA": "finance",
    "BRK-B": "finance",
    "PGR": "finance",
    "CB": "finance",
    "CAT": "industrial-power",
    "CMI": "industrial-power",
    "GEV": "industrial-power",
    "RTX": "industrial-power",
    "VRT": "industrial-power",
    "CEG": "industrial-power",
    "ETN": "industrial-power",
    "VST": "industrial-power",
    "NEE": "industrial-power",
    "PWR": "industrial-power",
    "SO": "industrial-power",
    "AEP": "industrial-power",
    "DE": "industrial-power",
    "URI": "industrial-power",
    "HON": "industrial-power",
    "GE": "industrial-power",
    "LMT": "industrial-power",
    "BA": "industrial-power",
    "DAL": "industrial-power",
    "UAL": "industrial-power",
    "UNP": "industrial-power",
    "CSX": "industrial-power",
    "UPS": "industrial-power",
    "FDX": "industrial-power",
    "XOM": "energy-materials",
    "CVX": "energy-materials",
    "SLB": "energy-materials",
    "FCX": "energy-materials",
    "COP": "energy-materials",
    "VLO": "energy-materials",
    "KMI": "energy-materials",
    "SCCO": "energy-materials",
    "LIN": "energy-materials",
    "LLY": "healthcare",
    "UNH": "healthcare",
    "ELV": "healthcare",
    "CI": "healthcare",
    "HUM": "healthcare",
    "CVS": "healthcare",
    "HCA": "healthcare",
    "ISRG": "healthcare",
    "TMO": "healthcare",
    "ABBV": "healthcare",
    "WMT": "consumer-retail",
    "COST": "consumer-retail",
    "HD": "consumer-retail",
    "PG": "consumer-retail",
    "MCD": "consumer-retail",
    "DHI": "consumer-retail",
    "LEN": "consumer-retail",
    "ADVANCED-NODE": "niche",
}

# Preferred primary module when an entity touches multiple modules.
PRIMARY_MODULE_HINT: dict[str, str] = {
    "AMZN": "M.CLOUD-REV",
    "GOOGL": "M.CLOUD-REV",
    "META": "M.CLOUD-REV",
    "MSFT": "M.CLOUD-REV",
    "ORCL": "M.CSP-CAPEX",
    "CRWV": "M.NEOCLOUD",
    "DLR": "M.CSP-FIN",
    "EQIX": "M.CSP-FIN",
    "IRM": "M.CSP-FIN",
    "NOW": "M.CLOUD-REV",
    "CRM": "M.CLOUD-REV",
    "SNOW": "M.CLOUD-REV",
    "PLTR": "M.CLOUD-REV",
    "ADBE": "M.CLOUD-REV",
    "INTU": "M.CLOUD-REV",
    "PANW": "M.CLOUD-REV",
    "NVDA": "M.COMPUTE",
    "AVGO": "M.COMPUTE",
    "AMD": "M.COMPUTE",
    "ANET": "M.COMPUTE",
    "TXN": "M.COMPUTE",
    "ADI": "M.COMPUTE",
    "INTC": "M.FOUNDRY",
    "TSMC": "M.FOUNDRY",
    "TSM": "M.FOUNDRY",
    "ASML": "M.FOUNDRY",
    "AMAT": "M.FOUNDRY",
    "LRCX": "M.FOUNDRY",
    "KLAC": "M.FOUNDRY",
    "MU": "M.MEMORY",
    "SKHYNIX": "M.MEMORY",
    "NANYA": "M.MEMORY",
    "DELL": "M.OEM",
    "SMCI": "M.OEM",
    "HPE": "M.OEM",
    "WIWYNN": "M.OEM",
    "JPM": "M.BANKING",
    "BAC": "M.BANKING",
    "GS": "M.BANKING",
    "MS": "M.BANKING",
    "COF": "M.BANKING",
    "AXP": "M.BANKING",
    "V": "M.BANKING",
    "MA": "M.BANKING",
    "APO": "M.ASSET-MGMT",
    "BLK": "M.ASSET-MGMT",
    "ARES": "M.ASSET-MGMT",
    "OWL": "M.ASSET-MGMT",
    "BX": "M.ASSET-MGMT",
    "KKR": "M.ASSET-MGMT",
    "BRK-B": "M.ASSET-MGMT",
    "PGR": "M.ASSET-MGMT",
    "CB": "M.ASSET-MGMT",
    "ARCC": "M.CREDIT",
    "IBKR": "M.BROKER",
    "SCHW": "M.BROKER",
    "CAT": "M.INDUSTRIAL",
    "CMI": "M.INDUSTRIAL",
    "DE": "M.INDUSTRIAL",
    "URI": "M.INDUSTRIAL",
    "HON": "M.INDUSTRIAL",
    "LIN": "M.INDUSTRIAL",
    "WMT": "M.INDUSTRIAL",
    "COST": "M.INDUSTRIAL",
    "HD": "M.INDUSTRIAL",
    "PG": "M.INDUSTRIAL",
    "MCD": "M.INDUSTRIAL",
    "DHI": "M.INDUSTRIAL",
    "LEN": "M.INDUSTRIAL",
    "UNP": "M.INDUSTRIAL",
    "CSX": "M.INDUSTRIAL",
    "UPS": "M.INDUSTRIAL",
    "FDX": "M.INDUSTRIAL",
    "GEV": "M.POWER-GRID",
    "VRT": "M.POWER-GRID",
    "CEG": "M.POWER-GRID",
    "ETN": "M.POWER-GRID",
    "VST": "M.POWER-GRID",
    "NEE": "M.POWER-GRID",
    "SO": "M.POWER-GRID",
    "AEP": "M.POWER-GRID",
    "PWR": "M.POWER-GRID",
    "FCX": "M.POWER-GRID",
    "SCCO": "M.POWER-GRID",
    "XOM": "M.MACRO",
    "CVX": "M.MACRO",
    "SLB": "M.MACRO",
    "COP": "M.MACRO",
    "VLO": "M.MACRO",
    "KMI": "M.MACRO",
    "RTX": "M.AERO-DEF",
    "GE": "M.AERO-DEF",
    "LMT": "M.AERO-DEF",
    "BA": "M.AERO-DEF",
    "DAL": "M.AIRLINE",
    "UAL": "M.AIRLINE",
    "LLY": "M.PHARMA",
    "ABBV": "M.PHARMA",
    "TMO": "M.PHARMA",
    "UNH": "M.HEALTH",
    "CVS": "M.HEALTH",
    "CI": "M.HEALTH",
    "ELV": "M.HEALTH",
    "HUM": "M.HEALTH",
    "HCA": "M.HEALTH",
    "ISRG": "M.HEALTH",
    "CNC": "M.HEALTH",
    "MOH": "M.HEALTH",
    "CMS": "M.HEALTH-COST",
    "STATES": "M.HEALTH-COST",
    "BKNG": "M.AIRLINE",
    "ADVANCED-NODE": "M.FOUNDRY",
}


def read_jsonl(path: pathlib.Path) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    if not path.exists():
        return rows
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line:
            rows.append(json.loads(line))
    return rows


def read_json(path: pathlib.Path) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def read_toml(path: pathlib.Path) -> dict[str, Any]:
    return tomllib.loads(path.read_text(encoding="utf-8"))


def normalize_entity_from_on(on_val: Any) -> str | None:
    if not on_val:
        return None
    if isinstance(on_val, list):
        on_val = on_val[0] if on_val else None
    if not isinstance(on_val, str):
        return None
    return on_val.split(".", 1)[0].strip() or None


def clean_company_name(raw_company: Any, fallback_name: str, ticker: str) -> str:
    if isinstance(raw_company, dict):
        name = raw_company.get("name") or raw_company.get("full_name") or ""
        if name:
            return str(name).strip()
    if isinstance(raw_company, str) and raw_company.strip():
        text = raw_company.strip()
        # Strip long subtitle after colon if present (e.g. RTX Corporation（NYSE: RTX）：Collins...)
        text = re.split(r"：", text, maxsplit=1)[0].strip()
        return text
    if fallback_name:
        return fallback_name
    return ticker


def shorten_text(text: str, max_len: int = 150) -> str:
    cleaned = re.sub(r"\s+", " ", (text or "").strip())
    if len(cleaned) <= max_len:
        return cleaned
    cut = cleaned[:max_len]
    for sep in ("。", "；", "，", ". ", "; ", " "):
        idx = cut.rfind(sep)
        if idx > max_len * 0.55:
            return cut[: idx + (1 if sep in ("。",) else 0)].rstrip("；， ") + "…"
    return cut.rstrip() + "…"


def flatten_present(present: Any) -> str:
    if isinstance(present, str):
        return present.strip()
    if isinstance(present, dict):
        parts = []
        for k, v in present.items():
            if isinstance(v, str) and v.strip():
                parts.append(f"{k}: {v.strip()}")
        return " ".join(parts)
    return ""


def normalize_cycle(cycle: Any) -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    if isinstance(cycle, dict):
        for k, v in cycle.items():
            if isinstance(v, dict):
                out.append(
                    {
                        "line": str(k),
                        "position": str(v.get("position") or v.get("state") or v.get("stage") or "").strip(),
                        "indicators": [str(x) for x in (v.get("indicators") or [])][:5],
                    }
                )
            elif isinstance(v, str) and v.strip():
                out.append({"line": str(k), "position": v.strip(), "indicators": []})
    elif isinstance(cycle, str) and cycle.strip():
        out.append({"line": "整体周期", "position": cycle.strip(), "indicators": []})
    return [c for c in out if c["position"]]


def normalize_financing(fin: Any) -> dict[str, Any] | None:
    if not isinstance(fin, dict) or not fin:
        return None
    ocf_basis = fin.get("ocf_basis")
    fcf_basis = fin.get("fcf_basis")
    if not ocf_basis and not fcf_basis:
        return None
    return {
        "observed": fin.get("observed") or "",
        "unit": fin.get("unit") or "十亿美元",
        "graph_id": fin.get("graph") or "",
        "ocf": fin.get("ocf"),
        "capex": fin.get("capex"),
        "interest": fin.get("interest"),
        "principal_due": fin.get("principal_due"),
        "runway_months": fin.get("runway_months"),
        "ocf_basis": str(ocf_basis or ""),
        "fcf_basis": str(fcf_basis or ""),
        "why": shorten_text(str(fin.get("why") or ""), 260),
    }


def export_data(source_root: pathlib.Path) -> tuple[dict[str, Any], dict[str, Any]]:
    g = source_root / "graph"
    meta_toml = read_toml(g / "meta.toml")
    modules_raw = read_toml(g / "core/modules.toml").get("modules", [])
    entities_raw = read_jsonl(g / "core/entities.jsonl")
    forests_raw = read_jsonl(g / "core/forests.jsonl")
    quantities_raw = read_jsonl(g / "core/quantities.jsonl")
    attachments_raw = read_jsonl(g / "core/attachments.jsonl")
    income_links_raw = read_jsonl(g / "statements/1_income/links.jsonl")
    balance_rels_raw = read_jsonl(g / "statements/2_balance/relations.jsonl")
    cashflow_links_raw = read_jsonl(g / "statements/3_cashflow/links.jsonl")
    events_raw = read_jsonl(g / "ledger/events.jsonl")
    topology = read_json(g / "topology.json")

    monsoons_raw = read_toml(g / "statements/1_income/monsoons.toml").get("monsoons", [])
    boundaries_raw = read_toml(g / "statements/2_balance/boundaries.toml").get("boundaries", [])
    postures_raw = read_toml(g / "statements/3_cashflow/postures.toml").get("postures", [])
    reconciliations_raw = read_toml(g / "statements/4_reconciliation/reconciliations.toml").get("reconciliations", [])
    mirror_entries_raw = read_toml(g / "statements/4_reconciliation/mirror_entries.toml").get("mirror_entries", [])
    consolidations_raw = read_toml(g / "statements/4_reconciliation/consolidations.toml").get("consolidations", [])
    sys_toml_path = g / "statements/4_reconciliation/systems.toml"
    sys_toml = read_toml(sys_toml_path) if sys_toml_path.exists() else {}
    systems_raw = sys_toml.get("systems", [])
    couplings_raw = sys_toml.get("system_couplings", [])

    # Fetch live computed identities, cross-statement reconciliations, derived flows & systems telemetry read-only via graph.py statements
    live_identities: list[dict[str, Any]] = []
    live_reconciliations: dict[str, dict[str, Any]] = {}
    live_derived_flows: list[dict[str, Any]] = []
    live_systems_report: dict[str, Any] = {"systems": systems_raw, "couplings": couplings_raw, "gauges": {}}
    as_of_eval = str(meta_toml.get("updated_at") or "2026-12-08")
    try:
        raw_stmt = subprocess.check_output(
            [sys.executable, "-I", "-B", str(source_root / "tools" / "graph.py"), "statements", "--as-of", as_of_eval, "--json"],
            text=True,
            encoding="utf-8",
            timeout=60,
        )
        stmt_json = json.loads(raw_stmt)
        rec_block = stmt_json.get("reconciliations", {})
        for ident in rec_block.get("identities", []):
            live_identities.append(
                {
                    "id": ident.get("id") or "",
                    "name": ident.get("name") or "",
                    "status": ident.get("status") or "",
                    "observed": ident.get("observed") or "",
                    "residual": ident.get("residual"),
                    "residual_name": ident.get("residual_name") or "",
                    "residual_share": ident.get("residual_share"),
                    "missing": ident.get("missing") or [],
                    "terms": [
                        {
                            "name": t.get("name") or "",
                            "sign": t.get("sign") or "+",
                            "value": t.get("value"),
                            "observed": t.get("observed") or "",
                        }
                        for t in (ident.get("terms") or [])
                    ],
                    "memo": [
                        {
                            "name": m.get("name") or "",
                            "value": m.get("value"),
                            "observed": m.get("observed") or "",
                        }
                        for m in (ident.get("memo") or [])
                    ],
                }
            )
        for rec in rec_block.get("cross_statement", []):
            if rec.get("id"):
                live_reconciliations[rec["id"]] = {
                    "status": rec.get("status") or "",
                    "summary": rec.get("summary") or "",
                }
        live_derived_flows = rec_block.get("derived_counterparty_flows") or []
        if isinstance(rec_block.get("systems"), dict) and rec_block["systems"].get("systems"):
            live_systems_report = rec_block["systems"]
    except Exception as exc:
        print(f"  [warn] live statements eval skipped: {exc}", file=sys.stderr)

    # Index quantities & entities
    quantities_by_id: dict[str, dict[str, Any]] = {}
    qty_by_module: dict[str, list[dict[str, Any]]] = defaultdict(list)
    entity_module_counts: dict[str, Counter[str]] = defaultdict(Counter)
    entity_qty_count: Counter[str] = Counter()

    for q in quantities_raw:
        qid = q["id"]
        ent = normalize_entity_from_on(q.get("on"))
        mod = q.get("module") or ""
        q_item = {
            "id": qid,
            "name": q.get("name") or qid,
            "unit": q.get("unit") or "",
            "cadence": q.get("cadence") or "",
            "nature": q.get("nature") or "",
            "statement": q.get("statement") or "",
            "module": mod,
            "entity": ent or "",
            "kind": q.get("kind") or "",
        }
        quantities_by_id[qid] = q_item
        if mod:
            qty_by_module[mod].append(q_item)
        if ent:
            entity_qty_count[ent] += 1
            if mod:
                entity_module_counts[ent][mod] += 1

    # Index links by id across income & cashflow (excluding superseded links)
    all_links_by_id: dict[str, dict[str, Any]] = {}
    active_income_links: list[dict[str, Any]] = []
    active_cashflow_links: list[dict[str, Any]] = []

    def enrich_link(raw: dict[str, Any], statement: str) -> dict[str, Any]:
        fq = quantities_by_id.get(raw.get("from", ""), {})
        tq = quantities_by_id.get(raw.get("to", ""), {})
        return {
            "id": raw["id"],
            "from": raw.get("from", ""),
            "to": raw.get("to", ""),
            "from_name": fq.get("name") or raw.get("from", ""),
            "to_name": tq.get("name") or raw.get("to", ""),
            "from_module": fq.get("module") or "",
            "to_module": tq.get("module") or "",
            "from_entity": fq.get("entity") or "",
            "to_entity": tq.get("entity") or "",
            "statement": statement,
            "type": raw.get("type") or "",
            "sign": raw.get("sign") or "",
            "identity": raw.get("identity") or "",
            "mechanism": raw.get("mechanism") or "",
            "lag": raw.get("lag") or "",
            "conditions": raw.get("conditions") or "",
        }

    for raw in income_links_raw:
        if raw.get("superseded_by"):
            continue
        item = enrich_link(raw, "income")
        all_links_by_id[item["id"]] = item
        active_income_links.append(item)

    for raw in cashflow_links_raw:
        if raw.get("superseded_by"):
            continue
        item = enrich_link(raw, "cashflow")
        all_links_by_id[item["id"]] = item
        active_cashflow_links.append(item)

    # Index forest registry
    forest_by_entity: dict[str, dict[str, Any]] = {}
    forest_by_id: dict[str, dict[str, Any]] = {}
    for fr in forests_raw:
        forest_by_id[fr["id"]] = fr
        comp = fr.get("company") or ""
        if comp:
            forest_by_entity[comp] = fr

    # Modules lookup
    modules_by_id: dict[str, dict[str, Any]] = {}
    for idx, m in enumerate(modules_raw):
        mid = m["id"]
        tier, tier_group = MODULE_LAYOUT_TIER.get(mid, (3, "real"))
        modules_by_id[mid] = {
            "id": mid,
            "name": m.get("name") or mid,
            "scope": m.get("scope") or "",
            "statement": m.get("statement") or "income",
            "order": idx,
            "tier": tier,
            "tier_group": tier_group,
            "quantity_count": len(qty_by_module.get(mid, [])),
            "entities": [],
            "companies": [],
            "monsoons": [],
            "boundaries_count": 0,
        }

    for mon in monsoons_raw:
        mid = mon.get("module")
        if mid in modules_by_id:
            modules_by_id[mid]["monsoons"].append(
                {
                    "id": mon["id"],
                    "name": mon.get("name") or mon["id"],
                    "poles": mon.get("poles") or [],
                    "member_count": len(mon.get("members") or []),
                }
            )

    for bnd in boundaries_raw:
        q_ref = (bnd.get("measure") or {}).get("quantity")
        mid = quantities_by_id.get(q_ref or "", {}).get("module")
        if mid in modules_by_id:
            modules_by_id[mid]["boundaries_count"] += 1

    # Load L0 accounting sensors (strictly objective accounting ledgers, zero subjective paths)
    sensors_dir = source_root / "sensors"
    sensors_raw_by_entity: dict[str, dict[str, Any]] = {}
    if sensors_dir.exists():
        for sp in sorted(sensors_dir.glob("*.json")):
            try:
                sd = read_json(sp)
                seid = str(sd.get("entity") or sp.stem).upper()
                sensors_raw_by_entity[seid] = sd
            except Exception:
                continue

    # Entities lookup
    entities_by_id: dict[str, dict[str, Any]] = {}
    for e in entities_raw:
        eid = e["id"]
        fr = forest_by_entity.get(eid)
        sd = sensors_raw_by_entity.get(eid)
        counts = entity_module_counts.get(eid, Counter())
        primary_mod = PRIMARY_MODULE_HINT.get(eid) or (sd.get("primary_module") if sd else "")
        if not primary_mod or primary_mod not in modules_by_id:
            primary_mod = counts.most_common(1)[0][0] if counts else "M.CLOUD-REV"
        all_mods = [m for m, _ in counts.most_common()]
        if primary_mod not in all_mods:
            all_mods.insert(0, primary_mod)
        ticker = pathlib.Path(fr["path"]).name if fr and fr.get("kind") == "forest" else eid
        ent_tier = "forest" if fr else ("sensor" if sd else (e.get("tier") or "external"))
        ent_obj = {
            "id": eid,
            "ticker": ticker,
            "name": e.get("name") or (sd.get("name") if sd else "") or eid,
            "businesses": [
                {
                    "id": b.get("id") or "",
                    "name": b.get("name") or "",
                    "unit": b.get("unit") or "",
                    "payer": b.get("payer") or "",
                }
                for b in (e.get("businesses") or [])
            ],
            "primary_module": primary_mod,
            "modules": all_mods,
            "sector_group": e.get("sector_group") or ENTITY_TO_SECTOR.get(eid) or ENTITY_TO_SECTOR.get(ticker) or "industrial-power",
            "tier": ent_tier,
            "has_forest": bool(fr),
            "has_sensor": bool(sd),
            "escalation_triggered": bool((sd or {}).get("escalation_check", {}).get("triggered")),
            "forest_id": fr["id"] if fr else None,
            "sensor_id": sd.get("id") if sd else None,
            "quantity_count": entity_qty_count.get(eid, 0),
        }
        entities_by_id[eid] = ent_obj
        if primary_mod in modules_by_id:
            modules_by_id[primary_mod]["entities"].append(eid)

    # Balance-sheet business relations
    balance_relations: list[dict[str, Any]] = []
    relations_by_entity: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for rel in balance_rels_raw:
        if rel.get("superseded_by"):
            continue
        f_ent = normalize_entity_from_on(rel.get("from")) or ""
        t_ent = normalize_entity_from_on(rel.get("to")) or ""
        item = {
            "id": rel["id"],
            "from": rel.get("from") or "",
            "to": rel.get("to") or "",
            "from_entity": f_ent,
            "to_entity": t_ent,
            "type": rel.get("type") or "",
            "mechanism": rel.get("mechanism") or rel.get("note") or "",
            "size": rel.get("size") or "",
            "identity": rel.get("identity") or "",
        }
        balance_relations.append(item)
        if f_ent:
            relations_by_entity[f_ent].append({**item, "direction": "out", "peer": t_ent})
        if t_ent and t_ent != f_ent:
            relations_by_entity[t_ent].append({**item, "direction": "in", "peer": f_ent})

    # Events grouped by entity
    events_by_entity: dict[str, list[dict[str, Any]]] = defaultdict(list)
    events_clean: list[dict[str, Any]] = []
    for ev in events_raw:
        item = {
            "id": ev["id"],
            "entity": ev.get("entity") or "",
            "form": ev.get("form") or "",
            "filed": ev.get("filed") or "",
            "category": ev.get("category") or "",
            "description": ev.get("description") or "",
            "status": ev.get("status") or "",
        }
        events_clean.append(item)
        if item["entity"]:
            events_by_entity[item["entity"]].append(item)
    for eid in events_by_entity:
        events_by_entity[eid].sort(key=lambda x: x["filed"], reverse=True)

    # Chokepoints & exposure from topology.json
    chokepoints_by_forest: dict[str, list[dict[str, Any]]] = defaultdict(list)
    chokepoint_agg: dict[str, dict[str, Any]] = {}
    for cp in topology.get("chokepoints", []):
        fid = cp["forest"]
        qid = cp["chokepoint"]
        from_mod = cp["from_module"]
        q_info = quantities_by_id.get(qid, {})
        fr = forest_by_id.get(fid, {})
        ticker = pathlib.Path(fr["path"]).name if fr and fr.get("kind") == "forest" else (fr.get("company") or fid)
        chokepoints_by_forest[fid].append(
            {
                "quantity": qid,
                "quantity_name": q_info.get("name") or qid,
                "module": q_info.get("module") or "",
                "statement": q_info.get("statement") or "",
                "from_module": from_mod,
                "from_module_name": modules_by_id.get(from_mod, {}).get("name") or from_mod,
            }
        )
        if qid not in chokepoint_agg:
            chokepoint_agg[qid] = {
                "quantity": qid,
                "name": q_info.get("name") or qid,
                "module": q_info.get("module") or "",
                "module_name": modules_by_id.get(q_info.get("module", ""), {}).get("name") or q_info.get("module", ""),
                "statement": q_info.get("statement") or "",
                "affected_companies": set(),
                "from_modules": set(),
                "count": 0,
            }
        chokepoint_agg[qid]["affected_companies"].add(ticker)
        chokepoint_agg[qid]["from_modules"].add(from_mod)
        chokepoint_agg[qid]["count"] += 1

    chokepoint_index = []
    for item in chokepoint_agg.values():
        chokepoint_index.append(
            {
                "quantity": item["quantity"],
                "name": item["name"],
                "module": item["module"],
                "module_name": item["module_name"],
                "statement": item["statement"],
                "affected_companies": sorted(item["affected_companies"]),
                "from_modules": sorted(item["from_modules"]),
                "pair_count": item["count"],
                "company_count": len(item["affected_companies"]),
            }
        )
    chokepoint_index.sort(key=lambda x: (-x["company_count"], -x["pair_count"], x["quantity"]))

    # Attachments count per forest
    attachments_by_forest: dict[str, Counter[str]] = defaultdict(Counter)
    for att in attachments_raw:
        fid = att.get("forest")
        if fid:
            attachments_by_forest[fid][att.get("kind") or "other"] += 1

    # Build Researched Companies & Niches
    companies: list[dict[str, Any]] = []
    for fr in sorted(forests_raw, key=lambda x: (0 if x.get("kind") == "forest" else 1, x.get("company", ""))):
        fid = fr["id"]
        kind = fr.get("kind") or "forest"
        rel_path = fr.get("path") or ""
        folder = source_root / rel_path
        if not folder.exists():
            continue

        entity_id = fr.get("company") or folder.name.upper()
        ticker = folder.name if kind == "forest" else entity_id
        f_json = read_json(folder / "forest.json") if (folder / "forest.json").exists() else {}
        m_json = read_json(folder / "model.json") if (folder / "model.json").exists() else {}

        ent_meta = entities_by_id.get(entity_id, {})
        name = clean_company_name(m_json.get("company"), ent_meta.get("name", ""), ticker)
        if kind == "niche":
            name = "先进制程生态位（Advanced Node）"

        # Paths & weights (sanitized: structural evolution + weights + falsification triggers; no private target prices)
        weights_map = f_json.get("weights") or {}
        paths_dir = folder / "paths"
        paths_by_id: dict[str, dict[str, Any]] = {}
        if paths_dir.exists():
            for p_file in sorted(paths_dir.glob("*.json")):
                pj = read_json(p_file)
                pid = pj.get("id") or p_file.stem
                paths_by_id[pid] = pj

        ordered_pids = list(weights_map.keys()) + [pid for pid in paths_by_id if pid not in weights_map]
        paths_list: list[dict[str, Any]] = []
        for pid in ordered_pids:
            pj = paths_by_id.get(pid, {})
            w = weights_map.get(pid)
            paths_list.append(
                {
                    "id": pid,
                    "name": pj.get("name") or pid,
                    "horizon": pj.get("horizon") or "",
                    "weight": round(float(w), 4) if isinstance(w, (int, float)) else None,
                    "why_this_evolution": shorten_text(str(pj.get("why_this_evolution") or ""), 280),
                    "would_change_my_mind": shorten_text(str(pj.get("would_change_my_mind") or ""), 220),
                }
            )
        paths_list.sort(key=lambda x: -(x["weight"] if x["weight"] is not None else -1))

        residual = f_json.get("residual")
        if not isinstance(residual, (int, float)):
            w_sum = sum(p["weight"] for p in paths_list if isinstance(p["weight"], (int, float)))
            residual = round(max(0.0, 1.0 - w_sum), 4) if w_sum > 0 else 0.0
        else:
            residual = round(float(residual), 4)

        # Upstream exposures from topology.json
        raw_exp = topology.get("exposure", {}).get(fid, {})
        exposures: list[dict[str, Any]] = []
        for mid, edata in raw_exp.items():
            nearest_id = edata.get("nearest") or ""
            exposures.append(
                {
                    "module": mid,
                    "module_name": modules_by_id.get(mid, {}).get("name") or mid,
                    "statement": modules_by_id.get(mid, {}).get("statement") or "income",
                    "distance": edata.get("distance", 0),
                    "nodes": edata.get("nodes", 0),
                    "nearest": nearest_id,
                    "nearest_name": quantities_by_id.get(nearest_id, {}).get("name") or nearest_id,
                    "chain": edata.get("chain") or [],
                    "weak_share": edata.get("weak_share", 0.0),
                }
            )
        exposures.sort(key=lambda x: (x["distance"], -x["nodes"], x["module"]))

        # Deduplicate chokepoints per company
        cp_by_q: dict[str, dict[str, Any]] = {}
        for cp in chokepoints_by_forest.get(fid, []):
            qid = cp["quantity"]
            if qid not in cp_by_q:
                cp_by_q[qid] = {
                    "quantity": qid,
                    "quantity_name": cp["quantity_name"],
                    "module": cp["module"],
                    "module_name": modules_by_id.get(cp["module"], {}).get("name") or cp["module"],
                    "statement": cp["statement"],
                    "from_modules": [],
                }
            if cp["from_module"] not in cp_by_q[qid]["from_modules"]:
                cp_by_q[qid]["from_modules"].append(cp["from_module"])
        company_chokepoints = sorted(cp_by_q.values(), key=lambda x: (-len(x["from_modules"]), x["quantity"]))

        primary_mod = PRIMARY_MODULE_HINT.get(entity_id) or ent_meta.get("primary_module") or "M.CLOUD-REV"
        if primary_mod in modules_by_id and ticker not in modules_by_id[primary_mod]["companies"]:
            modules_by_id[primary_mod]["companies"].append(ticker)

        present_full = flatten_present(m_json.get("present"))
        raw_scope = m_json.get("scope")
        if isinstance(raw_scope, dict):
            raw_qs = raw_scope.get("questions") or []
            if isinstance(raw_qs, str):
                raw_qs = [raw_qs]
        elif isinstance(raw_scope, str) and raw_scope.strip():
            raw_qs = [raw_scope.strip()]
        else:
            raw_qs = []

        sys_block = f_json.get("system")
        if not isinstance(sys_block, dict):
            sys_block = {"state": str(sys_block or "")}
        sys_readings = []
        for r in (sys_block.get("readings") or [])[:6]:
            if isinstance(r, dict):
                sys_readings.append(
                    {
                        "what": str(r.get("what") or ""),
                        "now": str(r.get("now") or ""),
                        "observed_at": str(r.get("observed_at") or ""),
                    }
                )

        financing = normalize_financing(f_json.get("financing"))
        sector_group = ent_meta.get("sector_group") or ENTITY_TO_SECTOR.get(ticker) or ENTITY_TO_SECTOR.get(entity_id) or "industrial-power"
        fiscal_as_of = str((financing or {}).get("observed") or "").strip()

        # Per-entity cashflow/funding links (both internal channels & cross-entity funding)
        company_funding_links = []
        for l in active_cashflow_links:
            fe, te = l["from_entity"], l["to_entity"]
            if fe == entity_id or te == entity_id:
                scope = "internal" if fe == entity_id and te == entity_id else ("out" if fe == entity_id else "in")
                company_funding_links.append(
                    {
                        "id": l["id"],
                        "scope": scope,
                        "type": l["type"],
                        "sign": l["sign"],
                        "from": l["from"],
                        "to": l["to"],
                        "from_name": l["from_name"],
                        "to_name": l["to_name"],
                        "from_entity": fe,
                        "to_entity": te,
                        "mechanism": l["mechanism"],
                        "lag": l["lag"],
                        "conditions": l["conditions"],
                    }
                )
        company_mirror_ids = [
            me["id"] for me in mirror_entries_raw if entity_id in (me.get("entities") or []) or ticker in (me.get("entities") or [])
        ]
        company_system_ids = [
            sy["id"] for sy in systems_raw if entity_id in (sy.get("entities") or []) or ticker in (sy.get("entities") or [])
        ]
        company_consolidation_ids = [
            cs["id"] for cs in consolidations_raw if entity_id in (cs.get("entities") or []) or ticker in (cs.get("entities") or [])
        ]

        companies.append(
            {
                "id": ticker,
                "entity_id": entity_id,
                "forest_id": fid,
                "kind": kind,
                "tier": "forest" if kind == "forest" else "niche",
                "name": name,
                "as_of": str(m_json.get("as_of") or f_json.get("as_of") or fr.get("cutoff") or ""),
                "fiscal_as_of": fiscal_as_of,
                "cutoff": str(fr.get("cutoff") or ""),
                "primary_module": primary_mod,
                "primary_module_name": modules_by_id.get(primary_mod, {}).get("name") or primary_mod,
                "modules": ent_meta.get("modules") or [primary_mod],
                "sector_group": sector_group,
                "sector_label": SECTOR_GROUPS[sector_group]["zh"],
                "present": shorten_text(present_full, 560),
                "present_short": shorten_text(present_full, 128),
                "questions": [shorten_text(str(q), 140) for q in raw_qs if str(q).strip()][:5],
                "cycle": normalize_cycle(m_json.get("cycle")),
                "financing": financing,
                "paths": paths_list,
                "residual": residual,
                "why": shorten_text(str(f_json.get("why") or ""), 420),
                "system": {
                    "state": shorten_text(str(sys_block.get("state") or ""), 380),
                    "why": shorten_text(str(sys_block.get("why") or ""), 240),
                    "readings": sys_readings,
                },
                "exposures": exposures,
                "chokepoints": company_chokepoints,
                "relations": relations_by_entity.get(entity_id, []),
                "funding_links": company_funding_links,
                "mirror_ids": company_mirror_ids,
                "system_ids": company_system_ids,
                "consolidation_ids": company_consolidation_ids,
                "events": events_by_entity.get(entity_id, [])[:6],
                "attachments": dict(attachments_by_forest.get(fid, {})),
                "members": f_json.get("members") or [],
            }
        )

    # Build L0 Accounting Sensors list (strictly objective accounting ledgers, zero subjective forecasts)
    sensors_list: list[dict[str, Any]] = []
    for seid in sorted(sensors_raw_by_entity.keys()):
        sd = sensors_raw_by_entity[seid]
        ent_meta = entities_by_id.get(seid, {})
        sec_grp = sd.get("sector_group") or ent_meta.get("sector_group") or ENTITY_TO_SECTOR.get(seid) or "finance"
        primary_mod = PRIMARY_MODULE_HINT.get(seid) or sd.get("primary_module") or ent_meta.get("primary_module") or "M.BANKING"
        minsky_raw = sd.get("minsky") or {}
        esc_raw = sd.get("escalation_check") or {}
        acct_items = []
        raw_accts = sd.get("counterparty_accounts") or {}
        if isinstance(raw_accts, dict):
            for k, v in raw_accts.items():
                if isinstance(v, dict):
                    acct_items.append(
                        {
                            "key": k,
                            "label": str(v.get("label") or k),
                            "value": v.get("value"),
                            "unit": str(v.get("unit") or ""),
                            "period": str(v.get("period") or ""),
                            "note": shorten_text(str(v.get("note") or ""), 200),
                        }
                    )
        kpis_clean = [
            {
                "id": str(kp.get("id") or ""),
                "name": str(kp.get("name") or ""),
                "value": kp.get("value"),
                "unit": str(kp.get("unit") or ""),
                "period": str(kp.get("period") or ""),
                "interpretation": shorten_text(str(kp.get("interpretation") or ""), 180),
            }
            for kp in (sd.get("sector_kpis") or [])
            if isinstance(kp, dict)
        ]
        mirror_ids = sorted(
            {
                *[str(x) for x in (sd.get("mirrors_supported") or []) if str(x)],
                *[me["id"] for me in mirror_entries_raw if seid in (me.get("entities") or [])],
            }
        )
        system_ids = [sy["id"] for sy in systems_raw if seid in (sy.get("entities") or [])]
        cons_ids = [cs["id"] for cs in consolidations_raw if seid in (cs.get("entities") or [])]
        sensors_list.append(
            {
                "id": seid,
                "sensor_id": str(sd.get("id") or f"SENSOR.{seid}"),
                "entity_id": seid,
                "tier": "sensor",
                "name": str(sd.get("name") or ent_meta.get("name") or seid),
                "as_of": str(sd.get("as_of") or ""),
                "filed_at": str(sd.get("filed_at") or ""),
                "checked_at": str(sd.get("checked_at") or ""),
                "primary_module": primary_mod,
                "primary_module_name": modules_by_id.get(primary_mod, {}).get("name") or primary_mod,
                "sector_group": sec_grp,
                "sector_label": SECTOR_GROUPS.get(sec_grp, {}).get("zh", sec_grp),
                "admission_reason": shorten_text(str(sd.get("admission_reason") or ""), 260),
                "admission_short": shorten_text(str(sd.get("admission_reason") or ""), 118),
                "minsky": {
                    "ocf_basis": str(minsky_raw.get("ocf_basis") or ""),
                    "fcf_basis": str(minsky_raw.get("fcf_basis") or ""),
                    "basis_note": str(minsky_raw.get("basis_note") or ""),
                    "unit": str(minsky_raw.get("unit") or "十亿美元"),
                    "ocf": minsky_raw.get("ocf"),
                    "capex": minsky_raw.get("capex"),
                    "fcf": minsky_raw.get("fcf"),
                    "debt": minsky_raw.get("debt"),
                    "cash": minsky_raw.get("cash"),
                    "due_12m": minsky_raw.get("due_12m"),
                    "why": shorten_text(str(minsky_raw.get("why") or ""), 260),
                },
                "counterparty_accounts": acct_items,
                "sector_kpis": kpis_clean,
                "escalation_check": {
                    "triggered": bool(esc_raw.get("triggered")),
                    "reasons": [str(r) for r in (esc_raw.get("reasons") or [])],
                },
                "mirrors_supported": mirror_ids,
                "boundaries_supported": [str(x) for x in (sd.get("boundaries_supported") or [])],
                "system_ids": system_ids,
                "consolidation_ids": cons_ids,
                "relations": relations_by_entity.get(seid, []),
                "facts_count": len(sd.get("facts") or []),
                "gaps": [str(gp) for gp in (sd.get("gaps") or [])],
            }
        )
    sensors_by_entity = {s["entity_id"]: s for s in sensors_list}

    # Module-to-module edges enriched with detailed links
    module_edges: list[dict[str, Any]] = []
    for me in topology.get("module_graph", []):
        link_objs = [all_links_by_id[lid] for lid in me.get("links", []) if lid in all_links_by_id]
        stmts = sorted({l["statement"] for l in link_objs}) or [modules_by_id.get(me["from"], {}).get("statement", "income")]
        module_edges.append(
            {
                "from": me["from"],
                "to": me["to"],
                "from_name": modules_by_id.get(me["from"], {}).get("name") or me["from"],
                "to_name": modules_by_id.get(me["to"], {}).get("name") or me["to"],
                "count": len(me.get("links", [])),
                "types": me.get("types") or {},
                "statements": stmts,
                "primary_statement": stmts[0],
                "weak": me.get("weak", 0),
                "calibrated": me.get("calibrated", 0),
                "links": [
                    {
                        "id": l["id"],
                        "from": l["from"],
                        "to": l["to"],
                        "from_name": l["from_name"],
                        "to_name": l["to_name"],
                        "statement": l["statement"],
                        "type": l["type"],
                        "sign": l["sign"],
                        "mechanism": l["mechanism"],
                        "lag": l["lag"],
                        "conditions": l["conditions"],
                    }
                    for l in link_objs
                ],
            }
        )

    # Identify systemic aggregate market hub quantities that bridge >= 2 entities (or sit in top chokepoints/centrality)
    hub_entity_touch: dict[str, set[str]] = defaultdict(set)
    for l in active_income_links + active_cashflow_links:
        fe, te = l["from_entity"], l["to_entity"]
        if fe and not te and l["to"] in quantities_by_id:
            hub_entity_touch[l["to"]].add(fe)
        elif te and not fe and l["from"] in quantities_by_id:
            hub_entity_touch[l["from"]].add(te)

    top_hub_ids = {
        qid
        for qid, ents in hub_entity_touch.items()
        if len(ents) >= 2 and qid not in {"Q.CSP.cash", "Q.CSP.ocf", "Q.CSP.debt"}
    }
    # Always include core credit/capex hubs from chokepoints
    for cp in chokepoint_index[:6]:
        if cp["quantity"] in quantities_by_id and not quantities_by_id[cp["quantity"]]["entity"]:
            top_hub_ids.add(cp["quantity"])

    hub_nodes: list[dict[str, Any]] = []
    for qid in sorted(top_hub_ids):
        qi = quantities_by_id[qid]
        hub_nodes.append(
            {
                "id": qid,
                "ticker": qid.replace("Q.", ""),
                "name": qi["name"],
                "primary_module": qi["module"],
                "statement": qi["statement"] or "cashflow",
                "is_hub": True,
                "touched_entities": sorted(hub_entity_touch.get(qid, set())),
            }
        )

    # Aggregated entity-to-entity & entity-to-hub edges across all 3 statements
    valid_graph_nodes = set(entities_by_id.keys()) | top_hub_ids
    entity_edge_buckets: dict[tuple[str, str, str], dict[str, Any]] = {}
    for rel in balance_relations:
        a, b = rel["from_entity"], rel["to_entity"]
        if not a or not b or a == b or a not in valid_graph_nodes or b not in valid_graph_nodes:
            continue
        key = (a, b, "balance")
        if key not in entity_edge_buckets:
            entity_edge_buckets[key] = {
                "source": a,
                "target": b,
                "statement": "balance",
                "types": set(),
                "links": [],
            }
        entity_edge_buckets[key]["types"].add(rel["type"])
        entity_edge_buckets[key]["links"].append(
            {
                "id": rel["id"],
                "type": rel["type"],
                "from": rel["from"],
                "to": rel["to"],
                "mechanism": rel["mechanism"],
                "size": rel["size"],
            }
        )

    for stmt_name, link_list in (("income", active_income_links), ("cashflow", active_cashflow_links)):
        for l in link_list:
            a = l["from_entity"] or (l["from"] if l["from"] in top_hub_ids else "")
            b = l["to_entity"] or (l["to"] if l["to"] in top_hub_ids else "")
            if not a or not b or a == b or a not in valid_graph_nodes or b not in valid_graph_nodes:
                continue
            key = (a, b, stmt_name)
            if key not in entity_edge_buckets:
                entity_edge_buckets[key] = {
                    "source": a,
                    "target": b,
                    "statement": stmt_name,
                    "types": set(),
                    "links": [],
                }
            entity_edge_buckets[key]["types"].add(l["type"] or stmt_name)
            entity_edge_buckets[key]["links"].append(
                {
                    "id": l["id"],
                    "type": l["type"],
                    "sign": l["sign"],
                    "from_name": l["from_name"],
                    "to_name": l["to_name"],
                    "mechanism": l["mechanism"],
                    "lag": l["lag"],
                }
            )

    entity_edges = [
        {
            "source": v["source"],
            "target": v["target"],
            "statement": v["statement"],
            "types": sorted(v["types"]),
            "count": len(v["links"]),
            "links": v["links"][:8],
        }
        for v in entity_edge_buckets.values()
    ]
    entity_edges.sort(key=lambda x: (x["statement"], x["source"], x["target"]))

    # Enrich 14 entity/quantity feedback loops
    loops_clean: list[dict[str, Any]] = []
    for idx, lp in enumerate(topology.get("loops", [])):
        nodes = [
            {
                "id": qid,
                "name": quantities_by_id.get(qid, {}).get("name") or qid,
                "module": quantities_by_id.get(qid, {}).get("module") or "",
                "module_name": modules_by_id.get(quantities_by_id.get(qid, {}).get("module", ""), {}).get("name") or "",
                "statement": quantities_by_id.get(qid, {}).get("statement") or "",
                "entity": quantities_by_id.get(qid, {}).get("entity") or "",
            }
            for qid in lp.get("nodes", [])
        ]
        links = []
        for lid in lp.get("links", []):
            lo = all_links_by_id.get(lid)
            if lo:
                links.append(
                    {
                        "id": lid,
                        "from": lo["from"],
                        "to": lo["to"],
                        "from_name": lo["from_name"],
                        "to_name": lo["to_name"],
                        "statement": lo["statement"],
                        "type": lo["type"],
                        "sign": lo["sign"],
                        "mechanism": lo["mechanism"],
                        "lag": lo["lag"],
                        "conditions": lo["conditions"],
                    }
                )
        mod_names = [modules_by_id.get(m, {}).get("name") or m for m in lp.get("modules", [])]
        loops_clean.append(
            {
                "id": f"LOOP-{idx + 1:02d}",
                "kind": lp.get("kind") or "反馈",
                "scope": lp.get("scope") or "",
                "accounting_identity": bool(lp.get("accounting_identity")),
                "modules": lp.get("modules") or [],
                "module_names": mod_names,
                "nodes": nodes,
                "links": links,
                "weak_links": lp.get("weak_links", 0),
                "calibrated_links": lp.get("calibrated_links", 0),
                "title": " ⇄ ".join(mod_names[:3]) if len(mod_names) > 1 else (nodes[0]["name"] if nodes else f"回路 {idx+1}"),
            }
        )

    # Centrality hubs
    centrality_clean = []
    for c in topology.get("centrality", []):
        qid = c.get("node") or c.get("quantity") or ""
        qi = quantities_by_id.get(qid, {})
        centrality_clean.append(
            {
                "quantity": qid,
                "name": qi.get("name") or qid,
                "module": qi.get("module") or "",
                "module_name": modules_by_id.get(qi.get("module", ""), {}).get("name") or "",
                "statement": qi.get("statement") or "",
                "score": c.get("betweenness") or c.get("score") or 0,
            }
        )

    # Statements register summaries (monsoons, reconciliations, Minsky postures)
    postures_summary = []
    comp_by_entity = {c["entity_id"]: c for c in companies}
    for p in postures_raw:
        eid = p.get("entity") or ""
        comp = comp_by_entity.get(eid)
        fin = comp.get("financing") if comp else None
        postures_summary.append(
            {
                "id": p["id"],
                "entity": eid,
                "ticker": comp["id"] if comp else eid,
                "name": p.get("name") or eid,
                "ocf_basis": fin["ocf_basis"] if fin else "",
                "fcf_basis": fin["fcf_basis"] if fin else "",
                "ocf": fin["ocf"] if fin else None,
                "capex": fin["capex"] if fin else None,
                "observed": fin["observed"] if fin else "",
            }
        )

    reconciliations_summary = [
        {
            "id": r["id"],
            "name": r.get("name") or r["id"],
            "kind": r.get("kind") or "",
            "basis": r.get("basis") or "",
            "monsoon": r.get("monsoon") or "",
            "postures": r.get("postures") or [],
            "status": live_reconciliations.get(r["id"], {}).get("status", ""),
            "summary": live_reconciliations.get(r["id"], {}).get("summary", ""),
        }
        for r in reconciliations_raw
    ]

    # Build single-source Funding / Terms / Delivery 4-tier network
    # Derived directly from 4_reconciliation/mirror_entries.toml (derived_flows) + 3_cashflow/links.jsonl
    FUNDING_TIER_MAP: dict[str, int] = {
        # Tier 0: Macro & Financial Faucets (G-SIB Banks, Alt Credit Managers, Brokers, Consumer Cards)
        "Q.FFR": 0, "Q.IG_OAS": 0, "Q.HY_OAS": 0, "Q.SP500": 0, "Q.REAL10Y": 0, "Q.UST10Y": 0, "Q.BRENT": 0,
        "JPM": 0, "BAC": 0, "GS": 0, "MS": 0,
        "APO": 0, "BLK": 0, "ARES": 0, "BX": 0, "KKR": 0, "OWL": 0,
        "SCHW": 0, "IBKR": 0, "COF": 0, "AXP": 0, "V": 0, "MA": 0, "BRK-B": 0, "PGR": 0, "CB": 0,
        "XOM": 0, "CVX": 0, "FCX": 0, "COP": 0, "VLO": 0, "SCCO": 0,
        # Tier 1: Systemic Market Hubs & Credit/BDC Pools
        "Q.US.bank_credit": 1, "Q.ISSUANCE": 1, "Q.CSP.net_issuance": 1,
        "Q.CSP.offbs": 1, "Q.CSP.capex": 1, "Q.PRIVCREDIT": 1,
        "Q.GS.funds_plumbing": 1, "Q.GS.prime_financing": 1,
        "Q.COF.provision": 1, "Q.AXP.provision": 1,
        "ARCC": 1,
        # Tier 2: Capital Allocators, Cloud/Neocloud Buyers & Power/Grid/Industrial/Retail Buyers
        "AMZN": 2, "GOOGL": 2, "MSFT": 2, "META": 2, "ORCL": 2, "CRWV": 2,
        "CAT": 2, "RTX": 2, "LLY": 2, "UNH": 2, "CMI": 2,
        "NEE": 2, "SO": 2, "AEP": 2, "KMI": 2, "CEG": 2, "VST": 2, "AMD": 2, "SLB": 2,
        "ELV": 2, "CI": 2, "HUM": 2, "CVS": 2, "DAL": 2, "UAL": 2, "UNP": 2, "CSX": 2, "UPS": 2, "FDX": 2,
        "WMT": 2, "COST": 2, "HD": 2, "PG": 2, "MCD": 2, "DHI": 2, "LEN": 2, "DE": 2, "URI": 2, "HON": 2,
        # Tier 3: Supply-Chain Sellers, DC Landlords & Enterprise AI/SaaS Buyers
        "DLR": 3, "EQIX": 3, "IRM": 3,
        "NOW": 3, "CRM": 3, "SNOW": 3, "PLTR": 3, "ADBE": 3, "INTU": 3, "PANW": 3,
        "NVDA": 3, "AVGO": 3, "DELL": 3, "SMCI": 3, "HPE": 3, "ANET": 3, "AMAT": 3, "LRCX": 3, "KLAC": 3,
        "TXN": 3, "ADI": 3, "MU": 3, "TSMC": 3, "ASML": 3, "INTC": 3, "GEV": 3, "VRT": 3, "ETN": 3, "PWR": 3, "LIN": 3,
        "HCA": 3, "ISRG": 3, "TMO": 3, "ABBV": 3, "GE": 3, "LMT": 3, "BA": 3,
    }
    CHANNEL_CODE_MAP = {
        "融资": "financing",
        "担保/合资": "guarantee_jv",
        "预付垫资": "prepayment",
        "账期": "terms",
        "交付": "delivery",
    }
    funding_edge_list: list[dict[str, Any]] = []
    funding_node_ids: set[str] = set()
    seen_fedge_keys: set[tuple[str, str, str]] = set()

    def _add_fedge(src: str, dst: str, channel: str, rel_type: str, lid: str, label: str, mech: str, lag: str = "", sign: str = "+", source_mirror: str = "", mismatch_kind: str = "") -> None:
        if not src or not dst or src == dst:
            return
        if src not in FUNDING_TIER_MAP or dst not in FUNDING_TIER_MAP:
            return
        dedup_key = (src, dst, channel)
        if dedup_key in seen_fedge_keys and not source_mirror:
            return
        seen_fedge_keys.add(dedup_key)
        funding_node_ids.add(src)
        funding_node_ids.add(dst)
        funding_edge_list.append(
            {
                "id": lid,
                "source": src,
                "target": dst,
                "channel": channel,
                "type": rel_type,
                "label": label,
                "mechanism": mech,
                "lag": lag,
                "sign": sign,
                "source_mirror": source_mirror,
                "mismatch_kind": mismatch_kind,
            }
        )

    # 1) Single-source projection from mirror_entries.derived_flows
    for df in live_derived_flows:
        ch_code = CHANNEL_CODE_MAP.get(df.get("channel", ""), "financing")
        _add_fedge(
            df["from"],
            df["to"],
            ch_code,
            df.get("channel", "融资"),
            df["id"],
            df.get("mirror_title") or f"{df['from']} → {df['to']}",
            df.get("summary") or "",
            source_mirror=df.get("source_mirror") or "",
            mismatch_kind=df.get("mismatch_kind") or "",
        )

    # 2) Macro-to-entity & cross-entity cashflow faucet links from 3_cashflow/links.jsonl
    for l in active_cashflow_links:
        if l["type"] != "融资":
            continue
        a = l["from_entity"] or l["from"]
        b = l["to_entity"] or l["to"]
        if a == b:
            continue
        lid = l["id"]
        if "SUPPORT" in lid:
            ch = "guarantee_jv"
        elif any(k in lid for k in ("PREPAY", "SCADEP", "GEVADV")):
            ch = "prepayment"
        else:
            ch = "financing"
        _add_fedge(a, b, ch, l["type"], lid, f"{l['from_name']} → {l['to_name']}", l["mechanism"], l["lag"], l["sign"])

    funding_nodes: list[dict[str, Any]] = []
    for nid in sorted(funding_node_ids, key=lambda x: (FUNDING_TIER_MAP.get(x, 2), x)):
        is_hub = nid.startswith("Q.")
        ent = entities_by_id.get(nid)
        comp = comp_by_entity.get(nid)
        sens = sensors_by_entity.get(nid)
        qi = quantities_by_id.get(nid)
        fin = comp.get("financing") if comp else (sens.get("minsky") if sens else None)
        funding_nodes.append(
            {
                "id": nid,
                "ticker": comp["id"] if comp else (nid.replace("Q.", "") if is_hub else nid),
                "name": (comp["name"] if comp else (sens["name"] if sens else (ent["name"] if ent else (qi["name"] if qi else nid)))),
                "tier": FUNDING_TIER_MAP.get(nid, 2),
                "is_hub": is_hub,
                "has_forest": bool(comp),
                "has_sensor": bool(sens),
                "fcf_basis": (fin or {}).get("fcf_basis", ""),
                "ocf_basis": (fin or {}).get("ocf_basis", ""),
                "internal_cf_count": len(comp.get("funding_links", [])) if comp else 0,
                "mirror_count": len(comp.get("mirror_ids", [])) if comp else (len(sens.get("mirrors_supported", [])) if sens else 0),
            }
        )

    mirror_entries_clean = [
        {
            "id": me["id"],
            "title": me.get("title") or me["id"],
            "ecosystem": me.get("ecosystem") or "",
            "mismatch_kind": me.get("mismatch_kind") or "",
            "channel": me.get("channel") or "",
            "dimensions": me.get("dimensions") or [],
            "entities": me.get("entities") or [],
            "identity": me.get("identity") or "",
            "party_a": me.get("party_a") or {},
            "party_b": me.get("party_b") or {},
            "elimination_or_plug": me.get("elimination_or_plug") or "",
            "falsifiable_watch": me.get("falsifiable_watch") or "",
            "derived_flows": me.get("derived_flows") or [],
            "known_at": me.get("known_at") or "",
        }
        for me in mirror_entries_raw
    ]

    consolidations_clean = [
        {
            "id": cs["id"],
            "name": cs.get("name") or cs["id"],
            "scope": cs.get("scope") or "",
            "entities": cs.get("entities") or [],
            "mirror_ids": cs.get("mirror_ids") or [],
            "identity_ids": cs.get("identity_ids") or [],
            "reconciliation_ids": cs.get("reconciliation_ids") or [],
            "gross_items": cs.get("gross_items") or [],
            "eliminations": cs.get("eliminations") or [],
            "net_position": cs.get("net_position") or "",
            "watch_trigger": cs.get("watch_trigger") or "",
            "known_at": cs.get("known_at") or "",
        }
        for cs in consolidations_raw
    ]

    # Compute Cross-Filing Temporal Lead-Lag Signals ("跨财报时差领先读数")
    # Automatically identifies counterparties with fresher fiscal quarter-end dates (>= 14 days newer)
    # across verified mirrors, balance-sheet relations, and transmission links without violating single-forest isolation.
    def _parse_iso_day(s: str) -> date | None:
        m = re.match(r"^(\d{4}-\d{2}-\d{2})$", (s or "").strip())
        if not m:
            return None
        try:
            return date.fromisoformat(m.group(1))
        except ValueError:
            return None

    entity_fiscal_meta: dict[str, dict[str, Any]] = {}
    for c in companies:
        if c["kind"] != "forest":
            continue
        fd = _parse_iso_day(c.get("fiscal_as_of") or "")
        if fd:
            entity_fiscal_meta[c["entity_id"]] = {
                "entity": c["entity_id"],
                "ticker": c["id"],
                "name": c["name"],
                "tier": "forest",
                "fiscal_date": fd,
                "fiscal_as_of": fd.isoformat(),
                "filed_at": c.get("as_of") or "",
                "signal": c.get("present_short") or "",
            }
    for sn in sensors_list:
        fd = _parse_iso_day(sn.get("as_of") or "")
        if fd:
            kpi_bits = [
                f"{kp['name']} {kp['value']}{(' ' + kp['unit']) if kp.get('unit') else ''}"
                for kp in (sn.get("sector_kpis") or [])[:2]
                if kp.get("value") is not None
            ]
            sig = "；".join(kpi_bits) if kpi_bits else (sn.get("admission_short") or "")
            entity_fiscal_meta[sn["entity_id"]] = {
                "entity": sn["entity_id"],
                "ticker": sn["id"],
                "name": sn["name"],
                "tier": "sensor",
                "fiscal_date": fd,
                "fiscal_as_of": fd.isoformat(),
                "filed_at": sn.get("filed_at") or "",
                "signal": shorten_text(sig, 140),
            }

    # Build peer evidence pairs: (target_entity, lead_entity) -> best evidence dict
    lead_candidates: dict[tuple[str, str], dict[str, Any]] = {}

    def _register_lead_pair(e1: str, e2: str, priority: int, rel_kind: str, summary: str, mirror_id: str = "") -> None:
        if not e1 or not e2 or e1 == e2:
            return
        m1 = entity_fiscal_meta.get(e1)
        m2 = entity_fiscal_meta.get(e2)
        if not m1 or not m2:
            return
        diff = (m1["fiscal_date"] - m2["fiscal_date"]).days
        if abs(diff) < 14:
            return
        lead_m, targ_m = (m1, m2) if diff > 0 else (m2, m1)
        lead_days = abs(diff)
        key = (targ_m["entity"], lead_m["entity"])
        prev = lead_candidates.get(key)
        if prev and prev["priority"] > priority:
            return
        lead_candidates[key] = {
            "priority": priority,
            "target_entity": targ_m["entity"],
            "target_ticker": targ_m["ticker"],
            "target_fiscal_as_of": targ_m["fiscal_as_of"],
            "lead_entity": lead_m["entity"],
            "lead_ticker": lead_m["ticker"],
            "lead_name": lead_m["name"],
            "lead_tier": lead_m["tier"],
            "lead_fiscal_as_of": lead_m["fiscal_as_of"],
            "lead_filed_at": lead_m["filed_at"],
            "lead_days": lead_days,
            "relation_kind": rel_kind,
            "mirror_id": mirror_id,
            "lead_signal": lead_m["signal"],
            "summary": shorten_text(summary or lead_m["signal"], 170),
        }

    for me in mirror_entries_clean:
        me_ents = [x for x in (me.get("entities") or []) if x in entity_fiscal_meta]
        me_prio = 4 if me.get("mismatch_kind") == "时间差" else 3
        me_kind = f"镜像·{me.get('mismatch_kind') or me.get('channel') or '对手'}"
        me_sum = me.get("title") or me.get("elimination_or_plug") or ""
        for i in range(len(me_ents)):
            for j in range(i + 1, len(me_ents)):
                _register_lead_pair(me_ents[i], me_ents[j], me_prio, me_kind, me_sum, mirror_id=me["id"])

    for rel in balance_relations:
        _register_lead_pair(
            rel.get("from_entity") or "",
            rel.get("to_entity") or "",
            2,
            f"对手·{rel.get('type') or '关系'}",
            rel.get("mechanism") or "",
        )

    for lnk in active_income_links + active_cashflow_links:
        _register_lead_pair(
            lnk.get("from_entity") or "",
            lnk.get("to_entity") or "",
            1,
            f"传导·{lnk.get('type') or lnk.get('statement') or '链接'}",
            lnk.get("mechanism") or "",
        )

    leads_by_target: dict[str, list[dict[str, Any]]] = defaultdict(list)
    all_temporal_leads: list[dict[str, Any]] = []
    for item in lead_candidates.values():
        clean_item = {k: v for k, v in item.items() if k != "priority"}
        leads_by_target[item["target_entity"]].append(clean_item)
        all_temporal_leads.append((item["priority"], item["lead_days"], clean_item))

    for tid in leads_by_target:
        leads_by_target[tid].sort(key=lambda x: (0 if x.get("mirror_id") else 1, -x["lead_days"], x["lead_entity"]))
        leads_by_target[tid] = leads_by_target[tid][:6]

    for c in companies:
        c["temporal_leads"] = leads_by_target.get(c["entity_id"], [])
    for sn in sensors_list:
        sn["temporal_leads"] = leads_by_target.get(sn["entity_id"], [])

    all_temporal_leads.sort(key=lambda x: (-x[0], -x[1], x[2]["lead_entity"], x[2]["target_entity"]))
    temporal_leads_index = [x[2] for x in all_temporal_leads[:36]]

    latest_as_of = max((c["as_of"] for c in companies if c["as_of"]), default=meta_toml.get("updated_at", ""))
    graph_updated_at = str(meta_toml.get("updated_at") or latest_as_of)
    snapshot_date = max(latest_as_of, graph_updated_at)

    stats = {
        "companies": sum(1 for c in companies if c["kind"] == "forest"),
        "niches": sum(1 for c in companies if c["kind"] == "niche"),
        "sensors": len(sensors_list),
        "entities": len(entities_by_id),
        "modules": len(modules_by_id),
        "quantities": len(quantities_by_id),
        "income_links": len(active_income_links),
        "balance_relations": len(balance_relations),
        "cashflow_links": len(active_cashflow_links),
        "total_links": len(active_income_links) + len(balance_relations) + len(active_cashflow_links),
        "funding_edges": len(funding_edge_list),
        "mirror_entries": len(mirror_entries_clean),
        "consolidations": len(consolidations_clean),
        "temporal_lead_pairs": len(lead_candidates),
        "systems": len(live_systems_report.get("systems") or []),
        "couplings": len(live_systems_report.get("couplings") or []),
        "identities": len(live_identities),
        "module_edges": len(module_edges),
        "loops": len(loops_clean),
        "module_loops": len(topology.get("module_loops", [])),
        "chokepoints": len(chokepoint_index),
        "chokepoint_pairs": len(topology.get("chokepoints", [])),
        "monsoons": len(monsoons_raw),
        "boundaries": len(boundaries_raw),
        "postures": len(postures_raw),
        "reconciliations": len(reconciliations_raw),
        "events": len(events_clean),
    }

    meta_out = {
        "graph_version": meta_toml.get("version"),
        "schema_version": meta_toml.get("schema_version"),
        "graph_updated_at": graph_updated_at,
        "latest_company_as_of": latest_as_of,
        "snapshot_date": snapshot_date,
        "exported_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "identity": meta_toml.get("identity") or "",
        "stats": stats,
    }

    full_payload = {
        "meta": meta_out,
        "sector_groups": SECTOR_GROUPS,
        "modules": sorted(modules_by_id.values(), key=lambda x: x["order"]),
        "module_edges": module_edges,
        "entities": sorted(entities_by_id.values(), key=lambda x: (0 if x["has_forest"] else (1 if x.get("has_sensor") else 2), x["id"])),
        "hub_nodes": hub_nodes,
        "entity_edges": entity_edges,
        "funding_network": {
            "nodes": funding_nodes,
            "edges": funding_edge_list,
        },
        "mirror_entries": mirror_entries_clean,
        "consolidations": consolidations_clean,
        "temporal_leads": temporal_leads_index,
        "systems_report": live_systems_report,
        "companies": companies,
        "sensors": sensors_list,
        "loops": loops_clean,
        "chokepoints": chokepoint_index,
        "centrality": centrality_clean,
        "statements": {
            "monsoons": [
                {
                    "id": m["id"],
                    "name": m.get("name") or m["id"],
                    "module": m.get("module") or "",
                    "poles": m.get("poles") or [],
                    "members": [mem.get("quantity") for mem in (m.get("members") or [])],
                }
                for m in monsoons_raw
            ],
            "postures": postures_summary,
            "reconciliations": reconciliations_summary,
            "identities": live_identities,
        },
    }

    # Lightweight SSR summary for Hugo templates (homepage + /forest/ header)
    ssr_summary = {
        "meta": meta_out,
        "sector_groups": SECTOR_GROUPS,
        "modules": [
            {
                "id": m["id"],
                "name": m["name"],
                "statement": m["statement"],
                "tier": m["tier"],
                "companies": m["companies"],
                "quantity_count": m["quantity_count"],
            }
            for m in full_payload["modules"]
        ],
        "module_edges": [
            {
                "from": e["from"],
                "to": e["to"],
                "count": e["count"],
                "primary_statement": e["primary_statement"],
            }
            for e in module_edges
        ],
        "companies": [
            {
                "id": c["id"],
                "entity_id": c["entity_id"],
                "kind": c["kind"],
                "name": c["name"],
                "as_of": c["as_of"],
                "primary_module": c["primary_module"],
                "primary_module_name": c["primary_module_name"],
                "sector_group": c["sector_group"],
                "sector_label": c["sector_label"],
                "ocf_basis": (c["financing"] or {}).get("ocf_basis", ""),
                "fcf_basis": (c["financing"] or {}).get("fcf_basis", ""),
                "present_short": c["present_short"],
                "paths": [{"id": p["id"], "name": p["name"], "weight": p["weight"]} for p in c["paths"]],
                "residual": c["residual"],
                "chokepoint_count": len(c["chokepoints"]),
                "exposure_count": len(c["exposures"]),
            }
            for c in companies
        ],
        "sensors": [
            {
                "id": sn["id"],
                "name": sn["name"],
                "as_of": sn["as_of"],
                "primary_module_name": sn["primary_module_name"],
                "sector_group": sn["sector_group"],
                "ocf_basis": sn["minsky"]["ocf_basis"],
                "fcf_basis": sn["minsky"]["fcf_basis"],
                "escalation_triggered": sn["escalation_check"]["triggered"],
                "kpi_count": len(sn["sector_kpis"]),
                "mirror_count": len(sn["mirrors_supported"]),
                "admission_short": sn["admission_short"],
            }
            for sn in sensors_list
        ],
        "top_loops": [
            {
                "id": lp["id"],
                "kind": lp["kind"],
                "title": lp["title"],
                "scope": lp["scope"],
                "modules": lp["modules"],
                "node_count": len(lp["nodes"]),
                "link_count": len(lp["links"]),
            }
            for lp in loops_clean[:8]
        ],
        "top_chokepoints": chokepoint_index[:10],
        "top_mirrors": [
            {
                "id": me["id"],
                "title": me["title"],
                "mismatch_kind": me["mismatch_kind"],
                "channel": me["channel"],
                "entities": me["entities"],
                "elimination_or_plug": shorten_text(me["elimination_or_plug"], 120),
            }
            for me in mirror_entries_clean[:6]
        ],
        "top_systems": [
            {
                "id": sy["id"],
                "name": sy["name"],
                "regime_summary": sy.get("regime_summary") or "",
                "boundary_counts": sy.get("boundary_counts") or {},
                "entities": sy.get("entities") or [],
            }
            for sy in (live_systems_report.get("systems") or [])
        ],
        "top_couplings": [
            {
                "id": sc["id"],
                "from": sc["from"],
                "to": sc["to"],
                "kind": sc["kind"],
                "status": sc["status"],
                "mechanism": shorten_text(sc.get("mechanism") or "", 110),
            }
            for sc in (live_systems_report.get("couplings") or [])[:6]
        ],
    }

    return full_payload, ssr_summary


def main() -> None:
    parser = argparse.ArgumentParser(description="Export Investing-forest snapshot for Hugo site.")
    parser.add_argument("--source", type=pathlib.Path, default=DEFAULT_SOURCE, help="Path to investing-forest repo")
    parser.add_argument(
        "--out-static",
        type=pathlib.Path,
        default=REPO_ROOT / "static" / "forest" / "forest-data.json",
        help="Output path for full interactive JSON",
    )
    parser.add_argument(
        "--out-data",
        type=pathlib.Path,
        default=REPO_ROOT / "data" / "investing_forest.json",
        help="Output path for lightweight Hugo data JSON",
    )
    args = parser.parse_args()

    full_payload, ssr_summary = export_data(args.source)
    args.out_static.parent.mkdir(parents=True, exist_ok=True)
    args.out_data.parent.mkdir(parents=True, exist_ok=True)

    args.out_static.write_text(json.dumps(full_payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    args.out_data.write_text(json.dumps(ssr_summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    s = full_payload["meta"]["stats"]
    print(
        f"Exported Investing-forest ({full_payload['meta']['snapshot_date']}): "
        f"{s['companies']} companies + {s['niches']} niche, {s['modules']} modules, "
        f"{s['entities']} entities, {s['total_links']} statement links, "
        f"{s['funding_edges']} derived funding/terms/delivery edges, {s['mirror_entries']} mirror entries, "
        f"{s['consolidations']} consolidations, {s['systems']} systems ({s['couplings']} couplings), "
        f"{s['loops']} loops, {s['chokepoints']} chokepoints"
    )
    print(f"  static: {args.out_static} ({args.out_static.stat().st_size / 1024:.1f} KB)")
    print(f"  data:   {args.out_data} ({args.out_data.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
