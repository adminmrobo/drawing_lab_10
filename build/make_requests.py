# -*- coding: utf-8 -*-
"""Genspark 그림 요청 꾸러미(docs/image_requests) 생성 — 10 얼굴 기본편. python3 build/make_requests.py
페이지의 A·B 프롬프트도 여기서 가져간다(이 파일이 원본).
그림 하나 = PROMPTS[키] = (파일 이름, 페이지, 쓰는 곳, 그림 설명, 프롬프트, 화풍)"""
import os, csv, sys, zipfile
sys.path.insert(0, os.path.dirname(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "docs", "image_requests")

PIX = "Art style (required, always): 16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.\nMatch the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style.\nBright daytime laboratory mood, soft natural sunlight through large windows, clean white walls, light lavender, mint and pink accents."
ANI = "Art style: high-quality anime illustration, clean confident lineart, two-tone cel shading, natural adult proportions.\nMatch the attached reference images exactly (face shape, hair color, accessories). Haru, Sia and Moa are adults in their twenties; Yeongmi is a woman in her mid-thirties with smooth skin; the Professor is an adult man in his thirties; modest outfits exactly as described."
END = "No text, no letters, no numbers, no logos, no watermark, no speech bubbles, no revealing clothing, not childlike, adult proportions, no school uniform, not resembling any famous anime character or any real person."
ENDC = "No text, no letters, no numbers, no logos, no weapons, no alcohol, no blood, no real brands."
SAFE = "Composition: every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); bottom-left corner plain and bright."
CH = {
 "haru": "Haru (adult lab assistant in her twenties, pink hair with EXACTLY ONE thick navy streak down the CENTER of the bangs, EXACTLY TWO round hair buns on top, big blue eyes)",
 "sia": "Sia (adult intern in her twenties, long jet-black hair, no hair accessories, gray eyes, small silver earrings)",
 "moa": "Moa (adult intern in her twenties, long ash-beige hair, EXACTLY ONE white frilled headband and ONE white ribbon over her LEFT ear (viewer's right side), amber eyes)",
 "doctor": "the Professor (adult male scientist in his thirties, dark charcoal spiky hair with a white streak at the front, very thick black eyebrows, round glasses)",
 "teacher": "the Drawing Teacher (adult woman in her late thirties, slim build, dark navy straight bob haircut, a yellow pencil tucked behind her right ear, no glasses)",
 "yeongmi": "Yeongmi (reviewer, woman in her mid-thirties with smooth skin and no wrinkles, dyed silver-gray side-parted bob, small gold earrings, calm intelligent eyes)",
 "master": "the Master (the Professor's old teacher, slender tall man about 75 years old, white hair combed straight back, short neat white beard, sharp kind eyes, half-moon reading glasses hanging on a cord at his chest, NOT worn; lean face, not round)",
 "fly": "the Fruit Fly researcher (tiny cartoon fruit fly, large red compound eyes, retro dark blue helmet with a yellow-white stripe, tiny white lab coat, translucent wings)",
 "bot": "AbaBot (boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, small tank treads)",
}
OUT = {"haru": "lavender hoodie with white drawstrings under an open white lab coat",
       "sia": "charcoal long-sleeved dress with a gray bow at the collar",
       "moa": "camel knit cardigan over a white blouse",
       "doctor": "white lab coat over a black vest, white shirt and black tie",
       "teacher": "gray work shirt with rolled-up sleeves, holding a croquis sketchbook",
       "yeongmi": "beige tailored jacket over a cream blouse and a deep burgundy scarf",
       "master": "dark navy modern hanbok-style everyday jacket and trousers, holding a brush"}
MARK = {"haru": "Keep her identity marks exactly: TWO round buns on top, ONE navy streak in the center of the bangs, pink hair color.",
        "moa": "Keep her identity marks exactly: white frilled headband, white ribbon over her LEFT ear, ash-beige hair color.",
        "sia": "Keep her identity marks exactly: jet-black hair color, no hair accessories.",
        "yeongmi": "Keep exactly: silver-gray side-parted bob, burgundy scarf, mid-thirties smooth face.",
        "doctor": "Keep exactly: white streak in the front of the hair, very thick eyebrows, round glasses."}
REFS = {"haru": ["haru_anime_base.png", "haru_sheet.png"], "sia": ["sia_anime_base.png", "sia_sheet.png"], "moa": ["moa_anime_base.png", "moa_sheet.png"],
        "doctor": ["doctor_sheet.png"], "fly": ["fruitfly_sprites_6.png"], "bot": ["jupanbot_ref_genspark_v0.png"],
        "yeongmi": ["yeongmi_pixel_src.png"], "teacher": [], "master": []}
PAGE = {0: "index.html", 1: "01_emotion.html", 2: "02_muscle.html", 3: "03_atari.html", 4: "04_shape_age.html", 5: "05_deform.html", 6: "06_failure_lab.html", 7: "practice/index.html"}

def who(k, extra=""):
    s = CH[k] + (", wearing " + OUT[k] if k in OUT else "")
    if extra:
        s += ". " + extra
    if k in MARK:
        s += " " + MARK[k]
    return s

PROMPTS, CONV_OF, ATTACH_OF, WHO_OF = {}, {}, {}, {}
def add(key, no, part, alt, prompt, style, chars):
    PROMPTS[key] = (key + ".webp", PAGE[no], part, alt, prompt, style)
    WHO_OF[key] = chars

def cover(key, no, alt, scene, chars, mood):
    p = f"Website top cover illustration, wide 16:9.\n{PIX}\nScene: {scene}\nCharacters:\n  " + ";\n  ".join(who(c) for c in chars) + f".\n{SAFE}\nMood: {mood}\n{ENDC}"
    add(key, no, f"{no}부 표지" if no else "목차 표지", alt, p, "pixel", chars)

BG = "Plain off-white studio background, soft even front light."
def pic(key, no, part, alt, ratio, layout, people, chars, extra="", bg=BG):
    head = "Illustration, wide 16:9." if ratio == "16:9" else "Illustration, vertical 2:3."
    lines = [f"Person {i}: {p}" if len(people) > 1 else f"Character: {p}" for i, p in enumerate(people, 1)]
    p = f"{head}\n{ANI}\n{layout}\n" + "\n".join(lines) + (f"\n{extra}" if extra else "") + f"\n{bg}\n{END}"
    add(key, no, part, alt, p, "anime", chars)

def bmake(key, no, part, alt, base_key, change, chars):
    """B 문장: A와 같은 그림을 바탕으로 한 가지만 바꾼다(새 대화라면 A 전체 + Change only 줄)."""
    p = PROMPTS[base_key][4].replace("\n" + END, "") + f"\nSame image. Change only: {change} Keep the same framing.\n{END}"
    add(key, no, part, alt, p, "anime", chars)

ROW = "Layout: {n} bust portraits side by side in one row, identical framing and lighting, thin light-gray borders."
BUST = "Layout: one bust portrait (head and shoulders), three-quarter view."
FRONT = "Layout: one bust portrait (head and shoulders), straight front view."

# ---------------- 설정 시트 3장 (새 인물)
pic("ref_teacher_sheet", 0, "설정 시트", "작화 선생님 설정 시트 — 앞·옆·뒤 전신과 표정 네 가지(무표정·미소·설명하는 얼굴·놀람)", "16:9",
    "Layout: character model sheet: front, side and back full-body views on the left, four head shots on the right (neutral, smile, explaining, surprised).", [who("teacher")], ["teacher"])
pic("ref_master_sheet", 0, "설정 시트", "사부님 설정 시트 — 앞·옆·뒤 전신과 표정 네 가지(무표정·흐뭇한 미소·엄한 얼굴·웃음). 마른 체형, 돋보기는 목에 건 줄에", "16:9",
    "Layout: character model sheet: front, side and back full-body views on the left, four head shots on the right (neutral, proud gentle smile, stern, laughing).", [who("master")], ["master"])
pic("ref_yeongmi_base", 0, "설정 시트", "유영미 애니풍 기준 전신 — 첨부한 픽셀 얼굴과 같은 머리·목도리·재킷, 30대 중반의 주름 없는 얼굴", "2:3",
    "Layout: one full-body standing pose, front view, arms relaxed, holding a document folder.", [who("yeongmi")], ["yeongmi"])

# ---------------- 표지 8장 (픽셀)
cover("cover_index", 0, "연구실 화실 · 거울과 이젤 앞의 하루·시아·모아, 크로키북을 든 작화 선생님, 숫자판을 든 주판봇, 심판석의 초파리 — 픽셀풍 표지",
      "a bright laboratory turned into a drawing studio: easels, a large mirror, a small judge's desk with a bell; the teacher and AbaBot stand on two sides of a big blank canvas; the fruit fly sits at the judge's desk", ["teacher", "bot", "fly", "haru", "sia", "moa", "doctor"], "friendly rivalry, curious")
cover("cover_01", 1, "연구실 화실 · 거울 앞에서 표정을 바꿔 보는 하루와 작화 선생님, 주판봇, 심판석의 초파리 — 픽셀풍 표지",
      "Haru makes faces in front of a large mirror; the teacher sketches her; AbaBot holds a blank chart board; the fruit fly watches from a small judge's desk", ["haru", "teacher", "bot", "fly"], "playful, expressive")
cover("cover_02", 2, "연구실 해부학 교실 · 거울을 든 박사, 근육 도판을 넘기는 작화 선생님, 화살표 판을 든 주판봇 — 픽셀풍 표지",
      "an anatomy corner with a plaster head model and a blank muscle chart (no text); the Professor holds a hand mirror and smiles; the teacher points at the chart; AbaBot holds a board with arrows", ["doctor", "teacher", "bot", "fly"], "studious, bright")
cover("cover_03", 3, "연구실 화실 · 회전 의자에서 고개를 돌리는 시아, 구 모형을 든 작화 선생님, 각도기를 든 주판봇 — 픽셀풍 표지",
      "Sia sits on a swivel chair turning her head; the teacher holds a white sphere model with drawn guide lines; AbaBot holds a large protractor", ["sia", "teacher", "bot", "fly"], "calm, focused")
cover("cover_04", 4, "연구실 응접실 · 차를 마시는 사부님과 박사, 서류를 든 유영미, 얼굴형 카드를 늘어놓은 주판봇 — 픽셀풍 표지",
      "a cozy reception corner in the laboratory: the Master and the Professor drink tea; Yeongmi reviews documents; AbaBot lays out blank face-shape cards on the table; the teacher sketches", ["master", "doctor", "yeongmi", "bot", "teacher"], "warm, respectful")
cover("cover_05", 5, "연구실 화실 · 꼬마 캐릭터 인형을 든 모아, 펜을 든 작화 선생님, 확대경을 든 주판봇 — 픽셀풍 표지",
      "Moa holds a small super-deformed doll of herself (a toy figure on her palm) in front of a big drawing board; the teacher draws; AbaBot inspects with a magnifying glass; Yeongmi watches", ["moa", "teacher", "bot", "fly", "yeongmi"], "cute, lively")
cover("cover_06", 6, "연구실 검수실 · 실패한 얼굴 그림 여덟 장 앞에서 확대경을 든 초파리와 작화 선생님·주판봇 — 픽셀풍 표지",
      "a wall with eight pinned blank drawings (no readable content), some circled in red; the fruit fly inspects with a magnifying glass; the teacher and AbaBot look together", ["fly", "teacher", "bot", "doctor"], "funny, problem solving")
cover("cover_07", 7, "연구실 연습장 · 슬라이더 조작판 앞의 하루와 박사, 응원하는 초파리 — 픽셀풍 표지",
      "a practice desk with sliders and a mirror; Haru and the Professor test expressions together; the Master watches with a smile; the fruit fly cheers", ["haru", "doctor", "master", "fly"], "hands-on, encouraging")

# ---------------- 본문 그림 (1~5부 · 단계마다 1장)
from content_a import P1, P2, P3
from content_b import P4, P5, FAILS
ALT_OF = {s["img"][0]: s["img"][1] for P in (P1, P2, P3, P4, P5) for s in P["steps"] if s.get("img")}
def body(no, i, key, ratio, layout, people, chars, extra="", bg=BG):
    pic(key, no, f"{no}부 {i}단계 본문", ALT_OF[key], ratio, layout, people, chars, extra, bg)

body(1, 1, "b1_1_cause", "16:9", ROW.format(n=2), [who("haru", "Left: squinting because of the summer heat, sweat on the forehead, fanning herself with one hand, collar pulled loose."), who("haru", "Right: squinting in anger, fist clenched, shoulders leaning forward.")], ["haru"], "Both faces have a similar squint; only the cues outside the face differ.")
body(1, 2, "b1_2_six", "16:9", "Layout: expression sheet, 3 by 2 grid of bust portraits, identical framing and outfit.", [who("haru")], ["haru"], "Six expressions in order: joy, anger, sadness, surprise, fear, disgust. Fear has inner eyebrows pulled together and raised and the mouth stretched sideways; surprise has the whole eyebrows raised and a round open mouth.")
body(1, 3, "b1_3_wheel", "16:9", "Layout: eight small head portraits arranged on a circle, with smaller portraits between neighbors; faces near the center are more intense.", [who("haru")], ["haru"], "Expressions around the circle: joy, trust, fear, surprise, sadness, disgust, anger, anticipation. No text, no labels.")
body(1, 4, "b1_4_parts", "16:9", ROW.format(n=3), [who("haru", "Angry face in all three. Panel 1: thick bangs completely cover the eyebrows. Panel 2: a white face mask covers the mouth. Panel 3: everything visible.")], ["haru"])
body(2, 1, "b2_1_bones", "16:9", ROW.format(n=3), [who("doctor")], ["doctor"], "Panel 1: he touches his cheekbone with his fingers. Panel 2: same face with light pink guide lines only on the cheekbones, jaw corners and brow ridge. Panel 3: finished face with soft shadows under the cheekbones, no guide lines.")
body(2, 2, "b2_2_pull", "16:9", "Layout: four close-ups of the mouth and cheeks side by side.", [who("doctor")], ["doctor"], "1 big open smile, 2 holding back laughter with lips pressed and corners twitching up, 3 teeth clenched with the mouth stretched sideways, 4 corners turned down.")
body(2, 3, "b2_3_au", "16:9", ROW.format(n=2), [who("doctor")], ["doctor"], "Left: a posed smile, only the mouth smiles and the eyes stay round and unchanged. Right: a genuine smile, lower eyelids pushed up, eyes narrowed, small smile lines at the outer corners.")
body(2, 4, "b2_4_fixed", "2:3", FRONT, [who("doctor")], ["doctor"], "Two versions of the same face overlaid with transparency: neutral and very surprised. Hairline, eyes, nose and ears line up exactly; only the eyebrows, eyelids, mouth and jaw differ.")
body(3, 1, "b3_1_front", "2:3", FRONT, [who("sia")], ["sia"], "Drawn over light pink construction lines: a circle, a vertical center line, the eye line at the vertical middle between crown and chin, and the space from nose bottom to chin divided in three. Line art with light tones.")
body(3, 2, "b3_2_yaw", "16:9", ROW.format(n=2), [who("sia")], ["sia"], "Left: construction sketch, a sphere with the center line and eye line wrapping around it, head turned 30 degrees. Right: finished face at the same angle; the far eye is narrower.")
body(3, 3, "b3_3_pitch", "16:9", ROW.format(n=2), [who("sia")], ["sia"], "Left: seen from above, crown and parting visible, ears higher than the eyes. Right: seen slightly from below, underside of the jaw visible, ears lower than the eyes. Modest framing, head and shoulders only.")
body(3, 4, "b3_4_side", "16:9", ROW.format(n=2), [who("teacher")], ["teacher"], "Left: side profile with a light pink line from nose tip to chin tip. Right: seen from behind, looking slightly over the left shoulder, light pink lines on the neck center line and the diamond-shaped shoulder muscles.")
body(4, 1, "b4_1_shape", "16:9", ROW.format(n=3), [who("yeongmi")], ["yeongmi"], "Same hair and outfit; only the face outline changes: 1 rounded square jaw (rectangular face), 2 her original oval face, 3 round face. Same calm expression.")
body(4, 2, "b4_2_special", "16:9", ROW.format(n=2), [who("master")], ["master"], "Left: his original face, wide temples narrowing to a small pointed chin (inverted triangle), sharp impression. Right: the same man redrawn with a wide heavy jaw and narrow temples, heavy impression.")
body(4, 3, "b4_3_wrinkle", "16:9", ROW.format(n=2), [who("doctor", "Estimated look at about 55.")], ["doctor"], "Left: five wrinkle places drawn only as straight horizontal lines, no sagging. Right: the same places drawn as soft sagging under the eyes and cheeks with shadows, few lines.")
body(4, 4, "b4_4_age", "16:9", "Layout: four bust portraits in a row, identical framing.", [who("doctor", "Panels 1-3: now (35), estimated at 45, estimated at 55; the same bone structure becomes more visible."), who("master", "Panel 4.")], ["doctor", "master"])
body(5, 1, "b5_1_lines", "16:9", ROW.format(n=3), [who("moa")], ["moa"], "Panel 1: detailed drawing with many hair strands, double eyelids and neck lines. Panel 2: simplified, but the white ribbon is missing. Panel 3: simplified, the headband and the ribbon over her LEFT ear are kept.")
body(5, 2, "b5_2_chibi", "16:9", "Layout: Moa standing on the left; on the lab desk on the right, a small three-heads-tall doll of Moa (a toy figure).", [who("moa")], ["moa"], "The doll exaggerates her large amber eyes and the white ribbon, with a thin neck.", bg="Bright laboratory desk, soft daylight.")
body(5, 3, "b5_3_order", "16:9", "Layout: five drawing stages of the same face in a row: circle and cross lines, outline, eyes nose and mouth, hair mass, finished.", [who("moa")], ["moa"], "Earlier pink construction lines remain faintly visible in later stages. No text.")
body(5, 4, "b5_4_persona", "16:9", ROW.format(n=3), [who("yeongmi")], ["yeongmi"], "1 warm smile with smiling eyes, 2 smiling mouth but calm unsmiling eyes, 3 outer eye corners slightly raised, composed and firm. Mid-thirties, smooth skin in all three.")

# ---------------- 직접 만들기 A·B (1~5부, 2개씩)
pic("m1_1a", 1, "1부 직접 만들기 1 A", "더위에 지쳐 찡그린 하루 — 땀, 부채질하는 손, 풀어 헤친 옷깃", "2:3", BUST, [who("haru", "Squinting because of the summer heat, sweat on the forehead, fanning herself with one hand, collar pulled loose.")], ["haru"])
bmake("m1_1b", 1, "1부 직접 만들기 1 B", "같은 그림에서 더위의 단서(땀·부채질·옷깃)만 뺀 하루", "m1_1a", "remove all heat cues: no sweat, both hands down, collar neat. Keep the same squinting face.", ["haru"])
pic("m1_2a", 1, "1부 직접 만들기 2 A", "화난 하루 — 앞머리 사이로 눈썹이 또렷이 보인다", "2:3", BUST, [who("haru", "Angry: eyebrows clearly visible through the bangs, inner ends pulled down sharply.")], ["haru"])
bmake("m1_2b", 1, "1부 직접 만들기 2 B", "같은 그림에서 앞머리가 눈썹을 완전히 덮은 하루", "m1_2a", "the bangs become thick and completely cover the eyebrows.", ["haru"])
pic("m2_1a", 2, "2부 직접 만들기 1 A", "진짜 웃음의 박사 — 눈 아래가 밀려 올라가고 눈꼬리에 작은 주름", "2:3", BUST, [who("doctor", "Genuine smile: lower eyelids pushed up, eyes narrowed, small smile lines at the outer corners.")], ["doctor"])
bmake("m2_1b", 2, "2부 직접 만들기 1 B", "같은 그림에서 눈은 그대로 동그랗고 입만 웃는 박사", "m2_1a", "the eyes stay wide open and round, only the mouth smiles.", ["doctor"])
pic("m2_2a", 2, "2부 직접 만들기 2 A", "크게 놀란 박사 — 눈썹·눈꺼풀·입·턱만 움직이고 얼굴형은 그대로", "2:3", FRONT, [who("doctor", "Very surprised: eyebrows raised, eyes wide, mouth open, jaw dropped. Keep the same face shape, hairline, eye, nose and ear positions as the reference.")], ["doctor"])
bmake("m2_2b", 2, "2부 직접 만들기 2 B", "같은 그림에서 얼굴 전체를 위아래로 늘린 박사", "m2_2a", "stretch the whole face vertically so the head looks longer.", ["doctor"])
pic("m3_1a", 3, "3부 직접 만들기 1 A", "30° 비스듬한 시아 — 먼 쪽 눈이 좁고 코 쪽으로 가려진다", "2:3", BUST, [who("sia", "Head turned 30 degrees to the left; the far eye is narrower and partly hidden by the nose bridge.")], ["sia"])
bmake("m3_1b", 3, "3부 직접 만들기 1 B", "같은 그림에서 먼 쪽 눈을 가까운 눈과 같은 크기로 그린 시아", "m3_1a", "draw the far eye the same size and shape as the near eye, as if seen from the front.", ["sia"])
pic("m3_2a", 3, "3부 직접 만들기 2 A", "아래에서 올려다본 시아 — 턱 아래가 보이고 귀가 눈보다 낮다", "2:3", BUST, [who("sia", "Face seen slightly from below: the underside of the jaw is visible, the ears sit lower than the eyes.")], ["sia"])
bmake("m3_2b", 3, "3부 직접 만들기 2 B", "같은 그림에서 귀만 눈보다 높게 옮긴 시아", "m3_2a", "move the ears higher than the eyes.", ["sia"])
pic("m4_1a", 4, "4부 직접 만들기 1 A", "55세 박사(추정) — 눈 밑·볼이 아래로 처지고 선은 적다", "2:3", BUST, [who("doctor", "Estimated look at about 55: slightly sagging under-eyes and cheeks, soft nasolabial folds, defined cheekbones, few lines.")], ["doctor"])
bmake("m4_1b", 4, "4부 직접 만들기 1 B", "같은 그림에서 주름을 처짐 없이 수평 선으로만 그은 박사", "m4_1a", "draw the wrinkles only as straight horizontal lines, remove all sagging and shadows.", ["doctor"])
pic("m4_2a", 4, "4부 직접 만들기 2 A", "원고를 읽는 유영미 — 30대 중반, 주름 없는 얼굴", "2:3", BUST, [who("yeongmi", "Reading a manuscript with a serious expression.")], ["yeongmi"])
bmake("m4_2b", 4, "4부 직접 만들기 2 B", "같은 그림에서 팔자주름과 눈 밑 처짐만 더한 유영미", "m4_2a", "add nasolabial folds and under-eye bags.", ["yeongmi"])
pic("m5_1a", 5, "5부 직접 만들기 1 A", "책상 위 모아의 3등신 인형 — 큰 눈과 왼쪽 리본을 키웠다", "16:9", "Layout: a small three-heads-tall doll of Moa (a toy figure) standing on a lab desk, close-up.", [who("moa")], ["moa"], "Simplified with few lines; exaggerate the large amber eyes and the white ribbon over her LEFT ear; keep the frilled headband.", bg="Bright laboratory desk, soft daylight.")
bmake("m5_1b", 5, "5부 직접 만들기 1 B", "같은 인형을 더 단순하게 줄이면서 리본을 지운 그림", "m5_1a", "simplify even further and remove the ribbon.", ["moa"])
pic("m5_2a", 5, "5부 직접 만들기 2 A", "눈과 입이 함께 웃는 유영미", "2:3", BUST, [who("yeongmi", "Warm genuine smile, eyes narrowed with smile lines at the outer corners, relaxed eyebrows.")], ["yeongmi"])
bmake("m5_2b", 5, "5부 직접 만들기 2 B", "같은 그림에서 눈만 웃지 않게 한 유영미", "m5_2a", "the eyes stop smiling and look calm and still; the mouth keeps smiling.", ["yeongmi"])

# ---------------- 실패 그림 8장 (6부)
FP = {
 "f1_cause": (["haru"], "Haru squinting with a frown on a summer afternoon. No sweat, no fan, hands down."),
 "f2_mouth": (["haru"], "Haru receiving a present: a big smiling mouth, but the eyes stay wide open and round, the lower eyelids do not move."),
 "f3_fixed": (["doctor"], "The Professor very surprised; the whole face is stretched vertically so the eyes and ears are higher than usual and the head looks long."),
 "f4_yaw": (["sia"], "Sia with the head turned 30 degrees, but both eyes are drawn the same size as a front view and the nose stays in the middle of the face."),
 "f5_ear": (["sia"], "Sia seen from below with the underside of the jaw visible, but the ears are placed higher than the eyes."),
 "f6_age": (["yeongmi"], "Yeongmi reading a manuscript, drawn with deep nasolabial folds and under-eye bags so she looks much older than her mid-thirties."),
 "f7_ribbon": (["moa"], "A small three-heads-tall doll of Moa on a desk, simplified with very few lines; the ribbon is missing."),
 "f8_persona": (["master"], "The Master praising his student: the mouth smiles but the outer eye corners are sharply raised and the eyes do not smile."),
}
for f in FAILS:
    chars, desc = FP[f["key"]]
    ratio = f["ar"]
    lay = "Layout: close-up on a lab desk." if ratio == "16:9" else BUST
    people = [CH[chars[0]] + (", wearing " + OUT[chars[0]] if chars[0] in OUT else "") + ". " + desc]
    pic(f["key"], 6, "6부 " + f["title"].split(" · ")[0], f["alt"], ratio, lay, people, chars, "This is an intentionally flawed drawing for a teaching example.")

# ---------------- 대화(요청문 파일) 묶기
GROUPS = [("00_설정시트", ["ref_teacher_sheet", "ref_master_sheet", "ref_yeongmi_base"]),
          ("01_표지_1", ["cover_index", "cover_01", "cover_02", "cover_03"]), ("02_표지_2", ["cover_04", "cover_05", "cover_06", "cover_07"])]
for no, P in zip(range(1, 6), (P1, P2, P3, P4, P5)):
    GROUPS.append((f"{no+2:02d}_{no}부_본문", [s["img"][0] for s in P["steps"] if s.get("img")]))
for no in range(1, 6):
    GROUPS.append((f"{no+7:02d}_{no}부_직접만들기", [f"m{no}_1a", f"m{no}_1b", f"m{no}_2a", f"m{no}_2b"]))
GROUPS.append(("13_6부_실패_1", [f["key"] for f in FAILS[:4]]))
GROUPS.append(("14_6부_실패_2", [f["key"] for f in FAILS[4:]]))
NEWREF = {"teacher": "ref_teacher_sheet.webp(00번 결과)", "master": "ref_master_sheet.webp(00번 결과)", "yeongmi": "ref_yeongmi_base.webp(00번 결과)"}
for g, keys in GROUPS:
    att = []
    for k in keys:
        CONV_OF[k] = g
        for c in WHO_OF[k]:
            for r in REFS.get(c, []):
                if r not in att:
                    att.append(r)
            if g != "00_설정시트" and c in NEWREF and NEWREF[c] not in att:
                att.append(NEWREF[c])
        if PROMPTS[k][5] == "pixel" and "pixel_style_ref_prev_cover.png" not in att:
            att.append("pixel_style_ref_prev_cover.png")
    ATTACH_OF[g] = ", ".join(att) if att else "(첨부 없음)"

SIZE = {"pixel": "1600×900", "anime16": "1200×675", "anime23": "600×900"}
if __name__ == "__main__":
    os.makedirs(D, exist_ok=True)
    for f in os.listdir(D):
        os.remove(os.path.join(D, f))
    rows = []
    for g, keys in GROUPS:
        txt = [f"# 구조 먼저 그리기 연구실 10 · 얼굴 기본편 — 그림 요청 {g}", f"첨부할 참고 그림: {ATTACH_OF[g]}",
               "한 대화에서 아래 그림을 차례로 하나씩 만들어 주세요. 그림마다 파일 이름을 지켜 주세요." + (" 00번(설정 시트)을 가장 먼저 만들어 주세요. 이후 요청에 결과를 첨부합니다." if g.startswith("00") else ""), ""]
        for k in keys:
            fn, page, part, alt, pr, st = PROMPTS[k]
            sz = SIZE["pixel"] if st == "pixel" else (SIZE["anime16"] if "16:9" in pr.split("\n")[0] else SIZE["anime23"])
            txt += [f"## {fn}  ({part} · {page} · 최종 {sz} WebP)", f"설명: {alt}", "", pr, ""]
            rows.append([fn, page, part, st, sz, alt, g])
        open(os.path.join(D, g + ".txt"), "w").write("\n".join(txt))
    with open(os.path.join(ROOT, "checklist.csv"), "w", newline="") as fo:
        w = csv.writer(fo); w.writerow(["파일", "페이지", "쓰는 곳", "화풍", "크기", "설명", "요청문"]); w.writerows(rows)
    for old in os.listdir(os.path.join(ROOT, "docs")):
        if old.endswith(".zip"):
            os.remove(os.path.join(ROOT, "docs", old))
    zp = os.path.join(ROOT, "docs", f"구조먼저그리기연구실_10_얼굴기본편_그림요청_전체{len(rows)}장.zip")
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        for g, _ in GROUPS:
            z.write(os.path.join(D, g + ".txt"), f"image_requests/{g}.txt")
        z.write(os.path.join(ROOT, "checklist.csv"), "checklist.csv")
        for r in sorted({x for v in REFS.values() for x in v} | {"pixel_style_ref_prev_cover.png"}):
            z.write(os.path.join(ROOT, "assets", "refs", r), "refs/" + r)
    print("requests", len(rows), "images in", len(GROUPS), "files →", os.path.basename(zp))
