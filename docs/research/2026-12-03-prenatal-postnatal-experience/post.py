# What the peer pages about postnatal yoga say on three things: a class that has not started yet (waiting list,
# coming soon), from how many weeks after the birth, and the baby (comes along, until what age).
# Usage: python3 -I post.py <peers.json> <out.jsonl>
import json, re, sys, html, subprocess
from concurrent.futures import ThreadPoolExecutor
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
SOON = re.compile(r"liste d.attente|waitlist|waiting list|wait list|lista de espera|coming soon|prochainement|pr[oó]ximamente|bient[oô]t disponible|ouvre bient[oô]t|reprise (?:en|des cours)|register your interest|be the first to know|pr[ée]-?inscri\w+|pre-?register|nouvelle session|next (?:course|term|series) starts|prochaine session|pr[oó]ximo (?:curso|ciclo)", re.I)
WEEKS = re.compile(r"(?:(?:d[èe]s|from|after|apr[èe]s|a partir de|desde|tras|at least|au moins|minimum)[^.]{0,40}?(\d{1,2})\s*(?:[-–à]\s*\d{1,2}\s*)?(semaines|weeks|semanas|mois|months|meses))|(?:(\d{1,2})\s*(?:[-–]\s*\d{1,2}\s*)?(semaines|weeks|semanas)\s*(?:apr[èe]s|after|post|tras|despu[ée]s))", re.I)
BABY = re.compile(r"quatre pattes|4 pattes|crawl\w*|gate\w+|pre-?crawl\w*|non[- ]mobile|jusqu.[àa][^.]{0,30}(?:mois|marche)|until[^.]{0,40}(?:months|mobile|walking)|hasta[^.]{0,30}(?:meses|gate)|avec (?:votre|ton|son) b[ée]b[ée]|with (?:your|their) bab\w+|con (?:tu|su) beb[ée]|maman[- ]b[ée]b[ée]|mum (?:&|and) baby|mom (?:&|and) baby|mam[áa] y beb[ée]", re.I)
def read(r):
    try:
        page = subprocess.run(["curl", "-sL", "--max-time", "25", "--compressed", "-A", UA, r["url"]], capture_output=True, timeout=40).stdout.decode("utf-8", "replace")
    except Exception:
        page = ""
    page = re.sub(r"<(script|style|noscript|svg)\b.*?</\1>", " ", page, flags=re.S | re.I)
    t = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", page)))
    cut = lambda rx, n: [t[max(0, m.start() - 60):m.end() + 70].strip() for m in rx.finditer(t)][:n]
    return {"name": r["name"], "url": r["url"], "page": r.get("page"), "kind": r.get("kind"), "country": r.get("country"), "words": len(t.split()), "soon": cut(SOON, 2), "weeks": cut(WEEKS, 3), "baby": cut(BABY, 3)}
rows = [r for r in json.load(open(sys.argv[1])) if r.get("page") != "prenatal"]
with ThreadPoolExecutor(8) as pool, open(sys.argv[2], "w") as f:
    for row in pool.map(read, rows): f.write(json.dumps(row, ensure_ascii=False) + "\n")
