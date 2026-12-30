# 08 HTML 핵심

08 HTML 핵심
  HTML5 문서 선언: \<!DOCTYPE html> , 문자 인코딩은 \<meta charset="UTF-8"> .
  시맨틱 태그: header, nav, main, section, article, aside, footer . 의미 있는 구조는 접근성·SEO에 유리.
태그                     용도
h1~h6                  제목 위계. h1은 페이지당 하나가 원칙
p / br / hr            문단 / 줄바꿈 / 수평선
a href                 하이퍼링크. target="_blank"는 새 창
img src alt            이미지. alt는 대체 텍스트(접근성 필수)
ul / ol / li           순서 없는 목록 / 순서 있는 목록 / 항목
table tr th td         표 / 행 / 머리글 셀 / 데이터 셀
form input button      입력 양식. type=text·password·checkbox·radio·submit
div / span             블록 / 인라인 범용 컨테이너
strong / em            강한 강조 / 강조 (의미 부여)
  블록 요소: 한 줄 전체 차지(div, p, h1). 인라인 요소: 내용만큼만 차지(span, a, img).
  속성: id 는 문서 내 유일, class 는 재사용 가능. 이 구분은 단골 문제.
  주석은 \<!-- --> . 특수문자: &nbsp; 공백, &lt; \<, &gt; >, &amp; &.
  HTML5 멀티미디어: video, audio, canvas (그림 그리기), svg 내장 가능.
  함정
  종료 태그가 없는 빈 요소: br, hr, img, input, meta, link. 보기에 섞여 나옵니다.

---
