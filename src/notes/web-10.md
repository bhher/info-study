# 09 CSS 핵심

09 CSS 핵심
   적용 방법: 인라인(style 속성), 내부 스타일시트(style 태그), 외부 스타일시트(.css 연결)가 유지보수에 가장 좋음.
   선택자: 태그 p , 클래스 .box , 아이디 #header , 자손 div p , 자식 div > p , 가상 클래스 a:hover .
   우선순위: 인라인 > 아이디 > 클래스 > 태그. 같은 순위면 나중에 쓴 것이 이긴다.
박스 모델
모든 요소는 content → padding(안쪽 여백) → border(테두리) → margin(바깥 여백) 순서의 상자입니다. box-
sizing: border-box 로 두면 너비에 padding·border가 포함되어 계산이 쉽습니다.
 속성                        요점
 color / background        글자색 / 배경색·배경 이미지
 font-size, font-weight    글자 크기, 굵기. 단위 px·em·rem·%
 text-align, line-height   정렬, 행간
 display                   block·inline·inline-block·none·flex·grid
 position                  static·relative·absolute·fixed·sticky
 float / clear             띄우기 / float 해제 (옛 레이아웃 방식)
 z-index                   겹침 순서. position이 있어야 동작
 overflow                  넘친 내용 처리: hidden·scroll·auto
   Flexbox: 1차원(가로 또는 세로) 정렬. justify-content 주축, align-items 교차축.
   Grid: 2차원(행·열 동시) 레이아웃.
   단위: px 고정, % 부모 기준, em 부모 글자 기준, rem 루트(html) 기준, vw·vh 화면 기준.
   미디어 쿼리: @media (max-width: 768px) 처럼 화면 크기에 따라 스타일 변경 - 반응형의 핵심.
  암기
  padding은 안, margin은 밖. absolute는 가장 가까운 position 지정 조상 기준, fixed는 화면 기준.

---
