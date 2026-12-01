import { resumeData } from '../data/resumeData';

/**
 * @media print 시 화면 전체를 대체하여 화이트 A4 이력서로 출력되는 전용 문서.
 */
export function PrintResumeDocument() {
  const {
    profile,
    coreStats,
    skillLoadout,
    experiences,
    featuredProjects,
    personalProjects,
    highlights,
    background,
  } = resumeData;

  return (
    <article className="hidden print:block bg-white text-[#111827]">
      <header className="border-b-2 border-[#111827] pb-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827]">
              {profile.name}{' '}
              <span className="text-base font-medium text-[#4B5563]">
                ({profile.englishName} / {profile.nickname})
              </span>
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#1F2937]">
              {profile.subtitle} · {profile.experienceSummary}
            </p>
          </div>
          <div className="text-right text-xs leading-relaxed text-[#374151]">
            <p>이메일: {profile.email}</p>
            <p>
              연락처: {profile.phone} | 거주지: {profile.location}
            </p>
            <p>GitHub: {profile.githubUrl}</p>
          </div>
        </div>
      </header>

      <section className="mt-4 border-b border-[#E5E7EB] pb-4">
        <h2 className="text-sm font-bold uppercase tracking-wide text-[#111827]">
          요약 (Summary)
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#1F2937]">{profile.summary}</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {coreStats.map((stat) => (
            <div
              key={stat.id}
              className="rounded border border-[#D1D5DB] bg-[#F9FAFB] px-2.5 py-2"
            >
              <p className="text-[10px] font-medium text-[#4B5563]">{stat.label}</p>
              <p className="mt-0.5 text-sm font-bold text-[#111827]">
                {stat.value}{' '}
                {stat.unit && (
                  <span className="text-[10px] font-normal text-[#4B5563]">{stat.unit}</span>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4 border-b border-[#E5E7EB] pb-4 print-break-inside-avoid">
        <h2 className="text-sm font-bold uppercase tracking-wide text-[#111827]">
          보유 기술 (Skills)
        </h2>
        <div className="mt-2 space-y-1.5 text-xs text-[#1F2937]">
          {skillLoadout.map((group) => (
            <div key={group.id} className="flex gap-2">
              <span className="w-36 shrink-0 font-semibold text-[#111827]">{group.title}</span>
              <span>
                {group.items
                  .map((item) =>
                    item.badge === '학습 및 연습 중' ? `${item.name}(학습 및 연습 중)` : item.name
                  )
                  .join(', ')}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4 border-b border-[#E5E7EB] pb-4">
        <h2 className="text-sm font-bold uppercase tracking-wide text-[#111827]">
          경력 및 주요 프로젝트 (Experience &amp; Projects)
        </h2>
        <div className="mt-2.5 space-y-4">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="print-break-inside-avoid">
              <div className="flex items-baseline justify-between border-b border-[#F3F4F6] pb-1">
                <h3 className="text-sm font-bold text-[#111827]">
                  {exp.company}{' '}
                  <span className="text-xs font-medium text-[#4B5563]">| {exp.department}</span>
                </h3>
                <span className="text-xs font-medium text-[#374151]">
                  {exp.period} ({exp.durationBadge})
                </span>
              </div>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-[#1F2937]">
                {exp.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {index === 0 && (
                <div className="mt-2.5 space-y-2 border-l-2 border-[#9CA3AF] pl-3">
                  {featuredProjects.map((proj) => (
                    <div key={proj.id}>
                      <p className="text-xs font-bold text-[#111827]">
                        {proj.title}{' '}
                        <span className="font-normal text-[#4B5563]">
                          ({proj.period} | {proj.stack.join(', ')})
                        </span>
                      </p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-[#374151]">
                        {proj.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4 border-b border-[#E5E7EB] pb-4">
        <h2 className="text-sm font-bold uppercase tracking-wide text-[#111827]">
          핵심 트러블슈팅 (Highlights)
        </h2>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          {highlights.map((item) => (
            <div
              key={item.id}
              className="print-break-inside-avoid rounded border border-[#D1D5DB] p-2.5"
            >
              <p className="text-xs font-bold text-[#111827]">{item.title}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-[#374151]">
                성과: {item.metricBadge}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#374151]">{item.outcome}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4 grid grid-cols-2 gap-4 print-break-inside-avoid">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-[#111827]">
            공개 저장소 (Repository)
          </h2>
          <div className="mt-2 space-y-2">
            {personalProjects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <p className="font-bold text-[#111827]">{proj.title}</p>
                <p className="text-[11px] text-[#4B5563]">
                  {proj.period} · {proj.scope}
                </p>
                <p className="mt-0.5 text-[11px] text-[#374151]">{proj.summary}</p>
                {proj.url && <p className="mt-0.5 text-[11px] text-[#111827]">{proj.url}</p>}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-[#111827]">
            학력 · 자격 · 병역
          </h2>
          <ul className="mt-2 space-y-1.5 text-xs text-[#1F2937]">
            {background.map((entry) => (
              <li key={entry.title}>
                <span className="font-semibold text-[#111827]">{entry.title}</span>
                <span className="block text-[11px] text-[#4B5563]">
                  {entry.period} · {entry.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
