// ============================================================
// 역할: 전체 화면 뼈대와 "주소 → 페이지" 연결표(라우팅)
//   Header(항상 위에) + 페이지 내용(주소에 따라 바뀜) + Footer(항상 아래에)
// ============================================================
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import TermStudy from './pages/TermStudy';
import Written from './pages/Written';
import Short from './pages/Short';
import Practical from './pages/Practical';
import Notes from './pages/Notes';
import Exam from './pages/Exam';
import ExamResult from './pages/ExamResult';
import WrongAnswer from './pages/WrongAnswer';
import Today from './pages/Today';
import NotFound from './pages/NotFound';

function App() {
  const { pathname } = useLocation();

  // 다른 페이지로 이동하면 화면 맨 위로 올리기
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/terms" element={<TermStudy />} />
          <Route path="/written" element={<Written />} />
          <Route path="/short" element={<Short />} />
          <Route path="/practical" element={<Practical />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/:noteId" element={<Notes />} />
          <Route path="/exam" element={<Exam />} />
          <Route path="/exam/result/:id" element={<ExamResult />} />
          <Route path="/wrong" element={<WrongAnswer />} />
          <Route path="/today" element={<Today />} />
          {/* 위 어느 주소에도 해당하지 않으면 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>Info Study · 정보처리기사 · 컴활 · 웹디자인기능사 학습 사이트</p>
        <p className="muted small">학습 기록은 이 브라우저(localStorage)에만 저장됩니다.</p>
        <div className="footer-meta">
          <p>
            <strong>2026년 시험 일정</strong>
            <span className="muted"> · 한국산업인력공단 큐넷 종목 정보</span>
          </p>
          <ul>
            <li>1회 — 필기 1.30~3.3, 실기 필답 4.18, 최종 발표 6.12</li>
            <li>2회 — 필기 5.9~5.29, 실기 필답 7.19, 최종 발표 9.11</li>
            <li>3회 — 필기 8.7~9.1, 실기 필답 10.25, 최종 발표 12.18</li>
          </ul>
          <p className="muted small">
            필기 합격은 과목당 40점 이상·평균 60점 이상, 실기는 100점 만점에 60점 이상입니다. 2027년 회차 날짜는 큐넷 공고 전이라 여기 적지 않았습니다.
          </p>
          <p className="muted small">
            출제 범위는 큐넷 자료실의 정보처리기사 출제기준(2026.1.1~2026.12.31)을 따릅니다. 필기는 소프트웨어 설계·소프트웨어 개발·데이터베이스 구축·프로그래밍 언어 활용·정보시스템 구축관리, 실기는 정보처리 실무(필답형)입니다.
          </p>
          <p className="footer-links">
            <a href="https://www.q-net.or.kr/crf005.do?id=crf00503s02&jmCd=1320" target="_blank" rel="noreferrer">
              큐넷 시험 일정
            </a>
            <a href="https://www.q-net.or.kr/cst006.do?id=cst00602&code=1202" target="_blank" rel="noreferrer">
              큐넷 출제기준
            </a>
            <span>내용 업데이트 2026-12-30</span>
          </p>
          <p className="muted small">
            컴퓨터활용능력은 대한상공회의소 상시시험이고, 웹디자인기능사(웹디자인개발기능사)는 한국산업인력공단 큐넷 종목입니다. 일정은 접수 전에 각 시행처 공지를 확인하세요.
          </p>
          <p className="footer-links">
            <a href="https://license.korcham.net" target="_blank" rel="noreferrer">
              대한상공회의소 자격평가
            </a>
            <a href="https://www.q-net.or.kr" target="_blank" rel="noreferrer">
              큐넷
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
