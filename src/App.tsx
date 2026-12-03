import { useCallback, useEffect, useState } from 'react';
import { BottomActionBar } from './components/BottomActionBar';
import { HeroTypography } from './components/HeroTypography';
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
      <div className="no-print relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#141518] text-white lg:h-screen lg:overflow-hidden">
        {/* decocode.cz 스타일 매트 다크 배경 + 우측 은은한 기하학 원호 라인 */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -right-[18%] -top-[22%] h-[92vh] w-[92vh] rounded-full border border-white/[0.06]" />
          <div className="absolute right-[6%] bottom-[-28%] h-[64vh] w-[64vh] rounded-full border border-[#F99E1A]/10" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>

        {/* 최상단 바: 좌측 버전 + PORTFOLIO 타이틀, 우측 컴팩트 플레이어 바 */}
        <header className="relative z-20 flex w-full flex-wrap items-start justify-between gap-4 px-4 pt-3 sm:px-8 sm:pt-4 lg:px-10 lg:pt-5">
          <div className="flex flex-col">
            <span className="font-hud text-[10px] font-medium tracking-wider text-white/65">
              5.0.0 - BAMNAMO
            </span>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-ow text-2xl font-extrabold tracking-[0.14em] text-white uppercase sm:text-3xl">
                PORTFOLIO
              </span>
            </div>
          </div>

          <PlayerProfileBadge
            onClick={() => setIsProfileModalOpen(true)}
            onPrintResume={handlePrintResume}
          />
        </header>

        {/* 메인 영역: 좌측 오버워치 메뉴 유지 + 우측 decocode.cz 스타일 타이포그래피 */}
        <main className="relative z-10 mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 items-center gap-10 px-4 py-8 sm:px-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-8 lg:px-10 lg:py-0">
          <div className="order-2 lg:order-1">
            <LobbyMenu
              activeSection={activeSection}
              onSelectSection={handleSelectSection}
              onPrintResume={handlePrintResume}
              onOpenProfileModal={() => setIsProfileModalOpen(true)}
            />
          </div>

          <div className="order-1 lg:order-2">
            <HeroTypography
              dimmed={hasOpenOverlay}
              onSelectSection={handleSelectSection}
            />
          </div>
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
