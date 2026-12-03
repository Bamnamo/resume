import { ArrowUpRight } from 'lucide-react';
import { LobbySection } from '../data/resumeData';

interface HeroTypographyProps {
  dimmed: boolean;
  onSelectSection: (section: LobbySection) => void;
}

/**
 * decocode.cz 메인 히어로 스타일의 우측 타이포그래피 스테이지.
 * 좌측 오버워치 로비 메뉴와 겹치지 않도록 우측 영역에 거대한 3단 엇갈림(Staggered) 디스플레이 폰트와
 * 1px 오렌지 헤어라인, 기울어진 모노 스티커 배지를 배치한다.
 */
export function HeroTypography({ dimmed, onSelectSection }: HeroTypographyProps) {
  return (
    <section
      aria-label="메인 타이포그래피 소개"
      className={`relative flex w-full flex-col justify-center transition-all duration-300 lg:pl-8 xl:pl-14 ${
        dimmed ? 'pointer-events-none scale-[0.98] opacity-35 blur-[4px]' : 'opacity-100'
      }`}
    >
      {/* 상단 모노스페이스 메타 라인 */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#F99E1A] uppercase">
          FRONTEND ENGINEER &amp; UI PUBLISHER
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-white/50 uppercase">
          2026 &nbsp; SEOUL / 5 YEARS EXP
        </span>
      </div>

      {/* 메인 3단 엇갈림 디스플레이 타이포그래피 + 기울어진 스티커 배지 */}
      <div className="relative">
        {/* 우측 상단 살짝 기울어진 모노 배지 (decocode "NOT A TEMPLATE." 위치감) */}
        <div className="mb-4 inline-block sm:mb-0 sm:absolute sm:right-2 sm:top-2 lg:right-4 lg:top-3">
          <span className="inline-block rotate-[5deg] bg-[#D9F93E] px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.08em] text-[#111318] uppercase shadow-sm">
            LOADING -60% · ERRORS 0
          </span>
        </div>

        <h1 className="font-ow font-extrabold uppercase leading-[0.88] tracking-[-0.02em] select-none">
          <span className="block text-[clamp(3.2rem,7.2vw,6.8rem)] text-white">
            BUILT FOR
          </span>

          <span className="mt-1 flex items-center gap-4 pl-[10%] sm:pl-[16%] lg:pl-[18%]">
            <span className="text-[clamp(3.2rem,7.2vw,6.8rem)] text-[#F99E1A]">
              SPEED
            </span>
            <span
              className="hidden h-px flex-1 bg-[#F99E1A]/80 sm:block"
              aria-hidden="true"
            />
          </span>

          <span className="mt-1 block text-[clamp(3.2rem,7.2vw,6.8rem)] text-white">
            &amp; CRAFT<span className="text-[#D9F93E]">.</span>
          </span>
        </h1>
      </div>

      {/* 우측 하단 2줄 서브 카피 + 빠른 액션 버튼 */}
      <div className="mt-7 flex flex-col gap-5 sm:mt-9 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
          <span className="block font-semibold text-white">
            웹 퍼블리싱의 정교함 위에 React 엔지니어링을 더합니다.
          </span>
          <span className="mt-1 block text-xs text-white/60 sm:text-sm">
            320px~데스크톱 무결성 · 체감 로딩 60% 단축 · 비동기 상태 분리
          </span>
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelectSection('PROJECTS')}
            className="inline-flex min-h-[42px] items-center gap-2 bg-[#F99E1A] px-4 py-2 font-mono text-xs font-bold tracking-[0.1em] text-[#111318] uppercase transition-colors hover:bg-[#ffae38]"
          >
            <span>SEE THE WORK</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('TECH STACK')}
            className="inline-flex min-h-[42px] items-center gap-2 border border-white/25 bg-white/5 px-4 py-2 font-mono text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:border-[#00C3FF] hover:text-[#00C3FF]"
          >
            <span>TECH STACK</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
