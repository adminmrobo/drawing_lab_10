구조 먼저 그리기 연구실 10 · 얼굴 기본편 — GPT 이미지 API 작업 꾸러미 (59장)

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
