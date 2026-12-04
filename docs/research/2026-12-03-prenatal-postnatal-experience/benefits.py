# What the peer pages about prenatal and postnatal yoga say the practice does for the body and the mother:
# which themes each page names, and one sentence of each as it is worded.
# Usage: python3 -I benefits.py <peers.json> <out.jsonl>
import json, re, sys, html, subprocess
from concurrent.futures import ThreadPoolExecutor
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
THEMES = {
    "pelvic floor": r"p[ée]rin[ée]e|plancher pelvien|pelvic floor|suelo p[eé]lvico",
    "core, belly, diastasis": r"sangle abdominale|abdos|abdominaux|\bcore\b|diastas|abdominal",
    "back, posture": r"\bdos\b|back pain|lower back|backache|espalda|posture|postura|lombaire",
    "strength, tone": r"renforc|strength|tonus|tonif|fuerza|fortalec",
    "breath": r"respiration|souffle|breath|respiraci",
    "stress, calm, rest": r"stress|anxi|relax|d[ée]tente|\bcalm|apais|estr[eé]s|relaj",
    "sleep, tiredness, energy": r"sommeil|\bsleep|fatigue|[ée]nergie|energy|sue[ñn]o|cansancio|energ[ií]a",
    "bond with the baby": r"lien avec|bond with|bonding|v[ií]nculo|connect with (?:your )?baby|connexion avec",
    "other mothers, community": r"autres (?:futures )?mamans|other mums|other moms|other mothers|other mamas|communaut[ée]|community|otras mam|comunidad|rencontrer",
    "preparing for the birth": r"pr[ée]par\w+ (?:[àa] |pour )?(?:l.)?accouchement|prepar\w+ for (?:the )?(?:birth|labou?r)|preparaci[oó]n al parto|prepar\w+ (?:para )?el parto",
    "time for yourself": r"temps pour (?:toi|vous|soi)|moment pour (?:toi|vous|soi)|time for you|me[- ]time|tiempo para ti|moment rien que pour",
    "mobility, suppleness": r"mobilit[ée]|souplesse|mobility|flexib|movilidad",
    "aches of pregnancy": r"maux de (?:la )?grossesse|douleurs|aches|discomfort|molestias|sciatique|sciatica",
}
RX = {k: re.compile(v, re.I) for k, v in THEMES.items()}
def read(r):
    try:
        page = subprocess.run(["curl", "-sL", "--max-time", "25", "--compressed", "-A", UA, r["url"]], capture_output=True, timeout=40).stdout.decode("utf-8", "replace")
    except Exception:
        page = ""
    page = re.sub(r"<(script|style|noscript|svg)\b.*?</\1>", " ", page, flags=re.S | re.I)
    t = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", page)))
    found = {}
    for k, rx in RX.items():
        m = rx.search(t)
        if m: found[k] = t[max(0, m.start() - 110):m.end() + 130].strip()
    return {"name": r["name"], "url": r["url"], "page": r.get("page"), "country": r.get("country"), "words": len(t.split()), "themes": found}
rows = json.load(open(sys.argv[1]))
with ThreadPoolExecutor(8) as pool, open(sys.argv[2], "w") as f:
    for row in pool.map(read, rows): f.write(json.dumps(row, ensure_ascii=False) + "\n")
