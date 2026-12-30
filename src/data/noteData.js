// ============================================================
// 역할: 요약노트 목록 (본문은 src/notes/아이디.md 파일)
//   - id      : 파일 이름 (예: ch01 → src/notes/ch01.md)
//   - title   : 제목
//   - group   : 묶음 이름
//   - summary : 한 줄 소개
// 정보처리기사 노트는 scripts/buildData.mjs 가 만들고,
// 컴활·웹디자인 노트는 src/data/certNotes.js 에서 이어 붙입니다.
// ============================================================
import { CERT_GROUPS, CERT_NOTES } from './certNotes.js';

export const NOTE_LIST = [
  {"id":"ch01","title":"01 요구사항 확인","group":"실기 단원별 정리","summary":"NCS·교재에서 통상 「Ⅰ. 요구사항 확인」 또는 1장 요구사항 확인으로 묶이는 범위입니다. 실기(필답형·단답형)에서는 용어·특징·절차·산출물을 짧게 쓰는 형태가","length":3293},
  {"id":"ch02","title":"02 화면 설계","group":"실기 단원별 정리","summary":"NCS·교재에서 통상 「Ⅱ. 화면설계」 또는 2장 화면설계로 묶이는 범위입니다. 실기에서는 UI/UX 용어, 산출물 구분(와이어프레임·목업·프로토타입·스토리보드)","length":4450},
  {"id":"ch03","title":"03 데이터 입출력 구현","group":"실기 단원별 정리","summary":"NCS·교재에서 통상 「Ⅲ. 데이터 입출력 구현」 또는 3장 데이터 입출력 구현으로 묶이는 범위입니다. 실기에서는 SQL 문법, 트랜잭션·ACID, JOIN·서브","length":4629},
  {"id":"ch04","title":"04 통합 구현","group":"실기 단원별 정리","summary":"NCS·교재에서 통상 「Ⅳ. 통합구현」 또는 4장 통합구현으로 묶이는 범위입니다. 실기에서는 시스템·모듈 간 연계 방식, EAI·ESB, 웹 서비스(SOAP·RE","length":4741},
  {"id":"ch05","title":"05 인터페이스 구현","group":"실기 단원별 정리","summary":"NCS·교재에서 통상 「Ⅴ. 인터페이스 구현」 또는 5장 인터페이스 구현으로 묶이는 범위입니다. 4장 통합구현이 연계 방식·아키텍처·표준(SOAP·REST·EAI","length":3771},
  {"id":"ch06","title":"06 서버 프로그램 구현","group":"실기 단원별 정리","summary":"NCS·교재에서 통상 「Ⅵ. 서버 프로그램 구현」 또는 6장 서버 프로그램 구현으로 묶이는 범위입니다. 5장 인터페이스 구현이 연계 모듈·검증·테스트에 가깝다면,","length":6812},
  {"id":"ch07","title":"07 프로그래밍 언어 활용","group":"실기 단원별 정리","summary":"NCS·교재에서 통상 「Ⅶ. 프로그래밍 언어 활용」 또는 7장 프로그래밍 언어 활용으로 묶이는 범위입니다. 실기 코드 문제는 주로 Java 또는 C가 출제되고, ","length":4777},
  {"id":"ch08","title":"08 SQL 응용","group":"실기 단원별 정리","summary":"NCS·교재에서 통상 「Ⅷ. SQL 응용」 또는 8장 SQL 응용으로 묶이는 범위입니다. 실기에서는 SELECT 결과(튜플 수), 빈칸 SQL 키워드, JOIN·","length":4709},
  {"id":"ch09","title":"09 소프트웨어 개발 보안 구축","group":"실기 단원별 정리","summary":"실기에서 “소프트웨어 개발 보안 구축/시큐어코딩”은 보통 소스코드 보안 약점(총 47개)을 7개 분류로 묶어 단답·서술로 출제됩니다. 아래는 시험용으로 개념 → ","length":3406},
  {"id":"ch10","title":"10 애플리케이션 테스트 관리","group":"실기 단원별 정리","summary":"실기·서술형에서 결함(Error–Defect–Failure), 커버리지, 코드 품질·리팩토링, 성능 테스트·분석, 결함 관리(우선순위·심각도·분류·분석)가 자주 ","length":4328},
  {"id":"ch11","title":"11 응용 SW 기초 기술 활용","group":"실기 단원별 정리","summary":"실기·서술형에서 운영체제(OS) 개념·특징, 쉘·커널, Windows·Unix/Linux 계열 OS, 명령어, 파일 퍼미션(chmod), 메모리 관리(반입·배치·","length":5229},
  {"id":"sql1","title":"SQL 기출 정리 (2020~2024)","group":"SQL","summary":"안녕하세요.","length":13183},
  {"id":"sql2","title":"SQL 응용 정리","group":"SQL","summary":"CREATE TABLE STUDENT (","length":4931},
  ...CERT_NOTES,
];

export const NOTE_GROUPS = ["실기 단원별 정리","SQL", ...CERT_GROUPS];

// 홈 카드나 예전 주소로 들어와도 실제 노트 id로 연결합니다.
export const NOTE_ALIASES = {
  "computer-1": "com1-01",
  "computer-2": "com2-01",
  "web-design": "web-01",
  com1: "com1-01",
  com2: "com2-01",
  web: "web-01",
};

