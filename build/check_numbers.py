# -*- coding: utf-8 -*-
"""본문·퀴즈·패널 문장에 적은 숫자를 model.py 값으로 다시 계산해 검산한다. python3 build/check_numbers.py"""
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from model import *
ok = True
def chk(name, got, want, tol=0.0015):
    global ok
    good = abs(got - want) <= tol
    ok &= good
    print(("OK " if good else "XX "), name, round(got, 4), "기대", want)
E = lambda k: EMO[k][1]
# 1부
chk("1-1 감정 까닭 수", sum(1 for c in CAUSE if c[1] == "감정"), 3)
chk("1-1 하품 거리", dist(CAUSE[5][2], E(nearest(CAUSE[5][2]))), 1.063)
for i, want in [(3, "fear"), (4, "sad"), (5, "fear"), (6, "disgust")]:
    chk(f"1-1 {CAUSE[i][0]} → {want}", 1 if nearest(CAUSE[i][2]) == want else 0, 1)
chk("1-2 놀람–공포", dist(E("surprise"), E("fear")), 0.648)
chk("1-2 분노–놀람", dist(E("anger"), E("surprise")), 1.975)
pairs = sorted((dist(E(a), E(b)), a, b) for i, a in enumerate(SIX) for b in SIX[i + 1:])
chk("1-2 가장 가까운 짝이 놀람–공포", 1 if {pairs[0][1], pairs[0][2]} == {"surprise", "fear"} else 0, 1)
chk("1-2 가장 먼 짝이 분노–놀람", 1 if {pairs[-1][1], pairs[-1][2]} == {"anger", "surprise"} else 0, 1)
chk("1-2 0.42", 0.01 + 0.16 + 0.16 + 0.09, 0.42)
for k, w in [("all", 20), ("no_eye", 20), ("no_brow", 13), ("no_mouth", 15)]:
    chk(f"1-4 {k}", accuracy(DIMS[k])[0], w)
# 2부
sk = lambda age: 0.6 - 0.5 * sag(age)
chk("2-1 35세 살 두께", sk(35), 0.55); chk("2-1 75세 살 두께", sk(75), 0.15)
chk("2-1 35세 뼈 0.5: 눈썹뼈만", [0.5 > sk(35), 0.5 > sk(35) + 0.1, 0.5 > sk(35) - 0.1].count(True), 1)
chk("2-1 75세 뼈 0.5: 셋 모두", [0.5 > sk(75), 0.5 > sk(75) + 0.1, 0.5 > sk(75) - 0.1].count(True), 3)
x = PULL["Z"][1][0] + 0.5 * PULL["D"][1][0]; y = PULL["Z"][1][1] + 0.5 * PULL["D"][1][1]
chk("2-2 합 x", x, -0.63, 0.002); chk("2-2 합 y", y, -0.383, 0.001); chk("2-2 큰광대근만 y", -PULL["Z"][1][1], 0.866)
chk("2-2 내림근 0.5 x", 0.5 * PULL["D"][1][0], -0.13, 0.001); chk("2-2 내림근 0.5 y", 0.5 * PULL["D"][1][1], 0.483)
for k in SIX:
    chk(f"2-3 {k} 근육→표정", dist(mus2face(ACT[k]), E(k)), 0, 0.021)
chk("2-3 기쁨 눈", mus2face(ACT["joy"])[0], 0.32)
# 3부
chk("3-1 눈 높이 130", 260 * 0.5, 130); chk("3-1 40% 어긋남", 260 * 0.1, 26)
chk("3-2 sin30", math.sin(math.radians(30)), 0.5); chk("3-2 30/90", 30 / 90, 0.333, 0.001); chk("3-2 차이", 0.5 - 30 / 90, 0.167, 0.001)
chk("3-2 sin60", math.sin(math.radians(60)), 0.866); chk("3-2 60 차이", math.sin(math.radians(60)) - 60 / 90, 0.199, 0.001)
chk("3-3 sin20", math.sin(math.radians(20)), 0.342)
# 4부
ym = (0.74, 0.3)
d2 = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])
chk("4-1 타원", d2(ym, SHAPE["oval"][1]), 0.102); chk("4-1 긴 네모", d2(ym, SHAPE["rect"][1]), 0.551, 0.002); chk("4-1 원", d2(ym, SHAPE["round"][1]), 0.258)
q = ((0.85 ** 2 - 0.2 ** 2) + (0.04 ** 2 - 0.02 ** 2)) / (2 * (0.85 - 0.2)); chk("4-1 경계 각진 정도", q, 0.53, 0.005)
chk("4-1 퀴즈", d2((0.94, 0.2), SHAPE["round"][1]), 0.051)
A, B = SPECIAL["tri"][1], SPECIAL["wide"][1]
chk("4-2 두 축", d2(A, B), 0.05); chk("4-2 세 축", math.sqrt(d2(A, B) ** 2 + (A[2] - B[2]) ** 2), 0.951)
chk("4-2 육각–정육면체", d2(SPECIAL["hexa"][1], SPECIAL["cube"][1]), 0.168)
chk("4-3 55세 자리", sum(1 for w in WRK if 55 >= w[2]), 5); chk("4-3 35세 자리", sum(1 for w in WRK if 35 >= w[2]), 0)
for a, w in [(35, 0.1), (45, 0.3), (55, 0.5), (75, 0.9)]: chk(f"4-4 처짐 {a}", sag(a), w)
# 5부
byLen = [l[0] for l in sorted(LINES, key=lambda l: -l[1])]
byImp = [l[0] for l in sorted(LINES, key=lambda l: (-l[2], -l[1]))]
chk("5-1 리본 길이 순위", byLen.index("왼쪽 리본") + 1, 10)
marks = {l[0] for l in LINES if l[3]}
chk("5-1 8개 주판봇 표지", len(marks & set(byLen[:8])), 1); chk("5-1 8개 선생님 표지", len(marks & set(byImp[:8])), 2)
chk("5-1 7개 주판봇 눈", len({"왼눈", "오른눈"} & set(byLen[:7])), 1); chk("5-1 6개 주판봇 눈", len({"왼눈", "오른눈"} & set(byLen[:6])), 0)
chk("5-1 6개 선생님 표지·눈", len((marks | {"왼눈", "오른눈"}) & set(byImp[:6])), 4)
chk("5-1 선생님 8개에 눈썹·입", len({"눈썹", "입"} & set(byImp[:8])), 2)
chk("5-2 k3", AVG_EYE + 3 * (MOA_EYE - AVG_EYE), 0.8); chk("5-2 작은 특징", 0.5 + 3 * (0.4 - 0.5), 0.2); chk("5-2 퀴즈", 0.5 + 2 * (0.4 - 0.5), 0.3)
chk("5-3 최대", STEP_ERR * N_PARTS, 10); chk("5-3 보통", STEP_ERR * math.sqrt(N_PARTS), 4.47, 0.005)
chk("5-4 밝음", 0.5 * 0.8 + 0.5 * 0, 0.4); chk("5-4 엇갈림", abs(0.8 - 0), 0.8)
# 판정 합계
from content_a import P1, P2, P3
from content_b import P4, P5
W = [s["win"] for P in (P1, P2, P3, P4, P5) for s in P["steps"]]
chk("판정 선생님", W.count("T"), 7); chk("판정 주판봇", W.count("R"), 7); chk("판정 합작", W.count("H"), 6)
before5 = [s["win"] for P in (P1, P2, P3, P4) for s in P["steps"]]
chk("5부 직전 선생님", before5.count("T"), 5); chk("5부 직전 주판봇", before5.count("R"), 6); chk("5부 직전 합작", before5.count("H"), 5)
print("숫자 검산 통과" if ok else "숫자 검산 실패")
sys.exit(0 if ok else 1)
