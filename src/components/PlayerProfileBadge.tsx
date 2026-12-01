import { useEffect, useRef } from 'react';
import { Award, FileDown, Github, Mail, MapPin, ShieldCheck, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { NativeDialog } from './NativeDialog';

interface PlayerProfileBadgeProps {
  onClick: () => void;
  onPrintResume: () => void;
}

/**
 * 첨부한 오버워치 2 우측 상단 플레이어 배지 바 1:1 재현:
 * [다크 아바타] [밝은 네임카드: BAMNAMO / FRONTEND] [화이트 소셜(GitHub) 버튼] [오렌지 훈장(PDF/프로필) 버튼]
 */
export function PlayerProfileBadge({ onClick, onPrintResume }: PlayerProfileBadgeProps) {
  const { profile } = resumeData;

  return (
    <div className="relative z-20 flex items-stretch gap-1 shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
      {/* 메인 네임카드 버튼 */}
      <button
        type="button"
        onClick={onClick}
        aria-label="플레이어 프로필 및 이력서 다운로드 열기"
        className="group flex h-11 items-stretch overflow-hidden bg-[#ECE6DA] text-left transition-all hover:brightness-105"
      >
        {/* 좌측 다크 아이콘 블록 */}
        <span className="flex w-11 shrink-0 items-center justify-center bg-[#181B22] font-ow text-lg font-extrabold italic text-white">
          PS
        </span>

        {/* 밝은 네임카드 영역 */}
        <span className="relative flex min-w-[138px] flex-col justify-center bg-gradient-to-r from-[#F4F0E8] via-[#EBE5D9] to-[#DDD5C7] px-3 py-1 sm:min-w-[170px]">
          <span className="font-hud text-xs font-extrabold leading-none tracking-wider text-[#1E2430] uppercase">
            {profile.nickname}
          </span>
          <span className="mt-1 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            <span className="font-hud text-[9px] font-bold tracking-wider text-[#475569] uppercase">
              {profile.name} · {profile.level}
            </span>
          </span>
        </span>
      </button>

      {/* 화이트 소셜(GitHub) 사각형 버튼 */}
      <a
        href={profile.githubUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub 프로필 열기"
        title="GitHub"
        className="flex h-11 w-11 items-center justify-center bg-white/95 text-[#1E2430] transition-colors hover:bg-[#00C3FF] hover:text-white"
      >
        <Github className="h-4 w-4" aria-hidden="true" />
      </a>

      {/* 오렌지 훈장(PDF 이력서) 사각형 버튼 */}
      <button
        type="button"
        onClick={onPrintResume}
        aria-label="이력서 PDF 인쇄"
        title="이력서 PDF 인쇄"
        className="flex h-11 w-11 items-center justify-center bg-[#F99E1A] text-white transition-colors hover:bg-[#ffae38]"
      >
        <Award className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

interface PlayerQuickModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPrintResume: () => void;
  onOpenAbout: () => void;
}

/**
 * 우상단 플레이어 배지 클릭 시 열리는 자기소개 + 이력서 PDF 인쇄/다운로드 팝업.
 */
export function PlayerQuickModal({
  isOpen,
  onClose,
  onPrintResume,
  onOpenAbout,
}: PlayerQuickModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  const { profile, coreStats } = resumeData;

  return (
    <NativeDialog
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy="player-quick-modal-title"
      className="m-auto w-[calc(100vw-32px)] max-w-lg bg-transparent p-0"
    >
      <div className="ow-cut relative w-full border border-[#1E2430]/15 bg-white text-[#1E2430] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#1E2430]/10 bg-[#1E2430] px-6 py-4 text-white">
          <div>
            <p className="font-hud text-[11px] font-bold tracking-[0.18em] text-[#00C3FF] uppercase">
              PLAYER CARD // {profile.status}
            </p>
            <h2
              id="player-quick-modal-title"
              className="mt-1 font-ow text-2xl font-extrabold italic tracking-wide uppercase"
            >
              {profile.name} <span className="text-[#F99E1A]">({profile.nickname})</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-300">
              {profile.lobbyTitle} · {profile.experienceSummary}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="프로필 창 닫기"
            className="flex h-10 w-10 items-center justify-center border border-white/15 bg-white/10 text-white transition-colors hover:border-[#F99E1A] hover:bg-[#F99E1A] hover:text-[#1E2430]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-sm leading-relaxed text-[#334155]">{profile.headline}</p>

          <div className="grid grid-cols-2 gap-2.5">
            {coreStats.map((stat) => (
              <div
                key={stat.id}
                className="border border-[#1E2430]/10 bg-[#F4F7FB] px-3.5 py-2.5"
              >
                <p className="text-[11px] font-medium text-[#556275]">{stat.label}</p>
                <p className="mt-0.5 font-ow text-2xl font-extrabold italic text-[#1E2430] tabular-nums">
                  <span className={stat.accent === 'orange' ? 'text-[#E58A00]' : 'text-[#0088BB]'}>
                    {stat.value}
                  </span>{' '}
                  {stat.unit && (
                    <span className="font-sans text-xs font-semibold not-italic text-[#556275]">
                      {stat.unit}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#1E2430]/10 pt-3 text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#F99E1A]" />
              {profile.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#00A3D9]" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              즉시 협의 가능
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                setTimeout(onPrintResume, 80);
              }}
              className="ow-skew flex min-h-[44px] flex-1 items-center justify-center bg-[#F99E1A] px-4 text-sm font-bold text-[#1E2430] shadow-sm transition-colors hover:bg-[#ffae38]"
            >
              <span className="ow-unskew inline-flex items-center gap-2">
                <FileDown className="h-4 w-4" />
                <span>이력서 PDF 인쇄 / 저장</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAbout();
              }}
              className="ow-skew flex min-h-[44px] items-center justify-center border border-[#1E2430]/20 bg-[#1E2430] px-4 text-sm font-bold text-white transition-colors hover:border-[#00C3FF] hover:text-[#00C3FF]"
            >
              <span className="ow-unskew">상세 프로필 보기</span>
            </button>
          </div>
        </div>
      </div>
    </NativeDialog>
  );
}
