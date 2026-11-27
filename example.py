import json
import os
import sys

import requests

HOST = "uk-company-kyb-api.p.rapidapi.com"
KEY = os.environ.get("RAPIDAPI_KEY")
if not KEY:
    sys.exit("Set RAPIDAPI_KEY first (see README).")

HEADERS = {"x-rapidapi-host": HOST, "x-rapidapi-key": KEY}
BASE = f"https://{HOST}"


def get(path, **params):
    r = requests.get(BASE + path, headers=HEADERS, params=params, timeout=30)
    r.raise_for_status()
    return r.json()


def post(path, body):
    r = requests.post(BASE + path, headers=HEADERS, json=body, timeout=30)
    r.raise_for_status()
    return r.json()


if __name__ == "__main__":
    print("--- search ---")
    res = get("/search", q="tesco", limit=3)
    print(json.dumps(res, indent=2)[:1000])

    print("--- KYB ---")
    kyb = get("/company/00445790/kyb")
    if kyb.get("status") != "OK":
        sys.exit(f"Not available: {kyb.get('status')}")
    c = kyb["company"]
    print(c["companyName"], c["statusLabel"], "active officers:", kyb["officers"]["active"])
