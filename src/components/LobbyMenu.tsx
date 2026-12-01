import { LobbySection } from '../data/resumeData';

interface PrimaryMenuItem {
  id: LobbySection;
  label: string;
}

interface SecondaryMenuItem {
  label: string;
  action: 'CONTACT' | 'PDF' | 'TROUBLESHOOTING' | 'PROFILE';
}

export const PRIMARY_LOBBY_MENU: PrimaryMenuItem[] = [
  { id: 'PROJECTS', label: 'PROJECTS' },
  { id: 'ABOUT ME', label: 'ABOUT ME' },
  { id: 'TECH STACK', label: 'TECH STACK' },
  { id: 'EXPERIENCE', label: 'EXPERIENCE' },
];

const SECONDARY_LOBBY_MENU: SecondaryMenuItem[] = [
  { label: 'CONTACT', action: 'CONTACT' },
  { label: 'CAREER PROFILE', action: 'PDF' },
  { label: 'TROUBLESHOOTING', action: 'TROUBLESHOOTING' },
  { label: 'PLAYER CARD', action: 'PROFILE' },
];

interface LobbyMenuProps {
  activeSection: LobbySection | null;
  onSelectSection: (section: LobbySection) => void;
  onPrintResume: () => void;
  onOpenProfileModal: () => void;
}

/**
 * 오버워치 2 메인 로비 좌측 2단 계층 메뉴.
 * - 상단 대형 4개(PRIMARY_LOBBY_MENU): 주요 정보 패널 전환
 * - 하단 소형 4개(SECONDARY_LOBBY_MENU): 연락처·PDF 인쇄·트러블슈팅·플레이어 카드 바로가기
 */
export function LobbyMenu({
  activeSection,
  onSelectSection,
  onPrintResume,
  onOpenProfileModal,
}: LobbyMenuProps) {
  // 보조 메뉴는 패널 이동 외에 PDF 인쇄·프로필 팝업 등 별도 액션을 함께 라우팅
  const handleSecondary = (action: SecondaryMenuItem['action']) => {
    if (action === 'CONTACT') onSelectSection('CONTACT');
    else if (action === 'PDF') onPrintResume();
    else if (action === 'TROUBLESHOOTING') onSelectSection('PROJECTS');
    else if (action === 'PROFILE') onOpenProfileModal();
  };

  return (
    <nav aria-label="오버워치 로비 메인 메뉴" className="relative z-20 flex flex-col items-start">
      {/* 대형 화이트 이탤릭 메인 메뉴 4개 */}
      <ul className="flex flex-col gap-1 sm:gap-1.5">
        {PRIMARY_LOBBY_MENU.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectSection(item.id)}
                aria-expanded={isActive}
                className={`group relative flex min-h-[44px] items-center py-0.5 text-left transition-transform duration-200 ease-out will-change-transform ${
                  isActive
                    ? 'translate-x-4'
                    : 'hover:translate-x-4 focus-visible:translate-x-4'
                }`}
              >
                {/* 호버/활성 좌측 오렌지 바 */}
                <span
                  aria-hidden="true"
                  className={`ow-skew absolute -left-3.5 top-1/2 w-1.5 -translate-y-1/2 bg-[#F99E1A] transition-all duration-200 ${
                    isActive
                      ? 'h-[78%] opacity-100 shadow-[0_0_12px_rgba(249,158,26,0.85)]'
                      : 'h-0 opacity-0 group-hover:h-[75%] group-hover:opacity-100'
                  }`}
                />
                <span
                  className={`font-ow text-4xl font-extrabold italic leading-none tracking-wide uppercase drop-shadow-[0_3px_12px_rgba(0,0,0,0.72)] transition-all duration-200 sm:text-5xl lg:text-[3.35rem] ${
                    isActive
                      ? 'text-[#F99E1A]'
                      : 'text-white group-hover:scale-[1.04] group-hover:text-[#FFF3DF]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* 하단 소형 서브 메뉴 4개 (SOCIAL / CAREER PROFILE / CHALLENGES / PROGRESSION 스타일) */}
      <ul className="mt-5 flex flex-col gap-1.5 pl-0.5">
        {SECONDARY_LOBBY_MENU.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => handleSecondary(item.action)}
              className="group flex min-h-[30px] items-center text-left transition-transform duration-150 ease-out hover:translate-x-2.5 focus-visible:translate-x-2.5"
            >
              <span className="font-hud text-sm font-bold tracking-[0.08em] text-white/90 uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] transition-colors group-hover:text-[#F99E1A] sm:text-[15px]">
                {item.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
