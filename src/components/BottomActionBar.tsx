interface BottomActionBarProps {
  hasOpenOverlay: boolean;
  onResetLobby: () => void;
  onOpenTechStack: () => void;
  onOpenContact: () => void;
  onPrintResume: () => void;
}

/**
 * 첨부한 오버워치 2 메인 로비 최하단 HUD 바 1:1 스타일.
 * 좌측: [ENTER] CONTACT · [F1] HERO INFO
 * 우측: PDF RESUME · [ESC] MENU
 */
export function BottomActionBar({
  hasOpenOverlay,
  onResetLobby,
  onOpenTechStack,
  onOpenContact,
  onPrintResume,
}: BottomActionBarProps) {
  return (
    <footer className="relative z-40 w-full bg-gradient-to-t from-black/55 via-black/25 to-transparent px-4 py-3 text-white sm:px-8 lg:px-10 lg:py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* 좌측 하단: [ENTER] CONTACT / [F1] TECH STACK */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex min-h-[34px] items-center gap-2 text-xs font-bold tracking-wider text-white/90 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] transition-colors hover:text-[#F99E1A]"
          >
            <kbd className="rounded-[2px] border border-white/60 bg-black/35 px-1.5 py-0.5 font-hud text-[10px] font-bold text-white backdrop-blur-xs">
              ENTER
            </kbd>
            <span className="font-hud">CONTACT</span>
          </button>

          <button
            type="button"
            onClick={onOpenTechStack}
            className="inline-flex min-h-[34px] items-center gap-2 text-xs font-bold tracking-wider text-white/90 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] transition-colors hover:text-[#00C3FF]"
          >
            <kbd className="rounded-[2px] border border-[#00C3FF]/75 bg-black/35 px-1.5 py-0.5 font-hud text-[10px] font-bold text-[#7CE7FF] backdrop-blur-xs">
              F1
            </kbd>
            <span className="font-hud">HERO INFO</span>
          </button>
        </div>

        {/* 우측 하단: PDF RESUME / [ESC] MENU */}
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onPrintResume}
            className="inline-flex min-h-[34px] items-center font-hud text-xs font-bold tracking-wider text-white/90 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] transition-colors hover:text-[#F99E1A]"
          >
            PDF RESUME
          </button>

          <button
            type="button"
            onClick={onResetLobby}
            className="inline-flex min-h-[34px] items-center gap-2 text-xs font-bold tracking-wider text-white/90 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] transition-colors hover:text-[#F99E1A]"
          >
            <kbd className="rounded-[2px] border border-white/60 bg-black/35 px-1.5 py-0.5 font-hud text-[10px] font-bold text-white backdrop-blur-xs">
              ESC
            </kbd>
            <span className="font-hud">{hasOpenOverlay ? 'BACK' : 'MENU'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
