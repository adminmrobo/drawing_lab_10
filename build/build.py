# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 10 · 얼굴 기본편 — 페이지 빌드.
python3 build/build.py 로 index.html, 01~06 페이지, practice/index.html 을 다시 만든다.
그림 파일(assets/img/{키}.webp)이 있으면 넣고, 없으면 '그림 준비 중' 자리만 둔다."""
import json, os, html, sys
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6
import model
from content_make import MAKE
from make_requests import PROMPTS, CONV_OF, ATTACH_OF

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = "v1.1"
DATE = "2026-12-04"
SITE = "https://adminmrobo.github.io/drawing_lab_10/"
EXPR_SITE = "https://adminmrobo.github.io/drawing_lab_06/"
UNSUP_SITE = "https://adminmrobo.github.io/drawing_lab_07/"
HAIR_SITE = "https://adminmrobo.github.io/drawing_lab_09/"
INT_SITE = "https://adminmrobo.github.io/drawing_lab_08/"
FIRST_SITE = "https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/"
REPO = "https://github.com/adminmrobo/drawing_lab_10"
AUTHOR_URL = "https://adminmrobo.github.io/who_am_i/who_am_i.html"
CHARREPO = "https://github.com/adminmrobo/fruitfly-lab-expressions"
SERIES = "구조 먼저 그리기 연구실 10 · 얼굴 기본편"
E = html.escape
PARTS = [P1, P2, P3, P4, P5, P6]
from img_notes import ACTUAL, RESULT
ALT = dict(ACTUAL)

CH = {
 "doctor": ("박사", "해설 · 2부 모델. 흰 줄 있는 짙은 머리, 굵은 눈썹, 기본 둥근 안경(기분 좋을 때 청록 사각 안경). 30대 성인 남성"),
 "teacher": ("작화 선생님", "관점 A — 눈과 손. 관찰·해부·작업 순서로 푼다. 주판봇에게 그림을 가르쳤던 선생님. 짙은 남색 단발, 귀에 꽂은 연필, 소매 걷은 회색 작업 셔츠"),
 "jupanbot": ("주판봇", "관점 B — 숫자와 좌표. 비율·벡터·분류·보간으로 푼다"),
 "fruitfly": ("초파리 연구원", "판정. 단계마다 실험 결과(숫자)를 근거로 선생님 승·주판봇 승·합작을 가른다"),
 "haru": ("조수 하루", "1부 모델 + 수식 상자 담당. 정수리 번 2개와 앞머리 가운데 남색 줄"),
 "sia": ("시아", "3부 모델. 흑발, 머리 장식 없음"),
 "moa": ("모아", "5부 모델. 흰 프릴 머리띠와 왼쪽 귀 위 흰 리본"),
 "yeongmi": ("유영미", "4·5부 모델. 리뷰어, 30대 중반. 염색한 은회색 단발, 짙은 붉은 목도리, 베이지 재킷"),
 "master": ("사부님", "4부 특별 등장. 박사의 사부님, 75세. 뒤로 넘긴 백발, 짧은 흰 턱수염, 목에 건 돋보기, 남색 생활한복, 마른 체형"),
 "x1": ("X1", "평가단. 닮음(그 인물로 보이나)을 본다"),
 "x2": ("X2", "평가단. 원리를 본다"),
 "x3": ("X3", "평가단. 자연스러움을 본다"),
}
COLOR = {"doctor": "doc", "haru": "asst", "fruitfly": "fly", "jupanbot": "robo", "sia": "sia", "moa": "moa", "x1": "x", "x2": "x", "x3": "x", "teacher": "teach", "yeongmi": "ym", "master": "mast"}

ABBR = [("표정 벡터", "얼굴을 (눈 뜨기, 눈썹 안쪽 높이, 입꼬리, 입 벌림) 숫자 네 개로 적은 것. 모두 예시값"),
        ("거리", "두 표정(또는 두 얼굴형)의 같은 자리 숫자끼리 뺀 값을 제곱해 더하고 제곱근을 씌운 값"),
        ("기본 감정 여섯 가지", "기쁨·분노·슬픔·놀람·공포·혐오. 문화가 달라도 비슷한 얼굴로 나타난다고 알려진 감정"),
        ("감정의 바퀴", "플루치크가 여덟 감정을 둥글게 놓은 모형. 방향 = 종류, 가운데로 갈수록 셈, 이웃끼리 섞기"),
        ("극좌표", "점을 (각도, 거리)로 적는 방법. 감정의 바퀴에서 (각도, 세기)"),
        ("벡터의 합", "화살표를 가로끼리 세로끼리 더한 것. 근육이 함께 당기면 입꼬리는 합한 쪽으로 간다"),
        ("근육 묶음", "한 감정에서 함께 일하는 근육들. 진짜 웃음 = 눈둘레근 + 큰광대근"),
        ("고정점", "표정이 바뀌어도 움직이지 않는 곳. 머리선·눈·코·귀"),
        ("아타리", "얼굴을 그리기 전에 긋는 밑그림 선. 원(구)과 십자선으로 부위의 자리를 정한다"),
        ("부감 · 앙각", "위에서 내려다본 구도와 아래에서 올려다본 구도"),
        ("sin(사인)", "구 위의 점이 옆으로 옮겨 가는 비율. 30° → 0.5, 60° → 0.866"),
        ("가로세로비 · 각진 정도", "얼굴 너비 ÷ 높이, 그리고 윤곽이 둥근지(0) 각졌는지(1)"),
        ("처짐", "나이에 따라 살이 아래로 내려앉는 정도. 이 편은 (나이 − 30) ÷ 50으로 둔 예시"),
        ("보간", "두 상태 사이를 비율로 섞어 중간을 만드는 방법. 나이를 더할 때 쓴다"),
        ("디폴메", "실제 얼굴의 특징을 잡아 줄이고(단순화) 키우는(과장) 만화의 기술"),
        ("등신", "키가 머리 몇 개만큼인가. 꼬마 캐릭터는 2~4등신"),
        ("캐릭터 표지", "그 인물을 알아보게 하는 고정값. 하루의 번 두 개, 모아의 왼쪽 리본 등"),
        ("엇갈림", "입과 눈처럼 두 부위가 서로 다른 감정을 말하는 정도"),
        ("부분 수정(인페인팅)", "칠한 영역만 다시 그리고 나머지는 그대로 두는 AI 기능")]

KG = [
 ("concept/cause", "Concept", "표정이 생기는 까닭", "Causes of facial expressions", "01_emotion.html", "#s1", "감정·몸·식사 세 갈래. 여덟 상황 까닭 맞힘 선생님 8/8, 주판봇 3/8"),
 ("method/expr-vector", "Method", "표정 벡터와 거리", "Expression vector and distance", "01_emotion.html", "#s2", "(눈, 눈썹, 입꼬리, 입). 가장 가까운 짝 놀람–공포 0.648"),
 ("concept/wheel", "Concept", "감정의 바퀴", "Plutchik's wheel of emotions", "01_emotion.html", "#s3", "여덟 감정을 각도로, 세기는 가운데로, 이웃끼리 섞기"),
 ("method/occlusion", "Method", "가려서 무게 재기", "Occlusion test", "01_emotion.html", "#s4", "눈썹을 가리면 20/24 → 13/24"),
 ("concept/bones", "Concept", "드러나는 뼈", "Visible bones", "02_muscle.html", "#s1", "광대·턱 모서리·눈썹뼈. 돌출이 살 두께보다 크면 선"),
 ("method/vector-sum", "Method", "근육 방향의 합", "Vector sum of muscle pulls", "02_muscle.html", "#s2", "큰광대근 1 + 입꼬리내림근 0.5 → (−0.63, −0.383)"),
 ("concept/muscle-group", "Concept", "감정의 근육 묶음", "Muscle groups per emotion (FACS-like)", "02_muscle.html", "#s3", "근육 일곱 개 세기 → 표정 벡터"),
 ("concept/fixed-points", "Concept", "표정의 고정점", "Fixed landmarks", "02_muscle.html", "#s4", "머리선·눈·코·귀는 이동 0"),
 ("method/front-ratio", "Method", "정면 비율", "Frontal proportions", "03_atari.html", "#s1", "눈 1/2, 입은 코 아래~턱의 1/3"),
 ("method/sphere-sin", "Method", "구와 sin", "Sphere and sine", "03_atari.html", "#s2", "중심선 이동 = 반지름 × sin(각도). 30° → 0.5"),
 ("concept/pitch-ears", "Concept", "부감·앙각과 귀 높이", "Pitch and ear height", "03_atari.html", "#s3", "내려다보면 귀가 위, 올려다보면 귀가 아래"),
 ("concept/back-cues", "Concept", "뒷모습의 단서", "Cues from behind", "03_atari.html", "#s4", "얼굴 부위 0개 — 귀·목선·어깨 근육"),
 ("method/shape-axes", "Method", "윤곽 두 축 분류", "Two-axis face-shape classification", "04_shape_age.html", "#s1", "(가로세로비, 각진 정도)로 타원·원·긴 네모"),
 ("method/third-axis", "Method", "세 번째 축 더하기", "Adding a third feature", "04_shape_age.html", "#s2", "위 너비 ÷ 턱 너비. 0.05 → 0.951"),
 ("concept/sag", "Concept", "주름 자리와 처짐 방향", "Wrinkle sites and sagging", "04_shape_age.html", "#s3", "개수보다 아래로 처지는 방향이 나이를 말한다"),
 ("method/age-lerp", "Method", "나이 보간과 뼈 강조", "Age interpolation with bone emphasis", "04_shape_age.html", "#s4", "처짐 = (나이 − 30) ÷ 50, 뼈를 함께 세운다"),
 ("method/simplify", "Method", "중요한 선부터 남기기", "Importance-based simplification", "05_deform.html", "#s1", "긴 선부터 남기면 리본을 잃는다"),
 ("method/exaggerate", "Method", "평균에서 벗어난 만큼 과장", "Caricature exaggeration", "05_deform.html", "#s2", "평균 + k × (내 값 − 평균)"),
 ("concept/error-accum", "Concept", "오차의 누적과 아타리", "Error accumulation", "05_deform.html", "#s3", "이어 그리기 최대 10px, 아타리 2px"),
 ("concept/mismatch", "Concept", "부위의 엇갈림과 성격 인상", "Feature mismatch and perceived personality", "05_deform.html", "#s4", "밝음 점수는 엇갈림을 못 본다"),
 ("method/diagnosis", "Method", "진단 순서", "Diagnosis order", "06_failure_lab.html", "#s1", "① 까닭·감정 ② 부위·근육 ③ 아타리·각도 ④ 윤곽·나이 ⑤ 디폴메·성격"),
 ("application/failures", "Application", "얼굴 그림 실패 8종", "Eight face-drawing failures", "06_failure_lab.html", "#fails", "까닭·입만 웃음·늘린 얼굴·정면 눈·귀 높이·이른 주름·사라진 리본·엇갈린 성격"),
 ("open/age-name", "OpenQuestion", "나이를 부르는 이름으로 어려 보이는 현상", "Apparent age drift from age words", "06_failure_lab.html", "#drift", "이름 대신 성인 나이와 비율을 적는다"),
 ("application/practice", "Application", "실전 연습장", "Practice set", "practice/index.html", "#emo", "감정 조율대·근육 당기기·아타리 작업대·나이 저울"),
 ("analogy/colorwheel", "Analogy", "색상환", "Color wheel", "01_emotion.html", "#s3", "빨강과 노랑 사이가 주황이듯 기쁨과 신뢰 사이가 사랑"),
 ("analogy/tug", "Analogy", "줄 당기기", "Tug of war", "02_muscle.html", "#s2", "여러 힘을 더한 쪽으로 줄이 간다"),
 ("analogy/globe", "Analogy", "지구본 돌리기", "Turning a globe", "03_atari.html", "#s2", "가장자리로 갈수록 몰려 보인다"),
 ("analogy/subway", "Analogy", "지하철 노선도", "Subway map", "05_deform.html", "#s1", "남길 것을 길이가 아니라 쓸모로 고른다"),
]
KG_EDGES = [("concept/cause", "motivates", "method/expr-vector"), ("method/expr-vector", "motivates", "concept/wheel"), ("concept/wheel", "motivates", "method/occlusion"),
 ("method/occlusion", "motivates", "concept/bones"), ("concept/bones", "motivates", "method/vector-sum"), ("method/vector-sum", "motivates", "concept/muscle-group"), ("concept/muscle-group", "motivates", "concept/fixed-points"),
 ("concept/fixed-points", "motivates", "method/front-ratio"), ("method/front-ratio", "motivates", "method/sphere-sin"), ("method/sphere-sin", "motivates", "concept/pitch-ears"), ("concept/pitch-ears", "motivates", "concept/back-cues"),
 ("concept/back-cues", "motivates", "method/shape-axes"), ("method/shape-axes", "motivates", "method/third-axis"), ("method/third-axis", "motivates", "concept/sag"), ("concept/sag", "motivates", "method/age-lerp"),
 ("method/age-lerp", "motivates", "method/simplify"), ("method/simplify", "motivates", "method/exaggerate"), ("method/exaggerate", "motivates", "concept/error-accum"), ("concept/error-accum", "motivates", "concept/mismatch"),
 ("concept/mismatch", "motivates", "method/diagnosis"), ("method/diagnosis", "usedIn", "application/failures"), ("method/front-ratio", "explains", "open/age-name"),
 ("method/expr-vector", "explains", "method/shape-axes"), ("method/expr-vector", "explains", "method/third-axis"), ("concept/muscle-group", "explains", "concept/mismatch"), ("concept/bones", "explains", "method/age-lerp"),
 ("method/front-ratio", "explains", "concept/error-accum"), ("analogy/colorwheel", "explains", "concept/wheel"), ("analogy/tug", "explains", "method/vector-sum"), ("analogy/globe", "explains", "method/sphere-sin"),
 ("analogy/subway", "explains", "method/simplify"), ("method/expr-vector", "usedIn", "application/practice"), ("method/age-lerp", "usedIn", "application/practice")]
REFS = [
 dict(id="studio_hard_deluxe_expression", title="デジタルツールで描く！感情があふれ出るキャラの表情の描き方 — 第1章 基本編 (p.16~44)", author="スタジオ・ハードデラックス", year=2015, note="マイナビ. 표정이 생기는 까닭, 기본 감정, 얼굴 부위, 뼈와 근육, 나이와 주름, 윤곽, 디폴메, 아타리의 원리만 참고. 그림·문장·도식·구성 순서는 옮기지 않음."),
 dict(id="plutchik_1980", title="Emotion: A Psychoevolutionary Synthesis", author="Robert Plutchik", year=1980, note="Harper & Row — 감정의 바퀴(여덟 기본 감정, 세기, 이웃 감정의 섞임)"),
 dict(id="ekman_friesen_1971", title="Constants across cultures in the face and emotion", author="Paul Ekman, Wallace V. Friesen", year=1971, note="Journal of Personality and Social Psychology 17(2), 124-129 — 기본 감정 여섯 가지"),
 dict(id="ekman_friesen_1978_facs", title="Facial Action Coding System", author="Paul Ekman, Wallace V. Friesen", year=1978, note="Consulting Psychologists Press — 표정을 근육 단위로 나눠 기록하는 체계"),
 dict(id="barrett_2019", title="Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements", author="Lisa Feldman Barrett et al.", year=2019, note="Psychological Science in the Public Interest 20(1), 1-68 — 기본 감정이 어디서나 같다는 주장을 다시 따진 연구"),
 dict(id="brennan_1985", title="Caricature Generator: The Dynamic Exaggeration of Faces by Computer", author="Susan E. Brennan", year=1985, note="Leonardo 18(3), 170-178 — 평균 얼굴과의 차이를 키우는 자동 캐리커처"),
 dict(id="zeiler_fergus_2014", title="Visualizing and Understanding Convolutional Networks", author="Matthew D. Zeiler, Rob Fergus", year=2014, note="ECCV 2014. arXiv:1311.2901 — 일부를 가려 무엇이 판단에 중요한지 재는 방법"),
 dict(id="rombach_2022_ldm", title="High-Resolution Image Synthesis with Latent Diffusion Models", author="Robin Rombach et al.", year=2022, note="CVPR 2022. arXiv:2112.10752 — 글 지시로 그림을 만드는 확산 모델(부분 수정 포함)"),
 dict(id="prev_09", title="구조 먼저 그리기 연구실 09 · 헤어 캐스팅 편", author="안상선", year=2026, note="앞 편. 헤어를 좌표로, 배역을 거리로. https://adminmrobo.github.io/drawing_lab_09/"),
 dict(id="prev_08", title="구조 먼저 그리기 연구실 08 · 감정 세기 편", author="안상선", year=2026, note="같은 책 2장 실천편. https://adminmrobo.github.io/drawing_lab_08/"),
 dict(id="prev_06", title="구조 먼저 그리기 연구실 06 · 표정 편", author="안상선", year=2026, note="같은 책 3장 응용편. https://adminmrobo.github.io/drawing_lab_06/"),
 dict(id="prev_series", title="구조 먼저 보는 캐릭터 그리기 연구실", author="안상선", year=2026, note="첫 시리즈. 구조·빛·주름 기초. https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/"),
]
FOOT_LINKS = [("index.html", "목차")] + [(P["file"], f"{P['no']}부") for P in PARTS] + [("practice/index.html", "7부 실전 연습장")]
def footer(pre=""):
    links = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in FOOT_LINKS) + f' · <a href="{REPO}">저장소</a>'
    refs = "".join(f"<tr><td>[{i+1}]</td><td>{E(r['author'])} ({r['year']}). {E(r['title'])}</td><td>{E(r['note'])}</td></tr>" for i, r in enumerate(REFS))
    return f"""<footer><div class="wrap">
<h3>출처·참고</h3>
<div class="tbl"><table><thead><tr><th>#</th><th>자료</th><th>어디에 썼나</th></tr></thead><tbody>{refs}</tbody></table></div>
<h3>예시값·설명용 숫자</h3>
<p>표정 벡터(눈 뜨기·눈썹 안쪽·입꼬리·입 벌림)와 여섯 감정 견본의 값, 여덟 상황과 시험 얼굴 24개의 흔들림, 근육 방향과 근육 세기 식, 살 두께 식, 아타리 비율, 윤곽 무리의 중심과 세 번째 축, 주름 자리의 나이 문턱(38·42·45·50·52·58·62세)과 처짐 식((나이 − 30) ÷ 50), 선 14개의 길이·중요도, 과장 배율, 한 번 오차 2px, 밝음 점수 식, 평가단 점수, 초파리의 판정은 모두 원리를 보이기 위한 예시값입니다. 실제 얼굴·작품·도구마다 다릅니다. 실험의 얼굴은 페이지 안에서 숫자로 직접 그린 단순한 도식입니다.</p>
<p>등장인물은 모두 성인입니다. 하루·시아·모아는 20대 초반, 유영미는 30대 중반, 박사는 30대 성인 남성, 작화 선생님은 20대 후반, 사부님은 75세(이야기 속 설정)입니다. 박사의 10년 후·20년 후 모습은 모두 추정입니다. 얼굴형·눈꼬리로 읽는 성격 인상은 그림에서 쓰는 약속일 뿐, 실제 사람의 성격을 얼굴로 판단할 수는 없습니다.</p>
<p>캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: <a href="{CHARREPO}">fruitfly-lab-expressions</a>.</p>
<p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p>
<p>{links}</p>
</div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""

def face(k, e="e13", pre="", cls=""):
    n = CH[k][0]
    if not os.path.exists(os.path.join(ROOT, "assets", "chars", f"{k}_{e}.webp")):
        e = "e01"
    return f'<img src="{pre}assets/chars/{k}_{e}.webp" alt="{E(n)}" width="96" height="96" loading="lazy"{(" class=%s" % cls) if cls else ""}>'

def has_img(key):
    return os.path.exists(os.path.join(ROOT, "assets", "img", key + ".webp"))

def art(key, alt, ar="16/9", cap=None, pre="", cls=""):
    if key in ALT:
        if cap == alt:
            cap = ALT[key]
        alt = ALT[key]
    cap_html = f"<figcaption>{E(cap)}</figcaption>" if cap else ""
    if has_img(key):
        return f'<figure class="art {cls}" data-img="{key}"><img src="{pre}assets/img/{key}.webp" alt="{E(alt)}" loading="lazy" decoding="async">{cap_html}</figure>'
    return (f'<figure class="art {cls}" data-img="{key}"><div class="ph-art" style="--ar:{ar}" role="img" aria-label="{E(alt)}">'
            f'<b>그림 준비 중 · {key}</b><span>{E(alt)}</span></div>{cap_html}</figure>')

def head(title, desc, og, path, pre=""):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}assets/og/{og}"><meta property="og:url" content="{SITE}{path}"><meta name="twitter:card" content="summary_large_image">
<meta name="author" content="안상선">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/lab.css">
</head>
<body data-root="{pre}">
<div id="prog"></div>
"""

def nav(links, pre=""):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="{pre}index.html">구조 먼저 그리기 <i>· 얼굴 기본편</i></a><div class="links">{a}</div></div></nav>\n'

def cover(key, cap, cast, pre=""):
    cap = ALT.get(key, cap)
    if has_img(key):
        return f'<div class="cover"><div class="frame" data-img="{key}"><img class="art" src="{pre}assets/img/{key}.webp" alt="{E(cap)}" width="1600" height="900" fetchpriority="high" decoding="async"></div></div>\n'
    # 그림이 오기 전 픽셀 대체 표지: 네모 격자 + 픽셀 얼굴 표정 카드 + 픽셀 캐릭터
    cells = []
    for x in range(0, 1600, 40):
        for y in range(0, 900, 40):
            if (x // 40 + y // 40) % 2 == 0:
                cells.append(f'<rect x="{x}" y="{y}" width="40" height="40" fill="#f3f6fa"/>')
    px = []
    MOUTH = [(-1, 1), (0, 0), (1, -1), (1, 1), (-1, -1), (0, 1)]
    for i in range(6):
        fx, fy = 880 + (i % 3) * 210, 140 + (i // 3) * 270
        px.append(f'<rect x="{fx}" y="{fy}" width="180" height="200" fill="#ffffff" stroke="#1e2f6e" stroke-width="8"/>')
        px.append(f'<rect x="{fx+40}" y="{fy+70}" width="20" height="20" fill="#1e2f6e"/><rect x="{fx+120}" y="{fy+70}" width="20" height="20" fill="#1e2f6e"/>')
        b, m = MOUTH[i]
        px.append(f'<rect x="{fx+30}" y="{fy+40 - b*8}" width="40" height="10" fill="#3d4250"/><rect x="{fx+110}" y="{fy+40 - b*8}" width="40" height="10" fill="#3d4250"/>')
        px.append(f'<rect x="{fx+60}" y="{fy+140}" width="60" height="10" fill="#8a3442"/><rect x="{fx+50}" y="{fy+140 - m*10}" width="10" height="10" fill="#8a3442"/><rect x="{fx+120}" y="{fy+140 - m*10}" width="10" height="10" fill="#8a3442"/>')
        if i in (0, 3):
            px.append(f'<rect x="{fx+20}" y="{fy+105}" width="30" height="12" fill="#f28c9b"/><rect x="{fx+130}" y="{fy+105}" width="30" height="12" fill="#f28c9b"/>')
    imgs = "".join(face(k, e, pre) for k, e in cast)
    return f"""<div class="cover"><div class="frame" data-img="{key}"><svg class="grid" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">{''.join(cells)}{''.join(px)}</svg>
<span class="cap">{E(cap)}</span><span class="badge">표지 그림 준비 중 · {key}</span><div class="cast" style="image-rendering:pixelated">{imgs}</div></div></div>
"""

def three(a, b, c, abbr):
    dl = "".join(f"<dt>{E(x)}</dt><dd>{E(y)}</dd>" for x, y in abbr)
    return f"""<div class="three"><h2>처음 오신 분께 — 세 줄 요약</h2><ul>
<li><b>무엇을</b>: {E(a)}</li><li><b>왜 알아야 하나</b>: {E(b)}</li><li><b>어디에 쓰나</b>: {E(c)}</li></ul>
<p>그림 실력·코드·수식을 몰라도 됩니다. 실험을 눌러 보며 따라오세요.</p>
<details class="abbr"><summary>낱말·약어 풀이 (펼치기)</summary><dl>{dl}</dl></details></div>\n"""

def talk(lines, pre=""):
    out = []
    for k, e, t in lines:
        side = " r" if k in ("moa", "sia", "haru", "yeongmi") else ""
        out.append(f'<div class="line{side}">{face(k, e, pre)}<div class="bub"><b style="color:var(--c-{COLOR[k]})">{E(CH[k][0])}</b>{E(t)}</div></div>')
    return '<div class="talk">' + "".join(out) + "</div>"

def quiz(q, opts, ans, ok, no):
    b = "".join(f'<button type="button">{E(o)}</button>' for o in opts)
    return f'<div class="quiz" data-ans="{ans}"><div class="qq">확인 퀴즈 — {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div><span class="qok" hidden>{E(ok)}</span><span class="qno" hidden>{E(no)}</span></div>'

def panel(no, i, p):
    return (f'<div class="panel"><div class="ph"><b>실험 {no}-{i}</b><small>{E(p["note"])}</small></div>'
            f'<div id="pp-{p["key"]}" data-panel="{p["key"]}"></div><div class="ctrl">{p["ctrl"]}</div><div class="readout" aria-live="polite"></div></div>')

def mathbox(m):
    tries = "".join(f"<div>{E(t)}</div>" for t in m["tries"])
    pcs = "".join(f"<tr><td class='m'>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in m["pieces"])
    return f"""<div class="box mathbox"><h4>수식이 어려운 조수가 대신 묻습니다</h4>
<div class="q">{face('haru','e04')}<div><b>조수</b> {E(m['ask'])}</div></div>
<div class="easy"><b>말로 하면</b> — {E(m['words'])}</div>
<div class="try"><b>숫자로 한 번 해 보기</b>{tries}</div>
<p><b>학교 수학으로 보면</b> — {E(m['school'])}</p>
<div class="fx">{E(m['formula'])}</div>
<table><thead><tr><th>식 조각</th><th>뜻</th></tr></thead><tbody>{pcs}</tbody></table>
<div class="q">{face('haru','e16')}<div><b>조수</b> {E(m['comment'])}</div></div></div>"""

WIN = {"T": ("작화 선생님 승", "#22305c", "teacher"), "R": ("주판봇 승", "#c0591a", "jupanbot"), "H": ("합작", "#0f8f84", "fruitfly")}
def views(s):
    if not s.get("teacher"):
        return ""
    return (f'<div class="pair views"><div class="box view-t"><h4>{face("teacher", "e01")} 작화 선생님의 풀이 — 눈과 손</h4><p>{E(s["teacher"])}</p></div>'
            f'<div class="box view-r"><h4>{face("jupanbot", "e16")} 주판봇의 풀이 — 숫자와 좌표</h4><p>{E(s["robot"])}</p></div></div>')
def verdict_box(s):
    if not s.get("win"):
        return ""
    t, col, k = WIN[s["win"]]
    return f'<div class="verdict" style="border-color:{col}">{face("fruitfly", "e09")}<div><b style="color:{col}">초파리의 판정 → {t}</b><p>{E(s["judge"])}</p></div></div>'

def step(P, i, s):
    no = P["no"]
    labels = ["무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"]
    why = "".join(f"<li><b>{labels[k]}</b> — {E(x)}</li>" for k, x in enumerate(s["why"]))
    whybox = f'<div class="box why"><h4>왜 이렇게 하나</h4><ol>{why}</ol><div class="easy"><b>쉽게 말하면</b> — {E(s["easy"])}</div></div>'
    calm = talk([("doctor", "e08", "여기서 한 번 멈춰도 괜찮아요. 식이 낯설면 건너뛰고 아래 실험부터 눌러 보세요. 숫자는 실험이 대신 계산해 줍니다.")])
    duo = f'<div class="duo">{whybox}{mathbox(s["math"])}</div>{calm}' if s.get("math") else f'<div style="margin:16px 0">{whybox}</div>'
    solve = "".join(f"<p>{E(x)}</p>" for x in s["solve"])
    img = art(s["img"][0], s["img"][1], s["img"][2], s["img"][1], cls="tall" if s["img"][2] == "2/3" else "") if s.get("img") else ""
    q = s["quiz"]
    return f"""<section class="room" id="{s['id']}"><div class="wrap">
<div class="roomno">{no}부 · {i}단계</div>
<h2>{E(s['title'])}</h2><p class="muted">{E(s['sub'])}</p>
<div class="tags"><span class="tag how">{E(s['how'])}</span><span class="tag day">{E(s['day'])}</span></div>
{views(s)}
{duo}
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(s['daily'])}</p></div><div class="box ml"><h4>그림·애니메이션 현장에서는</h4><p>{E(s['field'])}</p></div></div>
{talk(s['talk'])}
{panel(no, i, s['panel'])}
{verdict_box(s)}
<div class="solve"><h4>풀이</h4>{solve}</div>
{img}
<div class="solve"><h4>AI 결과, 그대로 써도 될까?</h4><p>{E(s['ai'][0])}</p><details class="code"><summary>답 보기</summary><p>{E(s['ai'][1])}</p></details></div>
<div class="limit"><b>주의할 점</b> — {E(s['limit'])}</div>
{quiz(q[0], q[1], q[2], q[3], q[4])}
</div></section>
"""

def judge(J):
    rows = ""
    for idx, item in enumerate(J["items"]):
        a, b = J["a"][1][idx], J["b"][1][idx]
        rows += f'<span>{E(item)}</span><span class="bar" title="{J["a"][0]} {a}"><i style="width:{a*10:.0f}%"></i></span><span class="bar" title="{J["b"][0]} {b}"><i style="width:{b*10:.0f}%;background:var(--teal)"></i></span>'
    sa, sb = sum(J["a"][1]), sum(J["b"][1])
    tbl = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">평가단 채점</div><h2>{E(J['title'])}</h2>
{talk(J['setup'])}
<div class="judge"><h4>평가단 X1·X2·X3 채점</h4>
<div class="score"><span></span><b>{E(J['a'][0])}</b><b>{E(J['b'][0])}</b>{rows}</div>
<div class="tbl" style="margin-top:10px"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{tbl}<tr><th>합계</th><th>{sa}</th><th>{sb}</th></tr></tbody></table></div>
{talk(J['comments'])}</div>
{talk(J['result'])}
<p class="hint">점수는 이야기 속 예시입니다. 실제 그림을 평가한 값이 아닙니다.</p>
</div></section>
"""

def summary(P):
    rows = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td></tr>" for a, b, c in P["summary"])
    return f"""<section id="sum"><div class="wrap"><h2>{P['no']}부 정리</h2>
<div class="tbl"><table><thead><tr><th>주제</th><th>한 줄</th><th>작업에서는</th></tr></thead><tbody>{rows}</tbody></table></div></div></section>
"""

def outro(P):
    return f"""<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P['outro'])}
<div class="next"><a href="{P['prev'][0]}">{E(P['prev'][1])}</a><a href="{P['next'][0]}">{E(P['next'][1])}</a></div></div></section>
"""


# ---------------- 지식 색인
def kg_block(page, pages):
    nodes = [dict(id="lab:" + i, type=t, label=dict(ko=ko, en=en), page=p, anchor=a, definition=dict(ko=d), source="lab:work/structure_first_drawing_09")
             for i, t, ko, en, p, a, d in KG if p in pages]
    ids = {n["id"] for n in nodes}
    edges = [dict(s="lab:" + s, p=p, o="lab:" + o) for s, p, o in KG_EDGES if "lab:" + s in ids and "lab:" + o in ids]
    raw = dict(version="1.3", page=page, series=SERIES, nodes=nodes, edges=edges)
    ld = {"@context": {"@vocab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/"},
          "@graph": [{"@id": "urn:" + n["id"], "@type": n["type"], "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}],
                      "skos:definition": n["definition"]["ko"], "schema:url": SITE + n["page"] + n["anchor"]} for n in nodes]}
    meta = dict(title=page, series=SERIES, creator=[dict(name="안상선", role="author", affiliation="(주)M-Robo")], date=DATE, version=VER, license="캐릭터·그림 무단 사용 금지")
    J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    return f"""<section id="kg"><div class="wrap"><h2>지식 색인 — 이 페이지의 낱말 찾기</h2>
<p class="muted">이 페이지에 나온 개념·방법·비유·쓰임을 모았습니다. 검색하고, "설명 보러 가기"로 본문에 돌아갑니다.</p><div id="kg-mount"></div></div></section>
<section id="export"><div class="wrap"><h2>온톨로지·서지 꾸러미 내려받기</h2>
<p class="muted">지식 색인을 출처와 함께 파일로 내려받습니다. 서지 관리는 BibTeX·RIS, 온톨로지 편집은 Turtle, 그래프 도구는 CSV, 여러 페이지 합치기는 kg.json입니다.</p><div id="export-mount"></div></div></section>
<script type="application/json" id="kg-raw">{J(raw)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(REFS)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
"""


def failcard(f):
    return f"""<div class="failcard" id="{f['key'].split('_')[0]}"><h3>{E(f['title'])}</h3>
<p><span class="chip">요청</span>{E(f['asked'])}</p>
{art(f["key"], f["alt"], f["ar"].replace(":", "/"), "실패 그림 — 의도적으로 실패하게 요청한 그림")}
<p><span class="chip">증상</span>{E(f['symptom'])}</p>
{quiz(f['q'], f['opts'], f['ans'], f['ok'], f['no'])}
<p><span class="chip">연결된 원리</span><a href="{f['link'][0]}">{E(f['link'][1])}</a></p>
<div class="promptbox"><b>고치는 프롬프트 조각</b><pre>{E(f['fix'])}</pre><button type="button" class="btn copy">복사하기</button></div></div>"""

REFS_DL = ["yeongmi_pixel_src.png", "haru_anime_base.png", "sia_anime_base.png", "moa_anime_base.png", "haru_sheet.png", "sia_sheet.png", "moa_sheet.png", "doctor_sheet.png", "fruitfly_sprites_6.png", "jupanbot_ref_genspark_v0.png", "pixel_style_ref_prev_cover.png"]
def resbox(t):
    return f'<p style="background:#fff7ec;border-left:4px solid var(--orange);padding:8px 12px;border-radius:6px">{E(t)}</p>' if t else ""

def make_section(P, pre=""):
    tasks = MAKE.get(P["no"])
    if not tasks:
        return ""
    refs = " · ".join(f'<a href="{pre}assets/refs/{f}" download>{f.replace(".png", "")}</a>' for f in REFS_DL)
    out = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}부 · 직접 만들기</div><h2>프롬프트로 직접 만들어 보기</h2>
<div class="box"><p>이 부에서 배운 원리를 그림 생성 AI(GPT 이미지·Genspark 등)로 직접 확인합니다. 실습은 두 가지입니다. <b>A</b>는 이 페이지 그림을 만드는 프롬프트(그림이 들어오면 그 그림을 만든 문장 그대로), <b>B</b>는 원리를 하나 빼거나 바꾼 비교용 문장입니다.</p>
<ol style="margin:6px 0 0;padding-left:20px"><li>새 대화를 열고 아래 '첨부'에 적힌 참고 그림을 올립니다.</li><li>A를 붙여 넣어 만들고, 확인표로 결과를 점검합니다.</li><li>B는 A를 만든 대화에 이어서 넣습니다. B 문장 끝의 'Same image. Change only: …' 줄이 바뀌는 한 가지입니다. 차이가 약하면 <b>새 대화</b>에서 같은 참고 그림을 첨부하고 B 문장 전체를 넣어 처음부터 만듭니다. 구도가 흔들리면 'keep the same framing'을 덧붙입니다.</li><li>결과는 매번 다릅니다. 확인표가 맞으면 성공입니다.</li></ol>
<p class="hint" style="margin-top:8px">참고 그림 내려받기: {refs}</p></div>"""
    for i, t in enumerate(tasks, 1):
        A = PROMPTS[t["key"]][4]
        att = ATTACH_OF[CONV_OF[t["key"]]]
        ar = "16/9" if "16:9" in A.split("\n")[0] else "2/3"
        B = PROMPTS[t["b_key"]][4]
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in t["check"])
        tip = f'<p class="hint">{E(t["tip"])}</p>' if t.get("tip") else ""
        out += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(t['title'])}</h3><p>{E(t['goal'])}</p>
<div class="pair"><div class="promptbox"><b>A — 이 페이지 그림을 만드는 프롬프트</b><p class="hint">첨부: {E(att)}</p><pre>{E(A)}</pre><button type="button" class="btn copy">복사하기</button></div>
<div>{art(t['key'], PROMPTS[t['key']][3], ar, "A 결과 — GPT 이미지 API로 만든 그림", pre)}</div></div>
<div class="pair"><div class="promptbox"><b>{E(t['b_title'])}</b><p class="hint">첨부: {E(att)}</p><pre>{E(B)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(t['b_key'], PROMPTS[t['b_key']][3], ar, "B 결과", pre)}</div></div>
<h4>결과에서 확인할 것</h4><ol>{chk}</ol>{tip}{resbox(RESULT.get(t['key'], t['res']))}</div>"""
    return out + "</div></section>"

FLOW = [
 (1, "감정 지도", "얼굴 모양만 외우면 더워서 찡그린 얼굴도 화난 얼굴이 된다", "까닭·기본 감정 여섯·감정의 바퀴·눈썹"),
 (2, "뼈와 근육", "눈썹과 입이 무엇 때문에, 어느 쪽으로 움직이는지 모른다", "드러나는 뼈·근육 방향의 합·근육 묶음·고정점"),
 (3, "아타리와 각도", "정면에서 맞던 자리가 얼굴을 돌리면 어긋난다", "정면 비율·구와 sin·부감과 앙각·옆과 뒤"),
 (4, "윤곽과 나이", "모든 인물이 같은 얼굴형·같은 나이가 된다", "윤곽 두 축·세 번째 축·처짐 방향·나이 보간"),
 (5, "디폴메와 성격", "사실적인 얼굴을 그대로 만화에 넣으면 어색하다", "선 줄이기·과장·그리는 순서·엇갈림"),
 (6, "실패 사례 실험실", "원리를 알아도 그림은 실패한다", "진단 순서·실패 8종·나이를 부르는 이름"),
 (7, "실전 연습장", "배운 것을 한 화면에서 함께 다뤄 본다", "감정 조율대·근육 당기기·아타리 작업대·나이 저울"),
]
def flow_strip(cur=None, pre=""):
    files = {P["no"]: P["file"] for P in PARTS}
    files[7] = "practice/index.html"
    cells = []
    for n, t, _, _ in FLOW:
        mark = ' style="border-color:var(--orange);background:var(--orange-soft)"' if n == cur else ""
        cells.append(f'<a href="{pre}{files[n]}"{mark}><b>{n}부</b>{E(t)}</a>')
    return '<div class="flowgrid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr));margin-top:16px">' + "".join(cells) + "</div>"

def build_part(P):
    t = f"{SERIES} {P['no']}부 — {P['title']}"
    s = head(t, P["desc"], P["og"], P["file"])
    navl = [(f"#{x['id']}", f"{k+1}단계") for k, x in enumerate(P["steps"])]
    if P.get("fails"): navl += [("#fails", "실패 8종")]
    navl += [("#make", "직접 만들기"), ("#judge", "평가"), ("#sum", "정리"), (P["next"][0], "다음 →")]
    s += nav(navl)
    s += cover(P["cover_key"], P["cover_cap"], P["cover_cast"])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">{E(P['kicker'])}</span><h1>{E(P['title'])}</h1><p class="lead">{E(P['lead'])}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three(*P['three'], ABBR)}</div></section>
<section><div class="wrap"><h2>오늘의 과제</h2>{talk(P['intro'])}{flow_strip(P['no'])}</div></section>
"""
    for k, st in enumerate(P["steps"]):
        s += step(P, k + 1, st)
    if P.get("fails"):
        s += f'<section class="room" id="fails"><div class="wrap"><div class="roomno">{P["no"]}부 · 실패 여덟 가지</div><h2>얼굴 그림 실패 8종 진단</h2><p class="muted">요청과 실패한 그림을 보고, 처음 걸리는 점검 항목을 고른 뒤 연결된 원리와 고치는 문장 조각을 확인합니다. 실패 그림은 일부러 실패하도록 요청한 그림입니다. 도구가 실수를 고쳐 그려 실패가 재현되지 않으면, 그림은 그대로 두고 "결과는 매번 다르니 직접 확인하라"는 사례로 봅니다. 잘못된 모습은 연결된 원리 단계의 실험에서 볼 수 있습니다.</p>'
        s += "".join(failcard(f) for f in P["fails"])
        d = P["drift"]
        s += f'<div class="failcard" id="drift"><h3>{E(d["title"])}</h3>' + "".join(f"<p>{E(x)}</p>" for x in d["body"]) + '<p><span class="chip">연결된 원리</span><a href="03_atari.html#s1">3부 1단계 정면 비율</a> · <a href="04_shape_age.html#s1">4부 1단계 윤곽</a></p></div></div></section>'
    s += make_section(P)
    s += judge(P["judge"]) + summary(P) + outro(P)
    s += kg_block(P["file"].replace(".html", ""), [P["file"]])
    s += footer()
    open(os.path.join(ROOT, P["file"]), "w").write(s)

TALLY = [(P["no"], [st["win"] for st in P["steps"] if st.get("win")]) for P in PARTS[:5]]
def tally_html():
    t = {k: sum(w.count(k) for _, w in TALLY) for k in "TRH"}
    rows = "".join(f"<tr><td>{no}부</td>" + "".join(f"<td>{w.count(k)}</td>" for k in 'TRH') + "<td>" + " · ".join(WIN[x][0].replace(' 승', '') for x in w) + "</td></tr>" for no, w in TALLY)
    return (f'<div class="tally"><div><b style="color:#22305c">{t["T"]}</b>작화 선생님 승</div><div><b style="color:#c0591a">{t["R"]}</b>주판봇 승</div><div><b style="color:#0f8f84">{t["H"]}</b>합작</div></div>'
            f'<div class="tbl"><table><thead><tr><th>부</th><th>선생님</th><th>주판봇</th><th>합작</th><th>단계별 (1→4단계)</th></tr></thead><tbody>{rows}</tbody></table></div>')

def build_index():
    t = f"{SERIES} — 눈과 손, 숫자와 좌표"
    d = "같은 얼굴 과제를 작화 선생님은 관찰과 해부로, 주판봇은 벡터·비율·분류·보간으로 풀고, 초파리가 실험 결과로 판정합니다. 감정, 뼈와 근육, 아타리와 각도, 윤곽과 나이, 디폴메와 성격까지 — 얼굴 그리기의 기본을 두 관점으로 익힙니다."
    s = head(t, d, "og_index.jpg", "index.html")
    s += nav([("#howto", "읽는 법"), ("#play", "얼굴 조종판"), ("#parts", "편 목록"), ("#score", "판정표"), ("#map", "전체 흐름"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", "연구실 화실 · 이젤과 거울 앞의 연구실 식구들, 크로키북을 든 작화 선생님과 숫자판을 든 주판봇, 심판석의 초파리", [("teacher", "e01"), ("haru", "e19"), ("jupanbot", "e16"), ("fruitfly", "e09"), ("sia", "e10"), ("moa", "e14")])
    cards = [("haru", "e19", "1부 · 모델 하루", "감정 지도", "표정이 생기는 까닭, 기본 감정 여섯, 감정의 바퀴, 눈썹이 가장 많이 말한다."),
             ("doctor", "e08", "2부 · 모델 박사", "뼈와 근육", "드러나는 뼈, 근육 방향의 합, 감정의 근육 묶음, 움직이지 않는 고정점."),
             ("sia", "e10", "3부 · 모델 시아", "아타리와 각도", "정면 비율, 구와 sin, 부감·앙각과 귀 높이, 옆과 뒤의 단서."),
             ("master", "e01", "4부 · 유영미·박사·사부님", "윤곽과 나이", "윤곽 두 축과 세 번째 축, 주름 자리와 처짐 방향, 나이 보간과 뼈 강조."),
             ("moa", "e14", "5부 · 모델 모아", "디폴메와 성격", "중요한 선부터 남기기, 평균에서 벗어난 만큼 과장, 아타리부터, 입과 눈의 엇갈림."),
             ("fruitfly", "e09", "6부 · 의도적 실패 8종", "실패 사례 실험실", "다섯 부를 진단 순서로 — 처음 걸리는 곳 하나를 찾는다."),
             ("x1", "e16", "7부 · 마지막 장", "실전 연습장", "감정 조율대·근육 당기기·아타리 작업대·나이 저울.")]
    files = [P["file"] for P in PARTS] + ["practice/index.html"]
    cardh = "".join(f'<a class="card" href="{files[i]}">{face(k, e)}<span class="n">{E(n)}</span><h3>{E(h)}</h3><p>{E(p)}</p></a>' for i, (k, e, n, h, p) in enumerate(cards))
    from content_a import EMO4
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">연구실 특별편 · 그리기와 렌더링 · 열 번째 편</span>
<h1>구조 먼저 그리기 연구실 10<br>얼굴 기본편 — 눈과 손, 숫자와 좌표</h1>
<p class="lead">주판봇에게 그림을 가르쳤던 <b>작화 선생님</b>이 연구실에 오셨습니다. 같은 얼굴을 놓고 선생님은 <b>관찰과 해부</b>로, 주판봇은 <b>벡터·비율·분류·보간</b>으로 설명합니다. 누구의 설명이 더 쓸모 있었는지는 <b>초파리</b>가 단계마다 실험 결과로 판정합니다. 모델은 하루·박사·시아·모아, 리뷰어 유영미, 그리고 특별히 오신 박사의 사부님입니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("표정이 생기는 까닭과 기본 감정, 표정을 움직이는 뼈와 근육, 얼굴을 돌려도 자리를 잃지 않는 아타리, 얼굴형과 나이, 만화의 디폴메와 성격 인상을 배웁니다.", "얼굴을 공식으로만 외우면 처음 보는 표정·각도·나이에서 막히고, 감으로만 그리면 남에게 설명하거나 AI에게 정확히 요청하기 어렵습니다. 두 관점을 함께 쓰면 둘 다 풀립니다.", "캐릭터 표정 시트, 각도 시트, 나이 든 모습(추정), 꼬마 캐릭터 굿즈, 그림 검수, AI 그림 요청 문장에 씁니다.", ABBR)}</div></section>
<section id="howto"><div class="wrap"><h2>읽는 순서와 시간</h2><div class="box"><ul style="margin:0;padding-left:20px">
<li><b>처음부터 차례로</b>(권장): 부마다 실험을 눌러 보며 25~35분, 전체 4시간 안팎입니다.</li>
<li><b>단계마다 같은 짜임</b>: 왜 이렇게 하나 → <b>작화 선생님의 풀이</b>와 <b>주판봇의 풀이</b> → 실험 → <b>초파리의 판정</b>(선생님 승 · 주판봇 승 · 합작).</li>
<li><b>앞 편과의 관계</b>: 같은 책의 2장은 <a href="{INT_SITE}">08 감정 세기 편</a>, 3장은 <a href="{EXPR_SITE}">06 표정 편</a>에서 다뤘습니다. 이 편은 그보다 앞서는 기초(1장)입니다. 안 봐도 읽히도록 낱말을 다시 설명합니다.</li>
<li><b>표정이 급하다면</b>: 1부 → 2부 3단계 → 5부 4단계. <b>각도가 급하다면</b>: 3부 → 7부 아타리 작업대. <b>나이 든 인물이 급하다면</b>: 2부 1단계 → 4부.</li>
<li>부마다 <b>프롬프트로 직접 만들어 보기 2개</b>가 있습니다. 그림이 들어오면 A·B의 실제 차이를 그대로 적습니다.</li></ul></div></div></section>
<section id="play"><div class="wrap"><h2>얼굴 조종판 — 같은 얼굴, 두 가지 설명</h2>
<p class="muted">숫자 네 개로 얼굴을 바꾸면, 작화 선생님은 말로, 주판봇은 숫자로 그 얼굴을 설명합니다.</p>
<div class="panel"><div class="ph"><b>얼굴 조종판</b><small>표정 숫자 네 개와 인물·각도를 바꿔 보세요</small></div><div data-panel="p0_face"></div><div class="ctrl">{''.join(EMO4)}<label>인물 <select name="who"><option value="haru">하루</option><option value="sia">시아</option><option value="moa">모아</option><option value="doctor">박사</option><option value="yeongmi">유영미</option><option value="master">사부님</option><option value="teacher">작화 선생님</option></select></label><label>돌린 각도 <input type="range" name="yaw" min="-60" max="60" step="5" value="0"></label><label><input type="checkbox" name="guide"> 아타리 선 보기</label></div><div class="readout" aria-live="polite"></div></div></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2><div class="cards">{cardh}</div></div></section>
<section id="score"><div class="wrap"><h2>초파리의 판정표 — 스무 단계의 결과</h2>
<p class="muted">한쪽이 늘 이기지 않도록 짠 것이 아니라, 단계마다 실험 결과로 판정했습니다. 결론은 "둘 다 필요하다"입니다. 무엇을 볼지는 눈이 정하고, 재고 더하고 곱하는 일은 숫자가 맡았습니다.</p>
{tally_html()}</div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1부부터 7부까지 이어지는 순서</h2>{flow_strip()}
<div class="tbl" style="margin-top:16px"><table><thead><tr><th>부</th><th>제목</th><th>이 부를 배우는 까닭</th><th>핵심</th></tr></thead><tbody>
{''.join(f"<tr><td>{n}</td><td>{E(t)}</td><td>{E(a)}</td><td>{E(b)}</td></tr>" for n, t, a, b in FLOW)}</tbody></table></div>
<h3 style="margin-top:22px">한눈에 보는 숫자 (예시값)</h3>
<div class="tbl"><table><thead><tr><th>무엇</th><th>숫자</th><th>배우는 곳</th></tr></thead><tbody>
<tr><td>가장 헷갈리는 감정 짝</td><td>놀람–공포 거리 0.648</td><td><a href="01_emotion.html#s2">1부 2단계</a></td></tr>
<tr><td>눈썹을 가리면</td><td>맞힌 수 20/24 → 13/24</td><td><a href="01_emotion.html#s4">1부 4단계</a></td></tr>
<tr><td>웃음 참기의 입꼬리</td><td>(−0.63, −0.383)</td><td><a href="02_muscle.html#s2">2부 2단계</a></td></tr>
<tr><td>30° 돌린 얼굴의 중심선</td><td>sin 30° = 0.5 (평면으로 밀면 0.333)</td><td><a href="03_atari.html#s2">3부 2단계</a></td></tr>
<tr><td>역삼각형 대 아래가 넓은 꼴</td><td>두 축 0.05 → 세 축 0.951</td><td><a href="04_shape_age.html#s2">4부 2단계</a></td></tr>
<tr><td>나이와 처짐</td><td>35세 0.1 · 45세 0.3 · 55세 0.5 · 75세 0.9</td><td><a href="04_shape_age.html#s4">4부 4단계</a></td></tr>
<tr><td>꼬마 모아의 눈</td><td>0.5 + 3 × (0.6 − 0.5) = 0.8</td><td><a href="05_deform.html#s2">5부 2단계</a></td></tr>
</tbody></table></div></div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in ["teacher","jupanbot","fruitfly","doctor","haru","sia","moa","yeongmi","master","x1","x2","x3"])}</div>
<p class="hint" style="margin-top:10px">작화 선생님과 사부님의 대화 얼굴은 이번에 만든 설정 시트에서 잘라 냈습니다(설정 시트는 저장소 assets/refs/). 그림 속 박사는 기분 좋을 때의 청록 사각 안경을 썼습니다. 모든 등장인물은 성인이며, 박사의 미래 모습은 추정입니다.</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2>
<p>스튜디오 하드 디럭스 『デジタルツールで描く！感情があふれ出るキャラの表情の描き方』(マイナビ) 1장 기본편에서 원리만 가져왔습니다. 표정이 생기는 까닭, 기본 감정과 감정의 바퀴, 눈·눈썹·입, 표정에 관여하는 뼈와 근육, 나이와 주름, 여러 윤곽, 만화적 디폴메, 얼굴 아타리 잡는 법입니다. 책의 그림·문장·도식·구성 순서는 옮기지 않았고, 책의 어린이·학생 얼굴 예시는 쓰지 않았습니다. 같은 원리를 연구실의 성인 인물로 새로 만들었습니다.</p>
<p>감정의 바퀴는 Plutchik(1980), 기본 감정은 Ekman·Friesen(1971), 표정의 근육 단위 기록은 Ekman·Friesen(1978)의 얼굴 움직임 부호화 체계, 기본 감정이 어디서나 같다는 주장에 반론을 낸 연구는 Barrett 외(2019), 평균과의 차이를 키우는 캐리커처는 Brennan(1985), 가려서 중요도를 재는 방법은 Zeiler·Fergus(2014), AI 부분 수정은 Rombach 외(2022)를 참고해 쉽게 풀었습니다. 표정 벡터·근육 식·주름 문턱·처짐 식 등은 이 편이 원리를 보이려고 만든 예시 모형입니다.</p>
<p>실험의 얼굴은 모두 페이지 안에서 숫자로 직접 그립니다. 그림 59장(설정 시트 3장, 표지 8장은 16비트 RPG 픽셀풍, 본문 20·직접 만들기 20·실패 8장은 애니풍)은 GPT 이미지 API(tools/gpt_images.py)로 만들었습니다(2026-12-04). 작업 꾸러미(jobs.jsonl)와 같은 문장의 요청문은 저장소 docs/에 있습니다. 요청과 다르게 나온 그림은 설명을 실제 그림에 맞춰 적었고, 직접 만들기의 '실제 결과'에 A·B 차이를 그대로 기록했습니다. 실험은 그림 없이도 모두 동작합니다.</p></div></section>
"""
    s += kg_block("index", [P["file"] for P in PARTS] + ["practice/index.html"])
    s += footer()
    open(os.path.join(ROOT, "index.html"), "w").write(s)

def build_practice():
    pre = "../"
    from content_a import EMO4, EMOS
    t = f"{SERIES} 7부 — 실전 연습장"
    d = "감정 조율대(표정 숫자로 감정 맞추기), 근육 당기기(입꼬리를 목표 자리로), 아타리 작업대(각도에 맞는 중심선과 귀 높이), 나이 저울(처짐·주름·뼈로 나이 맞추기) 네 곳에서 1~6부를 함께 연습합니다."
    s = head(t, d, "og_07.jpg", "practice/index.html", pre)
    s += nav([("#emo", "감정 조율대"), ("#pull", "근육 당기기"), ("#atari", "아타리 작업대"), ("#age", "나이 저울"), ("#wrap", "마무리")], pre)
    s += cover("cover_07", "연구실 연습장 · 슬라이더 조작판 앞의 하루와 박사, 지켜보는 사부님, 응원하는 초파리", [("haru", "e19"), ("doctor", "e16"), ("master", "e01"), ("fruitfly", "e09")], pre)
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">7부 · 마지막 장</span><h1>실전 연습장</h1>
<p class="lead">네 곳의 작업대를 직접 운영합니다. <span style="color:var(--green)">초록 조작판</span>은 주어진 환경(목표 감정·목표 입꼬리·각도·인물), <span style="color:var(--blue)">파랑 조작판</span>은 내 결정입니다. 미션은 직접 조작해야 판정됩니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="practice"><div class="wrap">
<div class="tabs" role="tablist"><button type="button" data-t="emo">감정 조율대</button><button type="button" data-t="pull">근육 당기기</button><button type="button" data-t="atari">아타리 작업대</button><button type="button" data-t="age">나이 저울</button></div>
"""
    def sc(id_, title, situ, env, me, missions, back):
        ms = "".join(f"<li>{E(m)}</li>" for m in missions)
        bk = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in back)
        return f"""<div class="scene" id="{id_}"><h2>{E(title)}</h2><div class="box"><b>상황</b> — {E(situ)}</div>
<div class="panel"><div class="ph"><b>조작판</b><small>초록 = 주어진 환경 · 파랑 = 내 결정</small></div>
<div class="ctrl ctl-env">{env}</div><div class="ctrl ctl-me">{me}</div>
<div class="board" aria-live="polite"></div>
<div class="pair"><div class="g1"></div><div class="g2"></div></div>
<div class="talk"></div>
<h4>미션</h4><ol class="missions">{ms}</ol></div>
<p class="muted">배운 곳 다시 보기: {bk}</p></div>
"""
    opt = lambda name, lab, pairs, sel: f'<label>{lab} <select name="{name}">' + "".join(f'<option value="{v}"{" selected" if v == sel else ""}>{t}</option>' for v, t in pairs) + "</select></label>"
    rng = lambda name, lab, mn, mx, st, v: f'<label>{lab} <input type="range" name="{name}" min="{mn}" max="{mx}" step="{st}" value="{v}"></label>'
    s += sc("emo", "감정 조율대 — 표정 숫자로 감정 맞추기", "목표 감정이 주어집니다. 하루의 표정 숫자 네 개를 움직여, 목표 견본까지 거리 0.25 이하이면서 가장 가까운 감정이 목표가 되게 하세요. 처음 얼굴은 무표정입니다.",
            opt("target", "목표 감정", EMOS, "joy"), "".join(EMO4),
            ["기쁨 맞추기", "공포 맞추기 — 놀람과 헷갈리지 않게", "여섯 감정을 모두 한 번씩 맞추기"],
            [("01_emotion.html#s2", "1부 2단계 표정 벡터"), ("01_emotion.html#s4", "1부 4단계 눈썹")])
    s += sc("pull", "근육 당기기 — 입꼬리를 목표 자리로", "목표 입 모양이 주어집니다. 세 근육의 세기를 정해, 더한 화살표가 목표(초록 원)까지 0.1 안에 들어오게 하세요.",
            opt("target", "목표 입 모양", [("smile", "활짝 웃음"), ("hold", "웃음 참기"), ("wide", "이를 악문 옆 당김"), ("down", "처진 입")], "hold"),
            rng("Z", "큰광대근 (위 바깥)", 0, 1, 0.05, 0) + rng("Ri", "입꼬리당김근 (옆)", 0, 1, 0.05, 0) + rng("D", "입꼬리내림근 (아래)", 0, 1, 0.05, 0),
            ["웃음 참기 맞추기", "목표 넷 가운데 셋 맞추기", "목표 넷을 모두 맞추기"],
            [("02_muscle.html#s2", "2부 2단계 근육 방향의 합"), ("02_muscle.html#s3", "2부 3단계 근육 묶음")])
    s += sc("atari", "아타리 작업대 — 각도에 맞는 중심선과 귀 높이", "돌린 각도와 위아래 각도가 주어집니다. 중심선이 옮겨 갈 거리(반지름 = 1)와 귀의 높이를 정하세요. 오른쪽은 정답 얼굴입니다.",
            opt("yaw", "돌린 각도", [("0", "0°"), ("30", "30°"), ("45", "45°"), ("60", "60°")], "30") + opt("pitch", "위아래 각도", [("0", "눈높이"), ("20", "내려다보기 20°"), ("-20", "올려다보기 −20°")], "0"),
            rng("off", "중심선 이동 (0 ~ 1)", 0, 1, 0.01, 0) + opt("ear", "귀 높이", [("same", "눈과 같은 높이"), ("up", "눈보다 위"), ("down", "눈보다 아래")], "same"),
            ["30°에서 맞히기", "돌린 각도 셋 이상에서 맞히기", "내려다보기·올려다보기 둘 다 귀 높이 맞히기"],
            [("03_atari.html#s2", "3부 2단계 구와 sin"), ("03_atari.html#s3", "3부 3단계 귀 높이")])
    s += sc("age", "나이 저울 — 처짐·주름·뼈로 나이 맞추기", "인물이 주어집니다. 처짐, 주름 자리 개수, 뼈 강조를 정하세요. 30대 중반까지의 인물에게는 주름을 넣지 않습니다.",
            opt("who", "인물", [("yeongmi", "유영미 (35세)"), ("doctor10", "박사의 10년 후 (추정, 45세)"), ("master", "사부님 (75세)")], "yeongmi"),
            rng("sag", "처짐 (0 ~ 1)", 0, 1, 0.05, 0.5) + rng("wn", "주름 자리 개수", 0, 7, 1, 2) + '<label><input type="checkbox" name="bone"> 뼈 강조</label>',
            ["유영미 맞추기 — 주름 0곳", "박사의 10년 후 맞추기", "세 인물을 모두 맞추기"],
            [("04_shape_age.html#s3", "4부 3단계 주름과 처짐"), ("04_shape_age.html#s4", "4부 4단계 나이 더하기")])
    s += f"""</div></section>
<section id="wrap"><div class="wrap"><h2>마무리 — 네 작업대를 하나로 묶으면</h2>
<div class="box"><p>감정 조율대에서 정한 표정 숫자는 근육 당기기의 목표가 되고, 아타리 작업대의 각도 위에 얹히며, 나이 저울로 같은 얼굴의 다른 나이를 만듭니다. 6부 진단 순서(까닭 → 근육 → 각도 → 나이 → 디폴메)와 같은 차례입니다.</p>
<p><b>실제 그림으로 이어 가기</b> — ① 장면의 까닭을 한 줄로 적고, 감정 조율대에서 표정 숫자를 정합니다. ② 섞인 감정이면 근육 비율을 정합니다. ③ 각도를 정해 아타리를 긋습니다. ④ 인물의 나이와 얼굴형을 확인합니다. ⑤ 각 부의 'AI 결과, 그대로 써도 될까?'의 문장 조각을 모아 요청문을 만들고, 6부 진단표로 결과를 점검합니다.</p>
<p class="hint">주의할 점: 이 연습장의 기준값(거리 0.25, 차이 0.1, 중심선 ±0.05, 처짐 ±0.05)과 모든 견본 값은 원리를 보이기 위한 예시입니다.</p></div>
<div class="next"><a href="{pre}06_failure_lab.html">← 6부 실패 사례 실험실</a><a href="{pre}index.html">목차로 →</a></div></div></section>
"""
    s += kg_block("practice_index", ["practice/index.html"])
    s += footer(pre)
    open(os.path.join(ROOT, "practice", "index.html"), "w").write(s)

if __name__ == "__main__":
    JS = ["js_base.js", "@M", "js_practice_util.js", "js_tools.js", "js_face.js", "js_panels.js", "js_practice.js", "js_tail.js"]
    os.makedirs(os.path.join(ROOT, "practice"), exist_ok=True)
    parts = []
    for f in JS:
        parts.append("var M=" + json.dumps(model.export(), ensure_ascii=False) + ";\n" if f == "@M" else open(os.path.join(ROOT, "build", f)).read())
    open(os.path.join(ROOT, "assets", "panels.js"), "w").write("".join(parts))
    build_index()
    for P in PARTS:
        build_part(P)
    build_practice()
    import add_dolls; add_dolls.run()  # 인형으로 직접 돌려 보기
    print("built", len(PARTS) + 2, "pages")
