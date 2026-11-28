# UK Company KYB API: code examples

> **Two ways to get the data**
> - **Use it in code or automations:** run the Apify Actors from [kyb-api-toolkit on Apify](https://apify.com/kyb-api-toolkit). You pay per result.
> - **Just want the file:** the UK new-company list is a ready CSV/Excel download, $19: [buy it](https://excel1min.gumroad.com/l/uk-companies-list). A free 50-company sample is [here](https://excel1min.gumroad.com/l/uk-companies-sample) (Gumroad asks for an email).
>
> Pick the Actor if you need fresh or repeated runs. Pick the file if you want it once, right now.

UK company KYB in one call from the official Companies House register: Active/Dissolved status, profile, officers and persons with significant control (PSC).

**Subscribe on RapidAPI (free plan: 100 requests/month): https://rapidapi.com/ahmedsaidmorsy206/api/uk-company-kyb-api**

## Quick start

1. Open the link above and subscribe to the BASIC (free) plan.
2. Copy your key from the RapidAPI Endpoints tab and export it:

```bash
export RAPIDAPI_KEY="your-key-here"
```

3. Run an example:

```bash
# Python
pip install -r requirements.txt
python example.py

# JavaScript (Node 18+)
node example.mjs
```

Every request sends two headers: `x-rapidapi-host: uk-company-kyb-api.p.rapidapi.com` and `x-rapidapi-key: <your key>`.

## Endpoints

Base URL: `https://uk-company-kyb-api.p.rapidapi.com`

| Endpoint | Purpose |
|---|---|
| `GET /company/{company_number}/kyb` | One call: status, profile, current and former officers, PSC. |
| `GET /company/{company_number}` | Company profile and status only. |
| `GET /search?q=...&limit=...&start=...` | Search by company name or number. |

Responses are cached for 24 hours. On a Companies House rate limit or outage the API returns HTTP 200 with a `status` such as `RATE_LIMITED` or `UPSTREAM_UNAVAILABLE`, never a 500. Always check `status` and `found`.

## Postman

Import [`uk.postman_collection.json`](uk.postman_collection.json) into Postman, set the `RAPIDAPI_KEY` collection variable, and send the requests.

## Plans

| Plan | Price | Requests / month |
|---|---|---|
| BASIC | Free | 100 |
| PRO | $9.99 | 2,500 |
| ULTRA | $29 | 15,000 |
| MEGA | $79 | 75,000 |

All plans have a hard limit. Current plans and prices are on the [RapidAPI listing](https://rapidapi.com/ahmedsaidmorsy206/api/uk-company-kyb-api).

## Notes

Data comes from the UK Companies House public register. Check `status` and `found` in every response.

## KYB & Compliance bundle

These three APIs work well together:

- [Sanctions Screening API](https://rapidapi.com/ahmedsaidmorsy206/api/sanctions-screening-api4)
- [EU VAT & LEI Validator](https://rapidapi.com/ahmedsaidmorsy206/api/eu-vat-and-lei-validator)

## License

MIT
