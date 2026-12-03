# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 10 · 얼굴 기본편 — 공유 미리보기(og) 그림을 만든다. 표지 그림(assets/img/cover_*.webp)이 들어오면 그것을 잘라 쓰고, 없으면 글자+캐릭터로 만든다."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
ITEMS = [("og_index", "cover_index", "구조 먼저 그리기 연구실 10 · 얼굴 기본편", "눈과 손, 숫자와 좌표", ["teacher", "jupanbot", "fruitfly", "haru", "sia"]),
 ("og_01", "cover_01", "1부 감정 지도", "까닭·기본 감정·감정의 바퀴·눈썹", ["haru", "teacher", "jupanbot"]),
 ("og_02", "cover_02", "2부 뼈와 근육", "뼈·근육 방향의 합·근육 묶음·고정점", ["doctor", "teacher", "jupanbot"]),
 ("og_03", "cover_03", "3부 아타리와 각도", "정면 비율·구와 sin·귀 높이·뒷모습", ["sia", "teacher", "jupanbot"]),
 ("og_04", "cover_04", "4부 윤곽과 나이", "윤곽 축·세 번째 축·처짐·나이 보간", ["yeongmi", "doctor", "master"]),
 ("og_05", "cover_05", "5부 디폴메와 성격", "선 줄이기·과장·순서·엇갈림", ["moa", "teacher", "jupanbot"]),
 ("og_06", "cover_06", "6부 실패 사례 실험실", "얼굴 그림 실패 8종", ["fruitfly", "teacher", "jupanbot"]),
 ("og_07", "cover_07", "7부 실전 연습장", "감정·근육·아타리·나이", ["haru", "doctor", "master"])]
os.makedirs(os.path.join(ROOT, "assets", "og"), exist_ok=True)
for key, cover, t1, t2, cast in ITEMS:
    cp = os.path.join(ROOT, "assets", "img", cover + ".webp")
    if os.path.exists(cp):
        im = Image.open(cp).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630))
    else:
        im = Image.new("RGB", (1200, 630), "#ffffff"); d = ImageDraw.Draw(im)
        for x in range(0, 1200, 40):
            for y in range(0, 630, 40):
                if (x // 40 + y // 40) % 2 == 0: d.rectangle([x, y, x + 39, y + 39], fill="#f3f6fa")
        d.rectangle([0, 0, 1200, 8], fill="#0f8f84")
        d.text((60, 70), t1, font=ImageFont.truetype(F, 58), fill="#16212b")
        d.text((60, 160), t2, font=ImageFont.truetype(F, 36), fill="#0f8f84")
        d.text((60, 560), "안상선 · ahnboat lab", font=ImageFont.truetype(F, 24), fill="#5b6874")
        for i, c in enumerate(cast):
            f = Image.open(os.path.join(ROOT, "assets", "chars", f"{c}_e01.webp")).convert("RGBA").resize((220, 220), Image.NEAREST)
            im.paste(f, (1200 - 60 - 230 * (len(cast) - i), 330), f)
    im.save(os.path.join(ROOT, "assets", "og", key + ".jpg"), quality=82)
print("og done")
