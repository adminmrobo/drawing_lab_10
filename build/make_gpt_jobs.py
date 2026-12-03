# -*- coding: utf-8 -*-
"""GPT 이미지 API 작업 꾸러미 만들기 — jobs.jsonl + tools/gpt_images.py + 참고 그림. python3 build/make_gpt_jobs.py
프롬프트 원본은 make_requests.py의 PROMPTS (Genspark 요청문과 같은 문장)."""
import os, sys, json, zipfile
sys.path.insert(0, os.path.dirname(__file__))
from make_requests import PROMPTS, WHO_OF, REFS, ROOT
OUTD = os.path.join(ROOT, "docs", "gpt_jobs")
SHEET = {"teacher": "out:ref_teacher_sheet", "master": "out:ref_master_sheet", "yeongmi": "out:ref_yeongmi_base"}
def refs_for(key):
    fn, page, part, alt, pr, st = PROMPTS[key]
    chars = WHO_OF[key]
    r = []
    if key[0] == "m" and key.endswith("b"):
        r.append("out:" + key[:-1] + "a")           # B는 A 결과를 바탕으로 한 가지만 바꾼다
    for c in chars:
        if key.startswith("ref_"):
            r += ["refs/" + x for x in REFS.get(c, [])]
            continue
        if c in SHEET:
            r.append(SHEET[c])
        lst = REFS.get(c, [])
        r += ["refs/" + x for x in (lst[:1] if len(chars) > 2 else lst)]
    if st == "pixel":
        r.append("refs/pixel_style_ref_prev_cover.png")
    out = []
    for x in r:
        if x not in out:
            out.append(x)
    return out[:10]
jobs = []
for key, (fn, page, part, alt, pr, st) in PROMPTS.items():
    size = "1536x1024" if pr.startswith(("Illustration, wide", "Website top cover")) else "1024x1536"
    jobs.append(dict(key=key, page=page, part=part, alt=alt, size=size, refs=refs_for(key), prompt=pr))
os.makedirs(OUTD, exist_ok=True)
with open(os.path.join(OUTD, "jobs.jsonl"), "w", encoding="utf-8") as f:
    for j in jobs:
        f.write(json.dumps(j, ensure_ascii=False) + "\n")
readme = f"""구조 먼저 그리기 연구실 10 · 얼굴 기본편 — GPT 이미지 API 작업 꾸러미 ({len(jobs)}장)

1) 이 폴더에서:  pip install openai pillow
2) API 키는 환경 변수로만:  export OPENAI_API_KEY=...   (PowerShell: $env:OPENAI_API_KEY="...")
3) 목록 확인(비용 0):        python gpt_images.py --dry-run
4) 2장만 시험:               python gpt_images.py --limit 2
5) 전체:                     python gpt_images.py
   - 설정 시트(ref_*)와 각 A 그림이 먼저 만들어지고, 뒤 그림은 그 결과를 참고 그림으로 씁니다.
   - 중간에 멈춰도 다시 실행하면 이미 만든 그림은 건너뜁니다.
   - 화질: --quality low / medium(기본) / high,  모델: --model gpt-image-2.5-sunburst(기본, 참고 그림 편집에 강함). 없으면 gpt-image-2.5-flare → gpt-image-2 순서로 자동으로 바꿉니다
6) 끝나면 out 폴더와 log.csv를 zip으로 묶어 보내 주세요. 웹용 WebP 변환·16:9 자르기·페이지 반영은 이쪽에서 합니다.

크기: 가로 1536×1024, 세로 1024×1536 (표지·가로 그림은 받은 뒤 16:9로 잘라 씁니다).
"""
open(os.path.join(OUTD, "README.txt"), "w", encoding="utf-8").write(readme)
zp = os.path.join(ROOT, "docs", f"구조먼저그리기연구실_10_얼굴기본편_GPT작업_{len(jobs)}장.zip")
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(OUTD, "jobs.jsonl"), "gpt_jobs/jobs.jsonl")
    z.write(os.path.join(OUTD, "README.txt"), "gpt_jobs/README.txt")
    z.write(os.path.join(ROOT, "tools", "gpt_images.py"), "gpt_jobs/gpt_images.py")
    used = sorted({r[5:] for j in jobs for r in j["refs"] if r.startswith("refs/")})
    for r in used:
        z.write(os.path.join(ROOT, "assets", "refs", r), "gpt_jobs/refs/" + r)
print("jobs", len(jobs), "refs", len(used), "→", os.path.basename(zp))
