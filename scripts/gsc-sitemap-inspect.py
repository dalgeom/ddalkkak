# -*- coding: utf-8 -*-
"""sitemap 쪽 전체 구글 색인 상태 — 「색인 n / 전체 N」을 센다(2026-12-07, 주간 회고 · 매일 ② ㉠용).

읽기 전용이다. 색인 요청은 하지 않는다(요청은 E:/tmp/gsc-req.mjs, 하루 3쪽).
쪽별 오류는 건너뛰고 「실패 k」로 따로 센다 — 색인 수 · 전체 수에 섞지 않는다.
할당량 오류(429 · quota)가 나면 그 자리에서 멈춘다.

    python scripts/gsc-sitemap-inspect.py          # 요약 + 안 된 쪽 목록
"""
import io, os, re, sys, urllib.request
from collections import defaultdict
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
from google.oauth2 import service_account
from googleapiclient.discovery import build

SITE = "sc-domain:ddalkkak.app"
# 기본 urllib UA는 Cloudflare가 403으로 막는다
req = urllib.request.Request("https://ddalkkak.app/sitemap.xml", headers={"User-Agent": "Mozilla/5.0 ddalkkak-gsc-check"})
sm = urllib.request.urlopen(req).read().decode("utf-8")
urls = list(dict.fromkeys(re.findall(r"<loc>([^<]+)</loc>", sm)))
if not urls:
    sys.exit("사이트맵에서 쪽을 못 읽음")

cred = service_account.Credentials.from_service_account_file(
    os.environ["GOOGLE_APPLICATION_CREDENTIALS"],
    scopes=["https://www.googleapis.com/auth/webmasters.readonly"])
api = build("searchconsole", "v1", credentials=cred).urlInspection().index()

ok, miss, fail = 0, defaultdict(list), []
for i, url in enumerate(urls, 1):
    path = re.sub(r"^https?://[^/]+", "", url) or "/"
    try:
        s = api.inspect(body={"inspectionUrl": url, "siteUrl": SITE}).execute()["inspectionResult"]["indexStatusResult"]
    except Exception as e:
        msg = str(e)
        if "429" in msg or "quota" in msg.lower():
            print(f"할당량 오류로 멈춤 — {i - 1}/{len(urls)}쪽까지 검사: {msg[:160]}")
            break
        fail.append((path, msg[:120]))
        continue
    if s.get("verdict") == "PASS":
        ok += 1
    else:
        miss[s.get("coverageState") or "(상태 없음)"].append(path)

checked = ok + sum(len(v) for v in miss.values())
print(f"색인 {ok} / 검사 {checked} · sitemap {len(urls)}쪽 · 실패 {len(fail)}")
for state, paths in sorted(miss.items(), key=lambda kv: -len(kv[1])):
    print(f"\n[{state}] {len(paths)}쪽")
    for p in paths:
        print(f"  {p}")
for p, m in fail:
    print(f"실패 {p} — {m}")
