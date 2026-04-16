import { useEffect, useMemo, useState } from 'react'

const panelClass =
  'border border-white/10 bg-white/[0.04] shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl'

export default function PortfolioView({ error, loading, onOpenAdmin, portfolio, updatedAt }) {
  const sectionIds = useMemo(() => portfolio.sections.map((section) => section.id), [portfolio.sections])
  const totalEntries = useMemo(
    () => portfolio.sections.reduce((count, section) => count + section.items.length, 0),
    [portfolio.sections],
  )
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '')
  const shouldShowEmptyState = isPortfolioShell(portfolio)

  useEffect(() => {
    setActiveSection(sectionIds[0] ?? '')
  }, [sectionIds])

  useEffect(() => {
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sectionElements.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

        if (visibleSection) {
          setActiveSection(visibleSection.target.id)
        }
      },
      {
        rootMargin: '-16% 0px -58% 0px',
        threshold: [0.25, 0.4, 0.6],
      },
    )

    sectionElements.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [sectionIds])

  if (!loading && !error && shouldShowEmptyState) {
    return (
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,rgba(148,163,184,0.12),transparent_24%),radial-gradient(circle_at_80%_0%,rgba(6,182,212,0.08),transparent_20%),linear-gradient(180deg,#05070a_0%,#070b10_45%,#05070a_100%)]" />
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black_35%,transparent_82%)]" />
        <div className="pointer-events-none fixed left-[-8rem] top-[-4rem] -z-10 h-[24rem] w-[24rem] rounded-full bg-white/8 blur-3xl" />
        <div className="pointer-events-none fixed right-[-8rem] top-40 -z-10 h-[22rem] w-[22rem] rounded-full bg-cyan-400/10 blur-3xl" />

        <button
          type="button"
          onClick={onOpenAdmin}
          className="fixed right-4 top-4 z-20 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-sm text-zinc-100 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-black/55 sm:right-6 sm:top-6"
        >
          Admin
        </button>

        <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
          <section
            className={`${panelClass} relative w-full overflow-hidden rounded-[32px] px-6 py-10 text-center sm:px-8 lg:px-10 lg:py-14`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.09),transparent_20%,transparent_75%,rgba(34,211,238,0.08))]" />

            <div className="relative mx-auto max-w-3xl">
              <p className="text-[11px] uppercase tracking-[0.34em] text-zinc-500">Portfolio platform</p>
              <h1 className="mt-4 text-5xl font-semibold tracking-[-0.08em] text-white sm:text-7xl lg:text-[6rem]">
                Build your space
              </h1>
              <p className="mt-6 text-sm leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                The portfolio is still being shaped. Once the core details are added from the admin
                editor, everyone will see the same published version here.
              </p>
              {updatedAt ? (
                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-zinc-500">
                  Updated {formatDate(updatedAt)}
                </p>
              ) : null}
            </div>
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,rgba(148,163,184,0.12),transparent_24%),radial-gradient(circle_at_80%_0%,rgba(6,182,212,0.08),transparent_20%),linear-gradient(180deg,#05070a_0%,#070b10_45%,#05070a_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black_35%,transparent_82%)]" />
      <div className="pointer-events-none fixed left-[-8rem] top-[-4rem] -z-10 h-[24rem] w-[24rem] rounded-full bg-white/8 blur-3xl" />
      <div className="pointer-events-none fixed right-[-8rem] top-40 -z-10 h-[22rem] w-[22rem] rounded-full bg-cyan-400/10 blur-3xl" />

      <button
        type="button"
        onClick={onOpenAdmin}
        className="fixed right-4 top-4 z-20 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-sm text-zinc-100 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-black/55 sm:right-6 sm:top-6"
      >
        Admin
      </button>

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <header
          id="top"
          className={`${panelClass} relative overflow-hidden rounded-[32px] px-6 py-8 sm:px-8 lg:px-10 lg:py-10`}
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.09),transparent_20%,transparent_75%,rgba(34,211,238,0.08))]" />

          <div className="relative max-w-4xl">
            <p className="text-[11px] uppercase tracking-[0.34em] text-zinc-500">Portfolio platform</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-[-0.08em] text-white sm:text-7xl lg:text-[6rem]">
              {portfolio.profile.name}
            </h1>
            <p className="mt-5 text-lg text-zinc-300 sm:text-2xl">{portfolio.profile.role}</p>
            <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              {portfolio.profile.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm text-zinc-300">
              {portfolio.profile.location ? <Badge>{portfolio.profile.location}</Badge> : null}
              {portfolio.profile.availability ? <Badge>{portfolio.profile.availability}</Badge> : null}
              <Badge>{portfolio.sections.length} sections</Badge>
              <Badge>{totalEntries} entries</Badge>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {portfolio.profile.links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  {...getLinkProps(link.url)}
                  className="inline-flex rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-sm text-zinc-100 transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-cyan-300/10"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {error ? (
            <div className="relative mt-8 rounded-2xl border border-amber-400/25 bg-amber-400/8 px-4 py-3 text-sm text-amber-100">
              API error: {error}
            </div>
          ) : null}

          <div className="relative mt-8 border-t border-white/10 pt-6">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-zinc-500">Jump to section</p>
            <SectionNav activeSection={activeSection} sections={portfolio.sections} />
          </div>

          <div className="relative mt-8 grid gap-4 md:grid-cols-3">
            {portfolio.profile.quickFacts.map((fact) => (
              <div key={fact.id} className={`${panelClass} rounded-[24px] px-4 py-4`}>
                <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">{fact.label}</p>
                <p className="mt-3 text-sm leading-6 text-zinc-200">{fact.value}</p>
              </div>
            ))}
          </div>
        </header>

        <div className="mt-5 grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className={`${panelClass} rounded-[28px] p-4 lg:sticky lg:top-5 lg:h-fit`}>
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Overview</p>
            <div className="mt-4 space-y-3">
              <Stat label="Sections" value={String(portfolio.sections.length).padStart(2, '0')} />
              <Stat label="Entries" value={String(totalEntries).padStart(2, '0')} />
              <Stat label="Status" value={loading ? 'Loading' : 'Live'} />
            </div>
            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Navigation</p>
              <div className="mt-4 overflow-x-auto pb-1 lg:overflow-visible">
                <SectionNav activeSection={activeSection} compact sections={portfolio.sections} />
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-zinc-400">
              Public content is fetched from Express and MongoDB. Updates happen from the admin editor.
            </p>
            {updatedAt ? (
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-zinc-500">
                Updated {formatDate(updatedAt)}
              </p>
            ) : null}
          </aside>

          <main className="grid gap-5">
            {portfolio.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-6 rounded-[30px] border border-white/10 bg-black/35 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.42)] sm:p-7"
              >
                <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)]">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <div>
                    <h2 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-[2.1rem]">
                      {section.label}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                      {section.intro}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4">
                  {section.items.map((item) => (
                    <article key={item.id} className={`${panelClass} rounded-[24px] px-5 py-5 sm:px-6`}>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="max-w-3xl">
                          <h3 className="text-xl font-medium tracking-[-0.04em] text-white">
                            {item.title}
                          </h3>
                          {item.subtitle ? (
                            <p className="mt-2 text-sm text-zinc-400 sm:text-base">{item.subtitle}</p>
                          ) : null}
                        </div>
                        {item.meta ? (
                          <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">{item.meta}</p>
                        ) : null}
                      </div>

                      {item.description ? (
                        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">
                          {item.description}
                        </p>
                      ) : null}

                      {item.bullets.length ? (
                        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-zinc-400 marker:text-cyan-300 sm:text-base">
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : null}

                      {item.tags.length ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <Badge key={tag}>{tag}</Badge>
                          ))}
                        </div>
                      ) : null}

                      {item.links.length ? (
                        <div className="mt-4 flex flex-wrap gap-3">
                          {item.links.map((link) => (
                            <a
                              key={link.id}
                              href={link.url}
                              {...getLinkProps(link.url)}
                              className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/8 px-4 py-2 text-sm text-zinc-100 transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-300/12"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  ))}
                </div>
              </section>
            ))}

            <footer className={`${panelClass} rounded-[28px] px-6 py-6 sm:px-7`}>
              <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Footer</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-[2.1rem]">
                {portfolio.footer.title}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                {portfolio.footer.text}
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  )
}

function SectionNav({ activeSection, compact = false, sections }) {
  return (
    <div className={compact ? 'flex min-w-max gap-3 lg:min-w-0 lg:flex-col' : 'flex flex-wrap gap-3'}>
      {sections.map((section, index) => {
        const isActive = activeSection === section.id

        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={[
              'inline-flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm uppercase tracking-[0.18em] transition duration-200',
              compact ? 'min-w-[12rem] lg:min-w-0' : '',
              isActive
                ? 'border-cyan-300/35 bg-cyan-300/12 text-zinc-50'
                : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:-translate-y-0.5 hover:border-white/20 hover:text-white',
            ].join(' ')}
          >
            <span>{section.label}</span>
            <span className="text-[10px] text-zinc-500">{String(index + 1).padStart(2, '0')}</span>
          </a>
        )
      })}
    </div>
  )
}

function Badge({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-zinc-300">
      {children}
    </span>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
      <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">{label}</p>
      <p className="mt-2 text-lg text-zinc-100">{value}</p>
    </div>
  )
}

function getLinkProps(url) {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return {
      rel: 'noreferrer',
      target: '_blank',
    }
  }

  return {}
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function isPortfolioShell(portfolio) {
  return [
    portfolio.profile.name,
    portfolio.profile.role,
    portfolio.profile.location,
    portfolio.profile.availability,
    portfolio.profile.summary,
  ].every((value) => !value)
}
