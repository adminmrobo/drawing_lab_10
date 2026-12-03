# -*- coding: utf-8 -*-
"""새로 등장하는 인물(작화 선생님·사부님)의 임시 픽셀 얼굴과 유영미 얼굴(기존 그림)을 assets/chars에 만든다.
설정 시트 그림이 들어오면 그 그림으로 바꾼다."""
import os
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "chars")
SRC = os.path.join(ROOT, "assets", "refs", "yeongmi_pixel_src.png")

def save(im, name):
    im.resize((96, 96), Image.NEAREST).save(os.path.join(OUT, name + ".webp"), lossless=True)

def px_face(hair, skin, shirt, extra):
    im = Image.new("RGBA", (32, 32), (255, 255, 255, 0)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 31, 31], fill=(246, 248, 251, 255))
    d.rectangle([6, 26, 25, 31], fill=shirt)                 # 어깨
    d.rectangle([13, 22, 18, 26], fill=skin)                 # 목
    d.ellipse([8, 7, 23, 25], fill=skin)                     # 얼굴
    d.rectangle([11, 15, 12, 16], fill=(40, 40, 50, 255)); d.rectangle([19, 15, 20, 16], fill=(40, 40, 50, 255))  # 눈
    d.rectangle([14, 21, 17, 21], fill=(150, 70, 70, 255))   # 입
    extra(d, hair)
    return im

def teacher(d, hair):   # 짙은 남색 단발 + 귀에 꽂은 연필, 회색 작업 셔츠
    d.ellipse([7, 4, 24, 14], fill=hair); d.rectangle([7, 9, 9, 22], fill=hair); d.rectangle([22, 9, 24, 22], fill=hair)
    d.rectangle([10, 13, 13, 13], fill=(30, 30, 40, 255)); d.rectangle([18, 13, 21, 13], fill=(30, 30, 40, 255))
    d.line([25, 10, 28, 17], fill=(240, 190, 60, 255), width=1); d.point((28, 17), fill=(60, 60, 60, 255))

def master(d, hair):    # 뒤로 넘긴 백발 + 짧은 흰 턱수염 + 이마 주름, 남색 생활한복
    d.ellipse([8, 4, 23, 11], fill=hair); d.rectangle([8, 8, 9, 15], fill=hair); d.rectangle([22, 8, 23, 15], fill=hair)
    d.rectangle([11, 12, 20, 12], fill=(205, 160, 130, 255))  # 이마 주름
    d.rectangle([10, 13, 13, 13], fill=(235, 235, 235, 255)); d.rectangle([18, 13, 21, 13], fill=(235, 235, 235, 255))
    d.rectangle([12, 22, 19, 25], fill=hair); d.rectangle([14, 21, 17, 21], fill=(150, 70, 70, 255))
    d.line([11, 18, 12, 20], fill=(200, 150, 120, 255)); d.line([20, 18, 19, 20], fill=(200, 150, 120, 255))

os.makedirs(OUT, exist_ok=True)
save(px_face((34, 44, 92, 255), (247, 214, 190, 255), (128, 134, 142, 255), teacher), "teacher_e01")
save(px_face((236, 236, 236, 255), (236, 200, 172, 255), (36, 52, 104, 255), master), "master_e01")
if os.path.exists(SRC):
    Image.open(SRC).convert("RGB").resize((96, 96), Image.LANCZOS).save(os.path.join(OUT, "yeongmi_e01.webp"), quality=92)
print("avatars ok")
