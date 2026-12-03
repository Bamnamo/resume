import { useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LobbySection } from '../data/resumeData';

interface HeroTypographyProps {
  dimmed: boolean;
  onSelectSection: (section: LobbySection) => void;
}

/**
 * decocode.cz 메인 히어로를 좌우 반전(우측 정렬)한 대형 타이포그래피 스테이지.
 * - 폰트 크기: decocode.cz 메인과 동일한 초대형 디스플레이 스케일(clamp(3.8rem, 9.2vw, 8.8rem))
 * - 정렬: 우측 기준 정렬(1줄·3줄 우정렬, 2줄 좌측 들여쓰기 + 좌측 오렌지 헤어라인)
 * - 스티커 배지: 참고 사이트(우측)와 반대로 좌측 상단 배치
 */
export function HeroTypography({ dimmed, onSelectSection }: HeroTypographyProps) {
  // 마우스가 진입(onMouseEnter)할 때만 증가시켜 아웃(mouseleave) 시 재실행되는 CSS :hover 부작용을 방지
  const [glitchRun, setGlitchRun] = useState(0);

  return (
    <section
      aria-label="메인 타이포그래피 소개"
      className={`relative flex w-full flex-col justify-center transition-all duration-300 lg:pl-6 xl:pl-10 ${
        dimmed ? 'pointer-events-none scale-[0.98] opacity-35 blur-[4px]' : 'opacity-100'
      }`}
    >
      {/* 상단 모노스페이스 메타 라인 */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <span className="font-mono text-[11px] tracking-[0.14em] text-white/50 uppercase">
          2026 &nbsp; SEOUL / 5 YEARS EXP
        </span>
        <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#F99E1A] uppercase">
          FRONTEND ENGINEER &amp; UI PUBLISHER
        </span>
      </div>

      {/* 초대형 우정렬 3단 엇갈림 타이포그래피 + 좌측 상단 기울어진 라임 배지 */}
      <div className="relative">
        {/* 참고 사이트와 반대로 좌측 상단에 배치한 기울어진 라임 배지 */}
        <div className="mb-4 inline-block sm:mb-0 sm:absolute sm:left-0 sm:top-2 lg:top-4">
          <span className="inline-block -rotate-[5deg] bg-[#D9F93E] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.08em] text-[#111318] uppercase shadow-sm">
            LOADING -60% · ERRORS 0
          </span>
        </div>

        <h1
          onMouseEnter={() => setGlitchRun((prev) => prev + 1)}
          className="font-ow text-right font-extrabold uppercase leading-[0.82] tracking-[-0.03em] select-none"
        >
          <span
            key={`l1-${glitchRun}`}
            data-glitch
            data-text="BUILT FOR"
            style={{ '--glitch-delay': '80ms' } as CSSProperties}
            className="inline-block whitespace-nowrap text-[clamp(3.6rem,11vw,197px)] text-white"
          >
            BUILT FOR
          </span>

          <span className="mt-1 flex items-center justify-end gap-5 pr-[8%] sm:pr-[14%] lg:pr-[16%]">
            <span
              className="hidden h-px flex-1 bg-[#F99E1A]/85 sm:block"
              aria-hidden="true"
            />
            <span
              key={`l2-${glitchRun}`}
              data-glitch
              data-text="SPEED"
              style={{ '--glitch-delay': '200ms' } as CSSProperties}
              className="inline-block whitespace-nowrap text-[clamp(3.6rem,11vw,197px)] text-[#F99E1A]"
            >
              SPEED
            </span>
          </span>

          <span className="mt-1 block whitespace-nowrap text-[clamp(3.6rem,11vw,197px)] text-white">
            <span
              key={`l3-${glitchRun}`}
              data-glitch
              data-text="& CRAFT"
              style={{ '--glitch-delay': '320ms' } as CSSProperties}
              className="inline-block"
            >
              &amp; CRAFT
            </span>
            <span className="text-[#D9F93E]">.</span>
          </span>
        </h1>
      </div>

      {/* 하단 우정렬 2줄 서브 카피 + 빠른 액션 버튼 */}
      <div className="mt-5 flex flex-col items-end gap-4 text-right sm:mt-6 sm:flex-row-reverse sm:items-end sm:justify-between">
        <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
          <span className="block font-semibold text-white">
            웹 퍼블리싱의 정교함 위에 React 엔지니어링을 더합니다.
          </span>
          <span className="mt-1 block text-xs text-white/60 sm:text-sm">
            320px~데스크톱 무결성 · 체감 로딩 60% 단축 · 비동기 상태 분리
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => onSelectSection('TECH STACK')}
            className="inline-flex min-h-[42px] items-center gap-2 border border-white/25 bg-white/5 px-4 py-2 font-mono text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:border-[#00C3FF] hover:text-[#00C3FF]"
          >
            <span>TECH STACK</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('PROJECTS')}
            className="inline-flex min-h-[42px] items-center gap-2 bg-[#F99E1A] px-4 py-2 font-mono text-xs font-bold tracking-[0.1em] text-[#111318] uppercase transition-colors hover:bg-[#ffae38]"
          >
            <span>SEE THE WORK</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
