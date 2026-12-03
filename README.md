# 구조 먼저 그리기 연구실 10 · 얼굴 기본편 — 눈과 손, 숫자와 좌표

같은 얼굴 과제를 **작화 선생님**(관찰·해부)과 **주판봇**(벡터·비율·분류·보간)이 서로 다르게 풀고, **초파리**가 단계마다 실험 결과로 판정합니다. 판정 결과는 선생님 7 · 주판봇 7 · 합작 6입니다.

- 사이트: https://adminmrobo.github.io/drawing_lab_10/ (GitHub Pages, main 루트)
- 모델: 하루(1부) · 박사(2부) · 시아(3부) · 유영미·박사·사부님(4부) · 모아(5부) · 평가단 X1·X2·X3

| 부 | 파일 | 단계 |
|---|---|---|
| 1 감정 지도 | 01_emotion.html | 까닭 · 기본 감정 여섯 · 감정의 바퀴 · 눈썹 |
| 2 뼈와 근육 | 02_muscle.html | 드러나는 뼈 · 근육 방향의 합 · 근육 묶음 · 고정점 |
| 3 아타리와 각도 | 03_atari.html | 정면 비율 · 구와 sin · 부감·앙각 · 옆과 뒤 |
| 4 윤곽과 나이 | 04_shape_age.html | 윤곽 두 축 · 세 번째 축 · 처짐 방향 · 나이 보간 |
| 5 디폴메와 성격 | 05_deform.html | 선 줄이기 · 과장 · 그리는 순서 · 엇갈림 |
| 6 실패 사례 실험실 | 06_failure_lab.html | 진단 순서 + 실패 8종 |
| 7 실전 연습장 | practice/index.html | 감정 조율대 · 근육 당기기 · 아타리 작업대 · 나이 저울 |

## 원리와 출처
스튜디오 하드 디럭스 『デジタルツールで描く！感情があふれ出るキャラの表情の描き方』(マイナビ) 1장 기본편(p.16~44)에서 원리만 가져왔습니다. 책의 그림·문장·도식·구성 순서는 옮기지 않았고, 어린이·학생 얼굴 예시는 쓰지 않았습니다. 그 밖의 출처는 각 페이지 바닥글에 있습니다. 모든 숫자는 설명용 예시값입니다.

## 빌드와 점검
```
python3 build/make_avatars.py    # 새 인물 임시 얼굴
python3 build/build.py           # 페이지 + assets/panels.js
python3 build/check_numbers.py   # 숫자 검산
python3 build/make_requests.py   # 그림 요청문(docs/image_requests, 59장)
python3 build/make_gpt_jobs.py   # GPT 이미지 API 작업 꾸러미(docs/gpt_jobs + zip) — 실행은 tools/gpt_images.py
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390·1280px, 콘솔 오류 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 (로컬 서버 8765)
```

글 · 안상선 ((주)M-Robo 대표) · 캐릭터 이름·설정·그림의 저작권은 안상선에게 있습니다.
