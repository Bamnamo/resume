import { useCallback, useEffect, useState } from 'react';
import { BottomActionBar } from './components/BottomActionBar';
import { LobbyMenu, PRIMARY_LOBBY_MENU } from './components/LobbyMenu';
import { LobbyOverlayPanel } from './components/LobbyOverlayPanel';
import { PlayerProfileBadge, PlayerQuickModal } from './components/PlayerProfileBadge';
import { PrintResumeDocument } from './components/PrintResumeDocument';
import { LobbySection } from './data/resumeData';

/**
 * 오버워치 2 메인 로비 UI 스타일 포트폴리오 루트 컴포넌트.
 *
 * 전체 화면 흐름:
 * 1. 기본 상태에서는 풀-블리드 배경 + 좌측 2단 로비 메뉴 + 우상단 플레이어 배지 + 하단 단축키 바만 노출
 * 2. 메뉴 선택(또는 F1/Enter/1~4 단축키) 시 배경을 딤·블러 처리하고 우측 슬라이드-인 <dialog> 패널 오픈
 * 3. 우상단 배지 클릭 시 퀵 프로필/PDF 인쇄 모달 오픈, 인쇄 시 PrintResumeDocument로 화이트 A4 전환
 */
export function App() {
  // activeSection과 isProfileModalOpen은 상호 배타적으로 열리도록 핸들러에서 서로를 초기화
  const [activeSection, setActiveSection] = useState<LobbySection | null>(null);
  const [focusedProjectId, setFocusedProjectId] = useState<string | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const handlePrintResume = useCallback(() => {
    window.print();
  }, []);

  // 이미 열려 있는 메뉴를 다시 누르면 로비로 복귀(토글 동작)
  const handleSelectSection = useCallback((section: LobbySection) => {
    setIsProfileModalOpen(false);
    setFocusedProjectId(null);
    setActiveSection((prev) => (prev === section ? null : section));
  }, []);

  const handleResetLobby = useCallback(() => {
    setActiveSection(null);
    setFocusedProjectId(null);
    setIsProfileModalOpen(false);
  }, []);

  const handleToggleTechStack = useCallback(() => {
    setIsProfileModalOpen(false);
    setFocusedProjectId(null);
    setActiveSection((prev) => (prev === 'TECH STACK' ? null : 'TECH STACK'));
  }, []);

  // 글로벌 게임 단축키 바인딩: [F1] 영웅 스킬 설명창, [ESC] 로비 복귀, [ENTER] 연락처, [1~4] 메인 메뉴
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // 폼 입력 요소나 버튼에 포커스가 있을 때는 기본 Enter 클릭/입력 동작을 방해하지 않도록 예외 처리
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') {
        if (event.key !== 'Escape' && event.key !== 'F1') return;
      }

      if (event.key === 'F1') {
        event.preventDefault(); // 브라우저 기본 도움말 창 차단
        handleToggleTechStack();
        return;
      }

      if (event.key === 'Escape') {
        if (isProfileModalOpen || activeSection) {
          event.preventDefault();
          handleResetLobby();
        }
        return;
      }

      if (event.key === 'Enter' && !activeSection && !isProfileModalOpen) {
        // 한글 등 IME 조합 확정 중(isComposing / Safari keyCode 229)에 단축키가 오발동하는 것을 방지
        if (event.isComposing || event.keyCode === 229) return;
        event.preventDefault();
        setActiveSection('CONTACT');
        return;
      }

      // 조합키(Cmd/Ctrl/Alt) 없이 숫자 1~4 입력 시 해당 메인 메뉴로 즉시 이동
      if (!event.metaKey && !event.ctrlKey && !event.altKey) {
        const idx = Number(event.key) - 1;
        if (idx >= 0 && idx < PRIMARY_LOBBY_MENU.length) {
          setIsProfileModalOpen(false);
          setFocusedProjectId(null);
          setActiveSection(PRIMARY_LOBBY_MENU[idx].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, isProfileModalOpen, handleResetLobby, handleToggleTechStack]);

  const hasOpenOverlay = activeSection !== null || isProfileModalOpen;

  return (
    <>
      <div className="no-print relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#151822] text-white lg:h-screen lg:overflow-hidden">
        {/* 풀-블리드 오버워치 키아트 배경 (중앙 3D 모델링 제거) */}
        <div
          className={`pointer-events-none absolute inset-0 transition-all duration-300 ${
            hasOpenOverlay ? 'scale-[1.02] brightness-75 blur-[4px]' : 'scale-100 brightness-100'
          }`}
          aria-hidden="true"
        >
          <img
            src="./lobby-bg.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[64%_center]"
          />
          {/* 좌측 메뉴 가독성용 자연스러운 비네팅 그라데이션 */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#111521]/82 via-[#111521]/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
        </div>

        {/* 최상단 바: 좌측 버전 + PORTFOLIO 타이틀, 우측 컴팩트 플레이어 바 */}
        <header className="relative z-20 flex w-full flex-wrap items-start justify-between gap-4 px-4 pt-3 sm:px-8 sm:pt-4 lg:px-10 lg:pt-5">
          <div className="flex flex-col">
            <span className="font-hud text-[10px] font-medium tracking-wider text-white/65">
              5.0.0 - BAMNAMO
            </span>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-ow text-2xl font-extrabold tracking-[0.14em] text-white uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:text-3xl">
                PORTFOLIO
              </span>
            </div>
          </div>

          <PlayerProfileBadge
            onClick={() => setIsProfileModalOpen(true)}
            onPrintResume={handlePrintResume}
          />
        </header>

        {/* 메인 영역: 좌측 오버워치 2단 계층 메뉴만 깔끔히 배치 */}
        <main className="relative z-10 flex flex-1 items-center px-4 py-8 sm:px-8 lg:px-10 lg:py-0">
          <LobbyMenu
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            onPrintResume={handlePrintResume}
            onOpenProfileModal={() => setIsProfileModalOpen(true)}
          />
        </main>

        {/* 최하단 초슬림 게임 단축키 바 */}
        <BottomActionBar
          hasOpenOverlay={hasOpenOverlay}
          onResetLobby={handleResetLobby}
          onOpenTechStack={handleToggleTechStack}
          onOpenContact={() => handleSelectSection('CONTACT')}
          onPrintResume={handlePrintResume}
        />
      </div>

      {/* 슬라이드-인 서브 패널 */}
      {activeSection && (
        <LobbyOverlayPanel
          section={activeSection}
          focusedProjectId={focusedProjectId}
          onClose={handleResetLobby}
          onPrintResume={handlePrintResume}
        />
      )}

      {/* 우상단 플레이어 배지 퀵 모달 */}
      <PlayerQuickModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onPrintResume={handlePrintResume}
        onOpenAbout={() => {
          setIsProfileModalOpen(false);
          setActiveSection('ABOUT ME');
        }}
      />

      {/* @media print 화이트 A4 이력서 */}
      <PrintResumeDocument />
    </>
  );
}

export default App;
