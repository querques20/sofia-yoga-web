# Does each peer page show a price? Reads the HTML the server sends for the class page and for up to two pages
# it links to under a price word. Usage: python3 -I price.py <peers.json> <out.jsonl>
import json, re, sys, html, subprocess
from urllib.parse import urljoin, urlparse
from concurrent.futures import ThreadPoolExecutor
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
AMOUNT = re.compile(r"(?:(?:CHF|Fr\.|SFr\.?|€|EUR|£|\$|USD)\s?\d{1,4}(?:[.,]\d{1,2})?|\d{1,4}(?:[.,]\d{1,2})?\s?(?:CHF|€|euros?\b|EUR\b|£|francs?\b|frs?\b)|\b\d{2,3}\.[-–—])", re.I)
PRICEWORD = re.compile(r"tarif|prix|price|pricing|precio|tarifa|\brates\b|\bfees\b|abonnement|\bpass(?:es)?\b|membership|preise|kosten", re.I)
ASK = re.compile(r"(contact\w*|écri\w+|ecri\w+|escr[ií]b\w+|get in touch|enquir\w+|message me|sur demande|on request|consult\w+)[^.]{0,80}(tarif|prix|price|precio|tarifa|rates|fees)|(tarif|prix|price|precio|tarifa|rates|fees)[^.]{0,80}(sur demande|on request|contact\w*|a consultar)", re.I)
TOOL = re.compile(r"momoyoga|mindbody|fitogram|eversports|bsport|acuityscheduling|calendly|bookwhen|glofox|momence|punchpass|arketa|wix-bookings|bookings\.wix|teamup|gymcatch|ribbon\.|sportsnow|yogatrail|resamania|deciplus|bookyway|simplybook|setmore|squarespace-scheduling|fitssey|walla", re.I)
def get(url):
    try:
        return subprocess.run(["curl", "-sL", "--max-time", "25", "--compressed", "-A", UA, url], capture_output=True, timeout=40).stdout.decode("utf-8", "replace")
    except Exception:
        return ""
def text(page):
    page = re.sub(r"<(script|style|noscript|svg)\b.*?</\1>", " ", page, flags=re.S | re.I)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", page)))
def amounts(t):
    return [t[max(0, m.start() - 70):m.end() + 40].strip() for m in AMOUNT.finditer(t)][:6]
def read(r):
    page = get(r["url"]); t = text(page)
    row = {"name": r["name"], "url": r["url"], "kind": r.get("kind"), "country": r.get("country"), "page": r.get("page"), "bytes": len(page),
           "words": len(t.split()), "here": amounts(t), "whatsapp": bool(re.search(r"wa\.me/|whatsapp", page, re.I)),
           "tool": sorted(set(m.group(0).lower() for m in TOOL.finditer(page)))[:4], "ask": [m.group(0)[:160] for m in ASK.finditer(t)][:2], "linked": []}
    host = urlparse(r["url"]).netloc; seen = set()
    for m in re.finditer(r"<a\b[^>]*href=[\"']([^\"'#]+)[\"'][^>]*>(.*?)</a>", page, re.S | re.I):
        href, label = m.group(1), re.sub(r"<[^>]+>", " ", m.group(2))
        full = urljoin(r["url"], href)
        if urlparse(full).netloc != host or full in seen or full.rstrip("/") == r["url"].rstrip("/"): continue
        if not (PRICEWORD.search(href) or PRICEWORD.search(label)): continue
        seen.add(full)
        if len(seen) > 2: break
        sub = text(get(full))
        row["linked"].append({"url": full, "label": re.sub(r"\s+", " ", html.unescape(label)).strip()[:50], "amounts": amounts(sub)})
    return row
rows = json.load(open(sys.argv[1]))
with ThreadPoolExecutor(8) as pool, open(sys.argv[2], "w") as f:
    for row in pool.map(read, rows): f.write(json.dumps(row, ensure_ascii=False) + "\n")
