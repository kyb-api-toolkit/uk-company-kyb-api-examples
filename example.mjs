const HOST = "uk-company-kyb-api.p.rapidapi.com";
const KEY = process.env.RAPIDAPI_KEY;
if (!KEY) {
  console.error("Set RAPIDAPI_KEY first (see README).");
  process.exit(1);
}

const headers = { "x-rapidapi-host": HOST, "x-rapidapi-key": KEY, "content-type": "application/json" };
const BASE = `https://${HOST}`;

async function get(path, params = {}) {
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(params)}`, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function post(path, body) {
  const res = await fetch(BASE + path, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const search = await get("/search", { q: "tesco", limit: "3" });
console.log(JSON.stringify(search, null, 2).slice(0, 1000));

const kyb = await get("/company/00445790/kyb");
if (kyb.status !== "OK") throw new Error(`Not available: ${kyb.status}`);
console.log(kyb.company.companyName, kyb.company.statusLabel, "active officers:", kyb.officers.active);
