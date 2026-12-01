import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  FileDown,
  Gauge,
  Github,
  Layers,
  Mail,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  LobbySection,
  ProjectHighlight,
  TroubleshootingItem,
  resumeData,
} from '../data/resumeData';
import { NativeDialog } from './NativeDialog';

interface LobbyOverlayPanelProps {
  section: LobbySection;
  focusedProjectId: string | null;
  onClose: () => void;
  onPrintResume: () => void;
}

const ABILITY_ICONS: Record<string, typeof Code2> = {
  'react-ui': Code2,
  'publishing-responsive': Layers,
  'api-sync': Shield,
  'web-perf': Gauge,
  'ts-ai-growth': Sparkles,
  'hardware-structure': Cpu,
};

/**
 * 오버워치 '영웅 갤러리(Hero Gallery)' / 'F1 영웅 정보(Hero Information)' / '전투 기록(Career Profile)'
 * 스타일의 슬라이드-인 오버레이 패널.
 *
 * 내부 상태 흐름:
 * - section이나 focusedProjectId가 바뀌면 이전 상세/트러블슈팅 선택 상태를 초기화하고 닫기 버튼에 포커스 이동
 * - PROJECTS 탭에서는 [대표 프로젝트 목록] <-> [프로젝트 상세] 전환과 [트러블슈팅] 인라인 아코디언을 함께 지원
 */
export function LobbyOverlayPanel({
  section,
  focusedProjectId,
  onClose,
  onPrintResume,
}: LobbyOverlayPanelProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [selectedHighlight, setSelectedHighlight] = useState<TroubleshootingItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectHighlight | null>(() => {
    if (!focusedProjectId) return null;
    return resumeData.featuredProjects.find((p) => p.id === focusedProjectId) ?? null;
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  // 외부에서 특정 프로젝트를 지정해 패널을 연 경우(예: 하이라이트 바로가기) 해당 프로젝트 상세로 바로 진입
  useEffect(() => {
    if (focusedProjectId) {
      const found = resumeData.featuredProjects.find((p) => p.id === focusedProjectId) ?? null;
      setSelectedProject(found);
    } else {
      setSelectedProject(null);
    }
    setSelectedHighlight(null);
  }, [section, focusedProjectId]);

  useEffect(() => {
    closeRef.current?.focus();
  }, [section]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // 클립보드 권한이 막힌 환경에서는 mailto 링크로 대체
    }
  };

  const sectionSubtitle: Record<LobbySection, string> = {
    PROJECTS: 'HERO GALLERY // 대표 프로젝트 및 실무 트러블슈팅',
    'ABOUT ME': 'CAREER PROFILE // 5년차 웹 퍼블리셔 · 프론트엔드 개발자',
    'TECH STACK': 'HERO INFORMATION [F1] // 영웅 기술 및 핵심 역량 설명창',
    EXPERIENCE: 'MATCH HISTORY // 경력 및 프로젝트 타임라인',
    CONTACT: 'SOCIAL & DIRECT // 연락처 · GitHub',
  };

  return (
    <NativeDialog
      isOpen={true}
      onClose={onClose}
      ariaLabelledBy="lobby-overlay-title"
      className="m-0 ml-auto mr-3 my-auto h-[calc(100dvh-80px)] max-h-[820px] w-[calc(100vw-24px)] max-w-4xl bg-transparent p-0 sm:mr-6 sm:w-[calc(100vw-48px)] lg:mr-8"
    >
      <section className="ow-cut flex h-full w-full flex-col overflow-hidden border border-[#1E2430]/15 bg-white/95 text-[#1E2430] shadow-[0_28px_80px_rgba(30,36,48,0.28)] backdrop-blur-xl">
        {/* 패널 상단 헤더 (오버워치 다크 택티컬 헤더) */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b-2 border-[#F99E1A] bg-[#1E2430] px-5 py-4 text-white sm:px-7">
          <div className="min-w-0">
            <p className="font-hud text-[11px] font-bold tracking-[0.18em] text-[#00C3FF] uppercase">
              {sectionSubtitle[section]}
            </p>
            <h2
              id="lobby-overlay-title"
              className="mt-0.5 font-ow text-3xl font-extrabold italic leading-none tracking-wide uppercase sm:text-4xl"
            >
              {section}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrintResume}
              className="ow-skew hidden min-h-[40px] items-center bg-[#F99E1A] px-3.5 text-xs font-bold text-[#1E2430] transition-colors hover:bg-[#ffae38] sm:inline-flex"
            >
              <span className="ow-unskew inline-flex items-center gap-1.5">
                <FileDown className="h-3.5 w-3.5" />
                <span>PDF 인쇄</span>
              </span>
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="패널 닫고 로비로 돌아가기"
              className="flex h-10 w-10 items-center justify-center border border-white/20 bg-white/10 text-white transition-colors hover:border-[#F99E1A] hover:bg-[#F99E1A] hover:text-[#1E2430]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* 스크롤 본문 */}
        <div className="ow-scroll flex-1 overflow-y-auto p-5 sm:p-7">
          {/* ==================== PROJECTS ==================== */}
          {section === 'PROJECTS' && (
            <div className="space-y-6">
              {selectedProject ? (
                <div className="space-y-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-[#0088BB] hover:text-[#F99E1A]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>전체 프로젝트 목록으로</span>
                  </button>

                  <div className="border-l-4 border-[#F99E1A] bg-[#F4F7FB] p-5">
                    <p className="font-hud text-[11px] font-bold tracking-wider text-[#556275] uppercase">
                      {selectedProject.company} // {selectedProject.period}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#1E2430] sm:text-2xl">
                      {selectedProject.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="ow-skew inline-flex bg-[#F99E1A]/15 px-3 py-1 text-xs font-bold text-[#B86A00]"
                        >
                          <span className="ow-unskew">{metric}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-hud text-xs font-bold tracking-wider text-[#0088BB] uppercase">
                        OVERVIEW
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                        {selectedProject.summary}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-hud text-xs font-bold tracking-wider text-[#0088BB] uppercase">
                        ROLE
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#1E2430]">
                        {selectedProject.role}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-hud text-xs font-bold tracking-wider text-[#0088BB] uppercase">
                        KEY DELIVERABLES
                      </h4>
                      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#334155]">
                        {selectedProject.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F99E1A]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 border-t border-[#1E2430]/10 pt-4">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#1E2430]/12 bg-[#F4F7FB] px-2.5 py-1 text-xs font-semibold text-[#1E2430]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* 대표 실무 프로젝트 카드 2개 */}
                  <div>
                    <h3 className="font-hud text-xs font-bold tracking-[0.16em] text-[#556275] uppercase">
                      FEATURED PRODUCTION PROJECTS
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {resumeData.featuredProjects.map((project, idx) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="group relative flex flex-col justify-between border border-[#1E2430]/12 bg-[#F7F9FC] p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#F99E1A] hover:bg-white hover:shadow-[0_14px_30px_rgba(30,36,48,0.1)]"
                        >
                          <span
                            className={`absolute inset-x-0 top-0 h-1 ${
                              idx === 0 ? 'bg-[#F99E1A]' : 'bg-[#00C3FF]'
                            }`}
                          />
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-hud text-[11px] font-bold text-[#556275]">
                                {project.company} · {project.period}
                              </span>
                              <ArrowUpRight className="h-4 w-4 text-[#556275] transition-colors group-hover:text-[#F99E1A]" />
                            </div>
                            <h4 className="mt-2 text-lg font-bold text-[#1E2430]">
                              {project.title}
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                              {project.summary}
                            </p>
                          </div>

                          <div className="mt-4 space-y-2.5 border-t border-[#1E2430]/10 pt-3">
                            <p className="font-ow text-lg font-extrabold italic text-[#D97F00]">
                              {project.heroMetric}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="bg-[#1E2430]/6 px-2 py-0.5 text-[11px] font-semibold text-[#334155]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 실무 트러블슈팅 하이라이트 4종 */}
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-hud text-xs font-bold tracking-[0.16em] text-[#556275] uppercase">
                        TROUBLESHOOTING HIGHLIGHTS (클릭하여 상세 보기)
                      </h3>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {resumeData.highlights.map((item) => {
                        const isSelected = selectedHighlight?.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              setSelectedHighlight(isSelected ? null : item)
                            }
                            className={`border p-4 text-left transition-all ${
                              isSelected
                                ? 'border-[#00C3FF] bg-[#F0FAFF] shadow-sm'
                                : 'border-[#1E2430]/12 bg-white hover:border-[#00C3FF]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-hud text-[10px] font-bold tracking-wider text-[#0088BB] uppercase">
                                {item.category}
                              </span>
                              <Wrench className="h-3.5 w-3.5 text-[#556275]" />
                            </div>
                            <p className="mt-1 text-sm font-bold text-[#1E2430]">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-[#D97F00]">
                              {item.metricBadge}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* 선택된 트러블슈팅 상세 카드 */}
                    {selectedHighlight && (
                      <div className="mt-3 border-l-4 border-[#00C3FF] bg-[#F4F8FC] p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-hud text-[11px] font-bold text-[#0088BB]">
                              {selectedHighlight.context}
                            </p>
                            <h4 className="mt-0.5 text-base font-bold text-[#1E2430]">
                              {selectedHighlight.title}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedHighlight(null)}
                            className="text-xs font-semibold text-[#556275] hover:text-[#1E2430]"
                          >
                            접기
                          </button>
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                          <div className="bg-white p-3.5 border border-[#1E2430]/8">
                            <p className="text-xs font-bold text-[#D97F00]">문제 상황</p>
                            <p className="mt-1 leading-relaxed text-[#334155]">
                              {selectedHighlight.problem}
                            </p>
                          </div>
                          <div className="bg-white p-3.5 border border-[#1E2430]/8">
                            <p className="text-xs font-bold text-[#0088BB]">원인 진단</p>
                            <p className="mt-1 leading-relaxed text-[#334155]">
                              {selectedHighlight.rootCause}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 bg-white p-3.5 border border-[#1E2430]/8">
                          <p className="text-xs font-bold text-[#1E2430]">해결 및 결과</p>
                          <ul className="mt-1.5 space-y-1 text-sm text-[#334155]">
                            {selectedHighlight.solution.map((s) => (
                              <li key={s} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F99E1A]" />
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-2.5 border-t border-[#1E2430]/10 pt-2 text-xs font-bold text-[#0088BB]">
                            성과: {selectedHighlight.outcome}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 개인 공개 저장소 */}
                  <div className="border-t border-[#1E2430]/10 pt-4">
                    <h3 className="font-hud text-xs font-bold tracking-[0.16em] text-[#556275] uppercase">
                      PUBLIC REPOSITORY
                    </h3>
                    {resumeData.personalProjects.map((proj) => (
                      <div
                        key={proj.id}
                        className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border border-[#1E2430]/12 bg-[#F7F9FC] p-4"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#1E2430]">{proj.title}</p>
                          <p className="mt-0.5 text-xs text-[#556275]">
                            {proj.period} · {proj.scope}
                          </p>
                        </div>
                        {proj.url && (
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noreferrer"
                            className="ow-skew inline-flex min-h-[40px] items-center bg-[#1E2430] px-4 text-xs font-bold text-white transition-colors hover:bg-[#F99E1A] hover:text-[#1E2430]"
                          >
                            <span className="ow-unskew inline-flex items-center gap-1.5">
                              <Github className="h-3.5 w-3.5" />
                              <span>GitHub 보기</span>
                            </span>
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ==================== TECH STACK (F1 HERO INFORMATION) ==================== */}
          {section === 'TECH STACK' && (
            <div className="space-y-6">
              {/* F1 영웅 정보 상단 요약 배너 */}
              <div className="flex flex-col justify-between gap-4 border border-[#1E2430]/15 bg-gradient-to-r from-[#1E2430] via-[#263144] to-[#1E2430] p-5 text-white sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="ow-skew inline-flex bg-[#F99E1A] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E2430]">
                      <span className="ow-unskew font-hud uppercase">
                        {resumeData.profile.roleClass}
                      </span>
                    </span>
                    <span className="font-hud text-xs text-[#00C3FF]">
                      EXPERIENCE: {resumeData.profile.level}
                    </span>
                  </div>
                  <h3 className="mt-2 font-ow text-3xl font-extrabold italic tracking-wide uppercase">
                    {resumeData.profile.name}{' '}
                    <span className="text-[#F99E1A]">// {resumeData.profile.nickname}</span>
                  </h3>
                  <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-300">
                    웹 표준·반응형 퍼블리싱 완성도 위에 React, JavaScript, RESTful API 상태 제어와 성능 최적화를 결합한 실전형 프론트엔드 스킬셋입니다.
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 rounded border border-white/15 bg-white/5 px-3.5 py-2.5">
                  <kbd className="rounded bg-[#00C3FF] px-2 py-1 font-hud text-xs font-extrabold text-[#1E2430]">
                    F1
                  </kbd>
                  <span className="text-xs font-semibold text-slate-200">
                    어디서든 F1으로
                    <br />
                    스킬 정보 토글
                  </span>
                </div>
              </div>

              {/* 터미널 stack.json 요약 블록 (pjt3591oo Skills.app 스타일) */}
              <div className="overflow-hidden border border-[#1E2430]/20 bg-[#151A24] text-slate-200 shadow-sm">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#1E2430] px-4 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                    <span className="ml-2 font-hud text-[11px] text-slate-400">
                      bamnamo@overwatch — ~/skills/stack.json
                    </span>
                  </div>
                  <span className="font-hud text-[10px] font-bold text-[#00C3FF]">JSON</span>
                </div>
                <pre className="overflow-x-auto px-4 py-3 font-mono text-xs leading-relaxed">
                  <code>
                    <span className="text-[#00C3FF]">$</span>{' '}
                    <span className="text-slate-300">cat stack.json</span>
                    {'\n'}
                    <span className="text-slate-500">
                      {'// 5+ years of frontend & web publishing experience\n'}
                    </span>
                    {'{\n'}
                    {'  '}
                    <span className="text-[#7CE7FF]">"frontend"</span>:{' '}
                    <span className="text-[#FDE68A]">
                      ["React", "JavaScript (ES6+)", "jQuery", "TypeScript (학습 중)"]
                    </span>
                    {',\n  '}
                    <span className="text-[#7CE7FF]">"publishing_ui"</span>:{' '}
                    <span className="text-[#FDE68A]">
                      ["HTML5", "CSS3", "Responsive (320px~Desktop)", "Web Accessibility"]
                    </span>
                    {',\n  '}
                    <span className="text-[#7CE7FF]">"api_performance"</span>:{' '}
                    <span className="text-[#FDE68A]">
                      ["RESTful API", "CORS", "WebP", "Skeleton UI", "Optimistic UI"]
                    </span>
                    {',\n  '}
                    <span className="text-[#7CE7FF]">"workflow"</span>:{' '}
                    <span className="text-[#FDE68A]">
                      ["Git", "AI Dev Tools", "Standard Modularization"]
                    </span>
                    {'\n}'}
                  </code>
                </pre>
              </div>

              {/* 카테고리별 스킬 카드 그리드 (키바인드 + 아이콘 + 기술 태그 + 실무 설명) */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {resumeData.heroAbilities.map((ability) => {
                  const Icon = ABILITY_ICONS[ability.id] ?? Code2;
                  const isOrange = ability.accent === 'orange';

                  return (
                    <article
                      key={ability.id}
                      className="flex flex-col justify-between border border-[#1E2430]/12 bg-[#F8FAFD] p-4 transition-colors hover:border-[#00C3FF] hover:bg-white"
                    >
                      <div>
                        <div className="flex items-start gap-3.5">
                          {/* 기울어진 스킬 아이콘 프레임 + 키바인드 */}
                          <div className="flex flex-col items-center gap-1.5">
                            <div
                              className={`ow-skew flex h-11 w-11 items-center justify-center border-2 ${
                                isOrange
                                  ? 'border-[#F99E1A] bg-[#F99E1A]/15 text-[#D97F00]'
                                  : 'border-[#00C3FF] bg-[#00C3FF]/15 text-[#0088BB]'
                              }`}
                            >
                              <Icon className="ow-unskew h-5 w-5" aria-hidden="true" />
                            </div>
                            <span className="rounded-[2px] bg-[#1E2430] px-1.5 py-0.5 font-hud text-[10px] font-bold tracking-wider text-white">
                              {ability.keybind}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-1">
                              <span className="font-hud text-[10px] font-bold tracking-wider text-[#556275] uppercase">
                                {ability.roleType} // {ability.category}
                              </span>
                              <span
                                className={`px-2 py-0.5 text-[10px] font-bold ${
                                  isOrange
                                    ? 'bg-[#F99E1A]/15 text-[#B86A00]'
                                    : 'bg-[#00C3FF]/15 text-[#007AA3]'
                                }`}
                              >
                                {ability.proficiency}
                              </span>
                            </div>
                            <h4 className="mt-1 text-base font-bold text-[#1E2430]">
                              {ability.name}
                            </h4>

                            {/* pjt3591oo 스타일 기술 태그 칩 */}
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {ability.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-sm border border-[#1E2430]/12 bg-white px-2 py-0.5 font-hud text-[11px] font-semibold text-[#1E2430]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                          {ability.summary}
                        </p>

                        <ul className="mt-2.5 space-y-1 border-t border-[#1E2430]/10 pt-2.5 text-xs leading-relaxed text-[#334155]">
                          {ability.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${
                                  isOrange ? 'bg-[#F99E1A]' : 'bg-[#00C3FF]'
                                }`}
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================== ABOUT ME ==================== */}
          {section === 'ABOUT ME' && (
            <div className="space-y-6">
              <div className="border-l-4 border-[#F99E1A] bg-[#F4F7FB] p-5">
                <p className="font-hud text-xs font-bold tracking-wider text-[#0088BB] uppercase">
                  {resumeData.profile.name} ({resumeData.profile.englishName}) ·{' '}
                  {resumeData.profile.experienceSummary}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-[#1E2430]">
                  {resumeData.profile.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  {resumeData.profile.summary}
                </p>
              </div>

              {/* 4대 핵심 성과 스탯 */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {resumeData.coreStats.map((stat) => (
                  <div
                    key={stat.id}
                    className="border border-[#1E2430]/12 bg-white p-4 shadow-xs"
                  >
                    <p className="text-[11px] font-semibold text-[#556275]">{stat.label}</p>
                    <p className="mt-1 font-ow text-3xl font-extrabold italic text-[#1E2430] tabular-nums">
                      <span
                        className={
                          stat.accent === 'orange' ? 'text-[#E58A00]' : 'text-[#0088BB]'
                        }
                      >
                        {stat.value}
                      </span>
                    </p>
                    <p className="mt-1 text-[11px] text-[#475569]">{stat.context}</p>
                  </div>
                ))}
              </div>

              {/* 개발 태도 & 성장 방향 */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="border border-[#1E2430]/12 bg-[#F8FAFD] p-4">
                  <p className="font-hud text-xs font-bold text-[#D97F00] uppercase">
                    MINDSET 01 // 포기하지 않는 해결력
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    처음 겪는 브라우저 렌더링 이슈나 원인이 모호한 연동 오류 앞에서도 회피하지 않고, 네트워크 로그와 재현 조건을 집요하게 추적해 근본 원인을 해결해 왔습니다.
                  </p>
                </div>
                <div className="border border-[#1E2430]/12 bg-[#F8FAFD] p-4">
                  <p className="font-hud text-xs font-bold text-[#0088BB] uppercase">
                    MINDSET 02 // AI · 신기술 지속 학습
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    빠르게 변화하는 프론트엔드 시장에서 뒤처지지 않기 위해 React·JavaScript 실무 위에 TypeScript를 더하고, AI 개발 도구와 새로운 언어·기술 트렌드 학습을 일상화하고 있습니다.
                  </p>
                </div>
              </div>

              {/* 학력 · 자격 · 병역 */}
              <div className="border-t border-[#1E2430]/10 pt-4">
                <h4 className="font-hud text-xs font-bold tracking-[0.16em] text-[#556275] uppercase">
                  EDUCATION &amp; BACKGROUND
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {resumeData.background.map((entry) => (
                    <li
                      key={entry.title}
                      className="border border-[#1E2430]/10 bg-[#F8FAFD] p-3.5 text-xs"
                    >
                      <span className="font-bold text-[#0088BB]">{entry.category}</span>
                      <p className="mt-1 font-bold text-[#1E2430]">{entry.title}</p>
                      <p className="mt-0.5 text-[#556275]">{entry.period}</p>
                      <p className="mt-0.5 text-[#475569]">{entry.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* ==================== EXPERIENCE ==================== */}
          {section === 'EXPERIENCE' && (
            <div className="space-y-5">
              {resumeData.experiences.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="relative border border-[#1E2430]/12 bg-[#F8FAFD] p-5"
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-1.5 ${
                      idx === 0 ? 'bg-[#F99E1A]' : 'bg-[#00C3FF]'
                    }`}
                  />
                  <div className="flex flex-wrap items-start justify-between gap-2 pl-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-[#F99E1A]" />
                        <h3 className="text-xl font-bold text-[#1E2430]">{exp.company}</h3>
                        <span className="text-xs font-semibold text-[#556275]">
                          {exp.department}
                        </span>
                      </div>
                      <p className="mt-1 font-hud text-xs font-semibold text-[#0088BB]">
                        {exp.meta}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="ow-skew inline-flex bg-[#1E2430] px-2.5 py-0.5 text-xs font-bold text-white">
                        <span className="ow-unskew">{exp.durationBadge}</span>
                      </span>
                      <p className="mt-1 text-xs font-medium text-[#556275]">{exp.period}</p>
                    </div>
                  </div>

                  <p className="mt-3 pl-2 text-sm leading-relaxed text-[#334155]">
                    {exp.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5 border-t border-[#1E2430]/10 pl-2 pt-3 text-sm text-[#334155]">
                    {exp.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F99E1A]" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {/* ==================== CONTACT ==================== */}
          {section === 'CONTACT' && (
            <div className="space-y-5">
              <div className="border-l-4 border-emerald-500 bg-emerald-50/70 p-4">
                <p className="font-hud text-xs font-bold tracking-wider text-emerald-700 uppercase">
                  STATUS // {resumeData.profile.status}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1E2430]">
                  프론트엔드 · 웹 퍼블리싱 정규직 포지션 제안을 환영합니다.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 border border-[#1E2430]/12 bg-[#F8FAFD] p-4">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-[#556275]">
                      <Mail className="h-3.5 w-3.5 text-[#F99E1A]" />
                      EMAIL
                    </p>
                    <a
                      href={`mailto:${resumeData.profile.email}`}
                      className="mt-1 block truncate text-sm font-bold text-[#1E2430] hover:text-[#F99E1A]"
                    >
                      {resumeData.profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1 border border-[#1E2430]/15 bg-white px-3 text-xs font-bold text-[#1E2430] hover:border-[#F99E1A] hover:text-[#D97F00]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>복사</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="border border-[#1E2430]/12 bg-[#F8FAFD] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#556275]">
                    <Phone className="h-3.5 w-3.5 text-[#0088BB]" />
                    PHONE
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#1E2430]">
                    {resumeData.profile.phone}
                  </p>
                </div>

                <div className="border border-[#1E2430]/12 bg-[#F8FAFD] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#556275]">
                    <MapPin className="h-3.5 w-3.5 text-[#F99E1A]" />
                    LOCATION
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#1E2430]">
                    {resumeData.profile.location} (서울 · 수도권 근무 가능)
                  </p>
                </div>

                <a
                  href={resumeData.profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-[#1E2430]/12 bg-[#F8FAFD] p-4 transition-colors hover:border-[#00C3FF] hover:bg-white"
                >
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-bold text-[#556275]">
                      <Github className="h-3.5 w-3.5 text-[#1E2430]" />
                      GITHUB
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#1E2430] group-hover:text-[#0088BB]">
                      {resumeData.profile.githubLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#556275] group-hover:text-[#0088BB]" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </NativeDialog>
  );
}
