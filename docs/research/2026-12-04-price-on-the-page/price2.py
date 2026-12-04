# Second round: one row per site, price against WhatsApp, and what the pages with no price say near a price word
import json, re, sys, html, subprocess, collections
from urllib.parse import urlparse
rows = [json.loads(l) for l in open(sys.argv[1])]
FALSE = {"Villa Famille Toulouse"}  # quotes the going rate in France in an article, not its own price
def cls(r):
    if r["words"] < 120: return "unread"
    if r["here"] and r["name"] not in FALSE: return "page"
    if any(l["amounts"] for l in r["linked"]): return "click"
    return "none"
RANK = {"page": 0, "click": 1, "none": 2, "unread": 3}
sites = {}
for r in rows:
    h = urlparse(r["url"]).netloc.replace("www.", "")
    s = sites.setdefault(h, dict(r, c=cls(r)))
    if RANK[cls(r)] < RANK[s["c"]]: s["c"] = cls(r)
    s["whatsapp"] = s["whatsapp"] or r["whatsapp"]; s["tool"] = sorted(set(s["tool"]) | set(r["tool"]))
S = list(sites.values()); read = [s for s in S if s["c"] != "unread"]
print("sites", len(S), "read", len(read), dict(collections.Counter(s["c"] for s in S)))
for k in ["teacher", "studio", "doula-midwife", "brand"]: print(k, dict(collections.Counter(s["c"] for s in read if s["kind"] == k)))
print("CH", dict(collections.Counter(s["c"] for s in read if s["country"] == "CH")))
print("whatsapp", dict(collections.Counter(s["c"] for s in read if s["whatsapp"])), "| no whatsapp", dict(collections.Counter(s["c"] for s in read if not s["whatsapp"])))
print("none + booking tool:", [(s["name"], s["tool"]) for s in read if s["c"] == "none" and s["tool"]])
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
W = re.compile(r"tarif|prix|price|pricing|precio|tarifa|\bcost|\bfee|gratuit|free |gratis|rembours|inscri|réserv|reserv|book", re.I)
for s in read:
    if s["c"] != "none": continue
    page = subprocess.run(["curl", "-sL", "--max-time", "25", "--compressed", "-A", UA, s["url"]], capture_output=True, timeout=40).stdout.decode("utf-8", "replace")
    page = re.sub(r"<(script|style|noscript|svg)\b.*?</\1>", " ", page, flags=re.S | re.I)
    t = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", page)))
    print("\n##", s["kind"], s["country"], s["name"], "| wa" if s["whatsapp"] else "", s["tool"])
    seen = 0
    for m in W.finditer(t):
        if seen >= 4: break
        print("   ", t[max(0, m.start() - 60):m.end() + 90]); seen += 1
