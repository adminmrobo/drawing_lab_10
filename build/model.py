# -*- coding: utf-8 -*-
"""10 얼굴 기본편의 예시 모형. 실험 패널(panels.js의 M)과 check_numbers.py가 이 값을 함께 쓴다.
표정 벡터 = (눈 뜨기 0~1, 눈썹 안쪽 높이 -1~1, 입꼬리 -1~1, 입 벌림 0~1). 모두 설명용 예시값."""
import math

EMO = {  # 이름, 벡터
 "joy": ("기쁨", [0.3, 0.1, 0.9, 0.5]),
 "anger": ("분노", [0.8, -0.9, -0.4, 0.6]),
 "sad": ("슬픔", [0.4, 0.8, -0.7, 0.2]),
 "surprise": ("놀람", [1.0, 1.0, 0.0, 0.9]),
 "fear": ("공포", [0.9, 0.6, -0.4, 0.6]),
 "disgust": ("혐오", [0.4, -0.4, -0.5, 0.1]),
}
SIX = ["joy", "anger", "sad", "surprise", "fear", "disgust"]
EXTRA = {"trust": ("신뢰", [0.55, 0.1, 0.4, 0.0]), "anticip": ("기대", [0.8, -0.2, 0.2, 0.1]), "neutral": ("무표정", [0.6, 0.0, 0.0, 0.0])}

# 1부 1단계: 표정이 생긴 상황 8가지 (이름, 원인, 표정 벡터)
CAUSE = [
 ("화가 났다", "감정", [0.8, -0.8, -0.4, 0.5]),
 ("겁이 났다", "감정", [0.9, 0.6, -0.3, 0.5]),
 ("억울해서 운다", "감정", [0.3, 0.7, -0.7, 0.3]),
 ("춥다", "몸", [0.95, 0.5, -0.4, 0.4]),
 ("덥다", "몸", [0.35, 0.5, -0.6, 0.3]),
 ("하품한다", "몸", [0.0, 0.6, 0.0, 1.0]),
 ("맛없다", "식사", [0.35, -0.5, -0.5, 0.0]),
 ("맛있다", "식사", [0.2, 0.2, 0.8, 0.0]),
]
# 1부 4단계: 시험 얼굴 = 기본 6종 + 흔들림 4가지 (예시값)
OFF = [[0.15, 0.25, 0.2, -0.15], [-0.15, -0.25, -0.2, 0.15], [0.2, -0.3, 0.25, 0.2], [-0.2, 0.3, -0.25, -0.2]]
DIMS = {"all": [0, 1, 2, 3], "no_eye": [1, 2, 3], "no_brow": [0, 2, 3], "no_mouth": [0, 1]}

# 1부 3단계: 감정의 바퀴(플루치크) — 각도 순서
WHEEL = [("joy", "기쁨", ["평온", "기쁨", "황홀"]), ("trust", "신뢰", ["수용", "신뢰", "숭배"]), ("fear", "공포", ["걱정", "공포", "두려움에 질림"]),
         ("surprise", "놀람", ["얼떨떨함", "놀람", "경악"]), ("sad", "슬픔", ["시무룩", "슬픔", "비탄"]), ("disgust", "혐오", ["지겨움", "혐오", "증오"]),
         ("anger", "분노", ["짜증", "분노", "격노"]), ("anticip", "기대", ["관심", "기대", "경계"])]
DYAD = ["사랑", "순종", "경외", "실망", "후회", "경멸", "공격성", "낙관"]  # i번째와 i+1번째 사이

# 2부 2단계: 입꼬리를 당기는 근육 방향 (화면 기준, 왼쪽 입꼬리, x는 바깥쪽이 -)
PULL = {"Z": ("큰광대근", [-0.5, -0.866]), "Ri": ("입꼬리당김근", [-1.0, 0.0]), "D": ("입꼬리내림근", [-0.259, 0.966])}
# 2부 3단계: 근육 7개 → 표정 (eye = 0.6 + 0.4 L - 0.35 O, brow = F - Cor, corner = Z - D, open = J)
MUS = ["F", "Cor", "L", "O", "Z", "D", "J"]
MUSN = {"F": "이마근", "Cor": "눈썹주름근", "L": "윗눈꺼풀올림근", "O": "눈둘레근", "Z": "큰광대근", "D": "입꼬리내림근", "J": "턱 내림(입 벌림)"}
ACT = {
 "joy": {"O": 0.8, "Z": 0.9, "J": 0.5, "F": 0.1},
 "anger": {"Cor": 0.9, "L": 0.5, "D": 0.4, "J": 0.6},
 "sad": {"F": 0.8, "O": 0.57, "D": 0.7, "J": 0.2},
 "surprise": {"F": 1.0, "L": 1.0, "J": 0.9},
 "fear": {"F": 0.9, "Cor": 0.3, "L": 0.75, "D": 0.4, "J": 0.6},
 "disgust": {"Cor": 0.4, "O": 0.57, "D": 0.5, "J": 0.1},
}
def mus2face(a):
    g = lambda k: a.get(k, 0.0)
    eye = min(1.0, max(0.0, 0.6 + 0.4 * g("L") - 0.35 * g("O")))
    return [eye, g("F") - g("Cor"), g("Z") - g("D"), g("J")]

# 4부: 윤곽 (가로세로비, 각진 정도, 위 너비 / 턱 너비)
SHAPE = {"oval": ("타원", [0.72, 0.2]), "round": ("원", [0.95, 0.15]), "rect": ("긴 네모", [0.78, 0.85])}
SPECIAL = {"tri": ("역삼각형", [0.75, 0.6, 1.6]), "wide": ("아래가 넓은 꼴", [0.8, 0.6, 0.65]), "penta": ("오각형", [0.8, 0.7, 1.1]),
           "hexa": ("육각형", [0.82, 0.75, 1.0]), "long": ("가는 타원", [0.6, 0.2, 1.0]), "cube": ("정육면체꼴", [0.98, 0.8, 1.0])}
WRK = [("under", "눈 밑", 38), ("fore", "이마", 42), ("naso", "팔자주름", 45), ("glab", "미간", 50), ("crow", "눈꼬리", 52), ("jowl", "턱선 처짐", 58), ("neck", "목", 62)]
def sag(age):  # 처짐 정도 0~1
    return max(0.0, min(1.0, (age - 30) / 50))
AGES = {"yeongmi": 35, "doctor": 35, "doctor10": 45, "doctor20": 55, "master": 75}

# 5부 1단계: 모아 얼굴의 선 14개 (이름, 길이, 중요도, 캐릭터 표지인가)
LINES = [("얼굴 윤곽", 100, 10, False), ("앞머리 덩어리", 60, 9, False), ("머리띠 프릴", 40, 9, True), ("머리카락 가닥 1", 30, 2, False),
         ("머리카락 가닥 2", 29, 2, False), ("머리카락 가닥 3", 28, 2, False), ("왼눈", 21, 10, False), ("오른눈", 21, 10, False),
         ("목 근육선", 20, 3, False), ("왼쪽 리본", 18, 10, True), ("눈썹", 15, 8, False), ("쌍꺼풀", 14, 3, False), ("입", 12, 8, False), ("코", 6, 5, False)]
# 5부 2단계: 과장 배율 (평균 얼굴에서 차이를 k배)
AVG_EYE, MOA_EYE = 0.5, 0.6
# 5부 3단계: 순서와 오차
STEP_ERR, N_PARTS = 2.0, 5
# 5부 4단계: 인상 점수 (예시) 밝음 = 0.5 × 입꼬리 + 0.5 × 눈웃음, 엇갈림 = |입꼬리 - 눈웃음|

def dist(a, b, dims=(0, 1, 2, 3)):
    return math.sqrt(sum((a[i] - b[i]) ** 2 for i in dims))
def nearest(v, dims=(0, 1, 2, 3), keys=SIX):
    return min(keys, key=lambda k: dist(v, EMO[k][1], dims))
def test_faces():
    return [(k, [EMO[k][1][i] + o[i] for i in range(4)]) for k in SIX for o in OFF]
def accuracy(dims):
    T = test_faces()
    return sum(1 for k, v in T if nearest(v, dims) == k), len(T)

def export():
    return dict(EMO={k: list(v) for k, v in {**EMO, **EXTRA}.items()}, SIX=SIX, CAUSE=CAUSE, OFF=OFF, DIMS=DIMS, WHEEL=WHEEL, DYAD=DYAD,
                PULL=PULL, MUS=MUS, MUSN=MUSN, ACT=ACT, SHAPE=SHAPE, SPECIAL=SPECIAL, WRK=WRK, AGES=AGES, LINES=LINES,
                AVG_EYE=AVG_EYE, MOA_EYE=MOA_EYE, STEP_ERR=STEP_ERR, N_PARTS=N_PARTS)

if __name__ == "__main__":
    for c in CAUSE: print(c[0], c[1], EMO[nearest(c[2])][0], round(dist(c[2], EMO[nearest(c[2])][1]), 3))
    pairs = sorted((dist(EMO[a][1], EMO[b][1]), a, b) for i, a in enumerate(SIX) for b in SIX[i + 1:])
    print("min pair", pairs[0], "max", pairs[-1])
    for k, d in DIMS.items(): print(k, accuracy(d))
    for k in SIX: print(k, [round(x, 3) for x in mus2face(ACT[k])], EMO[k][1])
