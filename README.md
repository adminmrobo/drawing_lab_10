**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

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

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_10/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_10/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_10/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_10/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_10/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_10/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_10/index.vi.html) |
<!-- /i18n:langtable -->

## 원리와 출처
스튜디오 하드 디럭스 『デジタルツールで描く！感情があふれ出るキャラの表情の描き方』(マイナビ) 1장 기본편(p.16~44)에서 원리만 가져왔습니다. 책의 그림·문장·도식·구성 순서는 옮기지 않았고, 어린이·학생 얼굴 예시는 쓰지 않았습니다. 그 밖의 출처는 각 페이지 바닥글에 있습니다. 모든 숫자는 설명용 예시값입니다.

- 인형으로 직접 돌려 보기: 1·2·3부 끝에 그 부의 자세나 표정을 한 일곱 인형을 두고 [캐릭터 엔진](https://adminmrobo.github.io/drawing_lab_engine_part01/)의 같은 장면으로 연결합니다(한국어판과 여섯 외국어판). 자료 `build/dolls.json`, 그림 `assets/dolls/`, 넣는 코드 `build/add_dolls.py`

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

---

<a id="en"></a>

# Structure-First Drawing Lab 10 · Face Basics — eye and hand, numbers and coordinates

The **Art Teacher** (observation and anatomy) and **AbaBot** (vectors, ratios, classification, interpolation) solve the same face tasks in different ways, and the **Fruit Fly** judges each step by experimental results. The final verdict: Teacher 7 · AbaBot 7 · joint 6.

- Site: https://adminmrobo.github.io/drawing_lab_10/index.en.html (GitHub Pages, main root)
- Models: Haru (Part 1) · the Doctor (Part 2) · Sia (Part 3) · Yu Yeongmi, the Doctor, and the Master (Part 4) · Moa (Part 5) · panel X1, X2, X3

| Part | Files | Steps |
|---|---|---|
| 1 Emotion map | 01_emotion.html | Reason · six basic emotions · emotion wheel · eyebrows |
| 2 Bones and muscles | 02_muscle.html | Visible bones · sum of muscle directions · muscle groups · fixed points |
| 3 Atari and angles | 03_atari.html | Front proportions · sphere and sin · high and low angles · side and back |
| 4 Shape and age | 04_shape_age.html | Two shape axes · third axis · sagging direction · age interpolation |
| 5 Deformation and personality | 05_deform.html | Cutting lines · exaggeration · drawing order · mismatch |
| 6 Failure case lab | 06_failure_lab.html | Diagnosis order + 8 failures |
| 7 Practice workshop | practice/index.html | Emotion tuner · Muscle pull · Atari workbench · Age scale |

## Languages

This series is available in the Korean original and 6 translated editions.

- How to choose: use the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Automatic switching: the first time you open a Korean page, if your browser language is supported, you're moved to that language edition. If you open a translated edition's address, it opens as is.
- Add something like `?lang=en` to the end of the address to open that language directly.
- Language edition files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Languages | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_10/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_10/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_10/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_10/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_10/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_10/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_10/index.vi.html) |
<!-- /i18n:langtable -->

## Principles and sources
Only the principles were taken from Studio Hard Deluxe, 『デジタルツールで描く！感情があふれ出るキャラの表情の描き方』 (マイナビ), Chapter 1 Basics (pp. 16–44). The book's illustrations, text, diagrams, and order of presentation were not reproduced, and no child or student face examples were used. Other sources are listed in each page's footer. All numbers are example values for explanation.

## Build and checks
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

Text · Ahn Sangsun (CEO, M-Robo Inc.) · Copyright in the character names, settings, and illustrations belongs to Ahn Sangsun.

---

<a id="zh"></a>

# 先画结构研究室 10 · 脸部基础篇 — 眼与手，数字与坐标

同一个脸部课题，由**作画老师**（观察·解剖）和**算盘宝**（向量·比例·分类·插值）用不同方法解决，再由**果蝇**在每一步根据实验结果判定。判定结果是老师 7 · 算盘宝 7 · 合作 6。

- 网站：https://adminmrobo.github.io/drawing_lab_10/index.zh.html （GitHub Pages，main 根目录）
- 模特：Haru（第 1 部） · 博士（第 2 部） · 西娅（第 3 部） · 柳英美·博士·师父（第 4 部） · 茉雅（第 5 部） · 评审团 X1·X2·X3

| 部 | 文件 | 步骤 |
|---|---|---|
| 1 情绪地图 | 01_emotion.html | 原因 · 六种基本情绪 · 情绪之轮 · 眉毛 |
| 2 骨骼与肌肉 | 02_muscle.html | 显露的骨骼 · 肌肉方向的合成 · 肌肉组合 · 固定点 |
| 3 定位线与角度 | 03_atari.html | 正面比例 · 球体与 sin · 俯视·仰视 · 侧面与背面 |
| 4 轮廓与年龄 | 04_shape_age.html | 轮廓两轴 · 第三条轴 · 下垂方向 · 年龄插值 |
| 5 Q版变形与性格 | 05_deform.html | 减少线条 · 夸张 · 作画顺序 · 错位 |
| 6 失败案例实验室 | 06_failure_lab.html | 诊断顺序 + 8 种失败 |
| 7 实战练习场 | practice/index.html | 情绪调节台 · 肌肉拉动 · 定位线操作台 · 年龄秤 |

## 语言

本系列可以阅读韩语原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。选择的语言会被浏览器记住。
- 自动切换：第一次进入韩语页面时，如果浏览器语言是支持的语言，就会跳转到该语言版。从翻译版地址进入则直接打开。
- 在地址末尾加上 `?lang=en` 这样的参数，就会直接以该语言打开。
- 语言版文件的形式是 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_10/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_10/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_10/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_10/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_10/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_10/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_10/index.vi.html) |
<!-- /i18n:langtable -->

## 原理与出处
只从 Studio Hard Deluxe 『デジタルツールで描く！感情があふれ出るキャラの表情の描き方』（マイナビ）第 1 章基础篇（p.16~44）中借用了原理。没有搬用书中的图画·文字·图表·编排顺序，也没有使用儿童·学生的脸部示例。其他出处见各页页脚。所有数字都是用于说明的示例值。

## 构建与检查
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

文 · Ahn Sangsun（M-Robo 公司 CEO） · 角色名称·设定·图画的著作权归 Ahn Sangsun 所有。

---

<a id="ja"></a>

# 構造から先に描く研究室 10 · 顔の基本編 — 目と手、数字と座標

同じ顔の課題を、**作画の先生**(観察・解剖)と**アバボット**(ベクトル・比率・分類・補間)がそれぞれ違う方法で解き、**ショウジョウバエ**が段階ごとに実験結果で判定します。判定結果は先生7 · アバボット7 · 合作6です。

- サイト：https://adminmrobo.github.io/drawing_lab_10/index.ja.html (GitHub Pages、mainルート)
- モデル：ハル(1部) · 博士(2部) · シア(3部) · ユ・ヨンミ・博士・師匠(4部) · モア(5部) · 評価団 X1・X2・X3

| 部 | ファイル | 段階 |
|---|---|---|
| 1 感情マップ | 01_emotion.html | 理由 · 基本感情6つ · 感情の輪 · 眉 |
| 2 骨と筋肉 | 02_muscle.html | 表に出る骨 · 筋肉の向きの合計 · 筋肉の組み合わせ · 固定点 |
| 3 アタリと角度 | 03_atari.html | 正面の比率 · 球とsin · 俯瞰・あおり · 横と後ろ |
| 4 輪郭と年齢 | 04_shape_age.html | 輪郭の2軸 · 3つ目の軸 · たるみの向き · 年齢の補間 |
| 5 デフォルメと性格 | 05_deform.html | 線を減らす · 誇張 · 描く順序 · 食い違い |
| 6 失敗事例の実験室 | 06_failure_lab.html | 診断の順序 + 失敗8種 |
| 7 実戦練習場 | practice/index.html | 感情チューナー · 筋肉ひっぱり · アタリ作業台 · 年齢てんびん |

## 言語

このシリーズは、韓国語の原本と6つの外国語版で読めます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版へ移ります。翻訳版のアドレスから入った場合は、そのまま開きます。
- アドレスの末尾に`?lang=en`のように付けると、その言語ですぐに開きます。
- 言語版のファイルは`名前.言語コード.html`の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐに見る |
|---|---|---|
| 한국어 | `index.html` | [すぐに見る](https://adminmrobo.github.io/drawing_lab_10/index.html) |
| English | `index.en.html` | [すぐに見る](https://adminmrobo.github.io/drawing_lab_10/index.en.html) |
| 中文 | `index.zh.html` | [すぐに見る](https://adminmrobo.github.io/drawing_lab_10/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐに見る](https://adminmrobo.github.io/drawing_lab_10/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐに見る](https://adminmrobo.github.io/drawing_lab_10/index.uz.html) |
| Русский | `index.ru.html` | [すぐに見る](https://adminmrobo.github.io/drawing_lab_10/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐに見る](https://adminmrobo.github.io/drawing_lab_10/index.vi.html) |
<!-- /i18n:langtable -->

## 原理と出典
スタジオ・ハードデラックス『デジタルツールで描く！感情があふれ出るキャラの表情の描き方』(マイナビ)第1章 基本編(p.16〜44)から原理だけを取り入れました。本の絵・文章・図・構成の順序は写しておらず、子ども・学生の顔の例は使っていません。そのほかの出典は各ページのフッターにあります。すべての数字は説明用の例示値です。

## ビルドと点検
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

文 · Ahn Sangsun (株式会社M-Robo 代表) · キャラクターの名前・設定・絵の著作権はAhn Sangsunにあります。

---

<a id="uz"></a>

# Avval tuzilma chizish laboratoriyasi 10 · Yuz asoslari — koʻz va qoʻl, sonlar va koordinatalar

Bir xil yuz vazifasini **Rassom ustoz** (kuzatish · anatomiya) va **AbaBot** (vektor · nisbat · tasniflash · interpolyatsiya) turlicha yechadi, **Meva pashshasi** esa har bir bosqichda tajriba natijasiga qarab hukm chiqaradi. Hukm natijasi: ustoz 7 · AbaBot 7 · hamkorlik 6.

- Sayt: https://adminmrobo.github.io/drawing_lab_10/index.uz.html (GitHub Pages, main ildizi)
- Modellar: Haru (1-qism) · Doktor (2-qism) · Sia (3-qism) · Yu Yongmi · Doktor · Murabbiy (4-qism) · Moa (5-qism) · Baholovchilar X1 · X2 · X3

| Qism | Fayllar | Bosqichlar |
|---|---|---|
| 1 Hissiyotlar xaritasi | 01_emotion.html | Sabab · olti asosiy hissiyot · hissiyotlar gʻildiragi · qoshlar |
| 2 Suyak va mushak | 02_muscle.html | Boʻrtib turuvchi suyaklar · mushak yoʻnalishlari yigʻindisi · mushaklar guruhi · qoʻzgʻalmas nuqtalar |
| 3 Atari va burchak | 03_atari.html | Old tomondan nisbatlar · shar va sin · yuqoridan va pastdan qarash · yon va orqa |
| 4 Yuz shakli va yosh | 04_shape_age.html | Yuz shaklining ikki oʻqi · uchinchi oʻq · osilish yoʻnalishi · yosh interpolyatsiyasi |
| 5 Deformatsiya va xarakter | 05_deform.html | Chiziqlarni kamaytirish · boʻrttirish · chizish tartibi · nomuvofiqlik |
| 6 Muvaffaqiyatsizliklar laboratoriyasi | 06_failure_lab.html | Tashxis tartibi + 8 xil muvaffaqiyatsizlik |
| 7 Amaliy mashgʻulot xonasi | practice/index.html | Hissiyot sozlash stoli · mushak tortish · atari ish stoli · yosh tarozisi |

## Tillar

Bu seriyani koreyscha asl nusxa va 6 ta xorijiy til versiyasida koʻrish mumkin.

- Tanlash usuli: ekranning eng yuqorisidagi menyudagi 🌐 til tanlash qutisidan yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi marta kirganingizda, brauzer tili qoʻllab-quvvatlanadigan til boʻlsa, oʻsha til versiyasiga oʻtiladi. Tarjima versiyasi manziliga kirsangiz, shundayligicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, darhol oʻsha tilda ochiladi.
- Til versiyasi fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Tillar | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_10/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_10/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_10/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_10/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_10/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_10/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/drawing_lab_10/index.vi.html) |
<!-- /i18n:langtable -->

## Tamoyillar va manbalar
Studio Hard Deluxe 『デジタルツールで描く！感情があふれ出るキャラの表情の描き方』(マイナビ) kitobining 1-bob asoslar qismidan (p.16~44) faqat tamoyillar olindi. Kitobdagi rasmlar, matnlar, sxemalar va tuzilish tartibi koʻchirilmadi, bolalar va oʻquvchilar yuzlari misollari ishlatilmadi. Boshqa manbalar har bir sahifaning pastki qismida keltirilgan. Barcha sonlar tushuntirish uchun misol qiymatlar.

## Yigʻish va tekshirish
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

Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · Qahramonlar nomi, sozlamalari va rasmlarining mualliflik huquqi Ahn Sangsunga tegishli.

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 10 · Основы лица — глаз и рука, числа и координаты

Одну и ту же задачу о лице по-разному решают **Учитель рисования** (наблюдение · анатомия) и **АбаБот** (векторы · пропорции · классификация · интерполяция), а **дрозофила** на каждом шаге выносит вердикт по результатам эксперимента. Итог: Учитель 7 · АбаБот 7 · совместно 6.

- Сайт: https://adminmrobo.github.io/drawing_lab_10/index.ru.html (GitHub Pages, корень main)
- Модели: Хару (часть 1) · Доктор (часть 2) · Сия (часть 3) · Ю Ёнми · Доктор · Наставник (часть 4) · Моа (часть 5) · жюри X1 · X2 · X3

| Часть | Файлы | Шаги |
|---|---|---|
| 1 Карта эмоций | 01_emotion.html | Причина · шесть базовых эмоций · колесо эмоций · брови |
| 2 Кости и мышцы | 02_muscle.html | Проступающие кости · сумма направлений мышц · группы мышц · неподвижные точки |
| 3 Атари и углы | 03_atari.html | Пропорции анфас · сфера и sin · вид сверху · вид снизу · профиль и вид сзади |
| 4 Контур и возраст | 04_shape_age.html | Две оси контура · третья ось · направление провисания · интерполяция возраста |
| 5 Деформе и характер | 05_deform.html | Сокращение линий · преувеличение · порядок рисования · рассогласование |
| 6 Лаборатория неудач | 06_failure_lab.html | Порядок диагностики + 8 неудач |
| 7 Практикум | practice/index.html | Пульт эмоций · тяга мышц · стол атари · весы возраста |

## Языки

Эту серию можно читать в корейском оригинале и в 6 переводах.

- Как выбрать: в поле выбора языка 🌐 в верхнем меню или на баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если зайти по адресу перевода, он открывается как есть.
- Если добавить в конец адреса, например, `?lang=en`, страница сразу откроется на этом языке.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Языки | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_10/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_10/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_10/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_10/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_10/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_10/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_10/index.vi.html) |
<!-- /i18n:langtable -->

## Принципы и источники
Из главы 1 «Основы» (с. 16–44) книги Studio Hard Deluxe «デジタルツールで描く！感情があふれ出るキャラの表情の描き方» (マイナビ) взяты только принципы. Рисунки, тексты, схемы и порядок изложения книги не переносились, примеры лиц детей и школьников не использовались. Прочие источники указаны в подвале каждой страницы. Все числа — примерные значения для объяснения.

## Сборка и проверка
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

Текст · Ahn Sangsun (генеральный директор M-Robo) · Авторские права на имена, образы и рисунки персонажей принадлежат Ahn Sangsun.

---

<a id="vi"></a>

# Phòng thí nghiệm Vẽ cấu trúc trước 10 · Gương mặt cơ bản — Mắt và tay, con số và tọa độ

Cùng một bài tập gương mặt được **Giáo viên vẽ** (quan sát · giải phẫu) và **AbaBot** (vectơ · tỉ lệ · phân loại · nội suy) giải theo cách khác nhau, và **Ruồi giấm** phán quyết bằng kết quả thí nghiệm ở mỗi bước. Kết quả phán quyết: Giáo viên 7 · AbaBot 7 · hợp tác 6.

- Trang web: https://adminmrobo.github.io/drawing_lab_10/index.vi.html (GitHub Pages, gốc main)
- Người mẫu: Haru (Phần 1) · Tiến sĩ (Phần 2) · Sia (Phần 3) · Yoo Young-mi · Tiến sĩ · Sư phụ (Phần 4) · Moa (Phần 5) · ban giám khảo X1 · X2 · X3

| Phần | Tệp | Các bước |
|---|---|---|
| 1 Bản đồ cảm xúc | 01_emotion.html | Lý do · sáu cảm xúc cơ bản · bánh xe cảm xúc · lông mày |
| 2 Xương và cơ | 02_muscle.html | Xương lộ ra · tổng hướng của các cơ · nhóm cơ · điểm cố định |
| 3 Atari và góc độ | 03_atari.html | Tỉ lệ chính diện · khối cầu và sin · góc nhìn từ trên · từ dưới · nghiêng và sau |
| 4 Khuôn mặt và tuổi | 04_shape_age.html | Hai trục khuôn mặt · trục thứ ba · hướng chảy xệ · nội suy tuổi |
| 5 Deform và tính cách | 05_deform.html | Giảm nét · cường điệu · thứ tự vẽ · độ vênh |
| 6 Phòng thí nghiệm ca thất bại | 06_failure_lab.html | Thứ tự chẩn đoán + 8 loại thất bại |
| 7 Sân tập thực chiến | practice/index.html | Bàn chỉnh cảm xúc · Kéo cơ · Bàn atari · Cân tuổi |

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản tiếng nước ngoài.

- Cách chọn: chọn ở hộp chọn ngôn ngữ 🌐 trên menu đầu màn hình hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Vào bằng địa chỉ bản dịch thì mở nguyên trang đó.
- Thêm `?lang=en` vào cuối địa chỉ thì sẽ mở ngay bằng ngôn ngữ đó.
- Tệp của từng bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_10/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_10/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_10/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_10/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_10/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_10/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_10/index.vi.html) |
<!-- /i18n:langtable -->

## Nguyên lý và nguồn
Chỉ lấy nguyên lý từ Chương 1 Cơ bản (tr.16–44) của cuốn 『デジタルツールで描く！感情があふれ出るキャラの表情の描き方』(マイナビ) của Studio Hard Deluxe. Không sao chép hình vẽ · câu chữ · sơ đồ · thứ tự trình bày của sách, và không dùng ví dụ gương mặt trẻ em · học sinh. Các nguồn khác nằm ở chân trang của từng trang. Mọi con số đều là giá trị ví dụ để minh họa.

## Xây dựng và kiểm tra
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

Bài viết · Ahn Sangsun (Giám đốc điều hành M-Robo) · Bản quyền tên · thiết lập · hình vẽ nhân vật thuộc về Ahn Sangsun.

## 구조 분해 페이지
완성 그림 6장을 구조로 분해해 겹쳐 보고, 프롬프트로 옮겨 다시 만드는 페이지: `structure.html` (`python3 build/structure_page.py`로 생성, `build.py`를 다시 돌린 뒤에는 이 파일도 다시 실행)
