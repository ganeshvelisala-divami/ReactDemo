import { useEffect, useRef, useState } from 'react'
import './styles.css'

const NAV_ITEMS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Approach', href: '#approach' },
  { label: 'Offerings', href: '#offerings' },
  { label: 'Case studies', href: '#case-studies' },
  { label: 'Insights', href: '#insights' },
  { label: 'About', href: '#about' },
]

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Align on outcomes',
    copy:
      'We define the business goal, the user job, and the operating constraints before any surface work begins.',
  },
  {
    number: '02',
    title: 'Shape the narrative',
    copy:
      'Information is sequenced so the story reads quickly on first glance and still rewards deeper reading.',
  },
  {
    number: '03',
    title: 'Build the system',
    copy:
      'Tokens, components, and interaction rules stay coherent across pages, states, and release cycles.',
  },
  {
    number: '04',
    title: 'Ship with guardrails',
    copy:
      'Responsive behavior, accessibility, and motion are planned as part of delivery, not cleaned up afterward.',
  },
]

const OFFERINGS = [
  {
    number: '01',
    title: 'Product strategy',
    copy:
      'Positioning, information architecture, and success metrics that make the rest of the work easier to judge.',
    bullets: ['Opportunity mapping', 'Journey planning', 'Decision models'],
    span: 'wide',
  },
  {
    number: '02',
    title: 'Experience design',
    copy:
      'Flows, interfaces, and content patterns that feel precise without becoming visually noisy.',
    bullets: ['User flows', 'Wireframes', 'Editorial hierarchy'],
    span: 'narrow',
  },
  {
    number: '03',
    title: 'Design systems',
    copy:
      'Reusable patterns, tokens, and documentation that help teams move faster without losing consistency.',
    bullets: ['Tokens', 'Components', 'Governance'],
    span: 'narrow',
  },
  {
    number: '04',
    title: 'Front-end collaboration',
    copy:
      'Design handoff, implementation checks, and motion alignment so the shipped result matches the intended experience.',
    bullets: ['Build support', 'Responsive QA', 'Motion checks'],
    span: 'wide',
  },
]

const CASE_METRICS = [
  {
    value: '2x',
    label: 'lift in qualified conversion after simplifying the decision path',
  },
  {
    value: '50%',
    label: 'faster scanning of dense dashboards once hierarchy was clarified',
  },
  {
    value: '30%',
    label: 'reduction in coordination overhead after tightening the system rules',
  },
]

const CASE_STUDIES = [
  {
    tag: 'Enterprise portal',
    title: 'A dense workspace became easier to read at a glance.',
    copy:
      'We reworked hierarchy, condensed repetitive actions, and tuned the rhythm so teams could find what mattered faster.',
    result: 'Outcome: fewer dead-end clicks and a calmer path to decision.',
    span: 'wide',
  },
  {
    tag: 'Launch system',
    title: 'A new product story landed with more confidence.',
    copy:
      'Messaging, layout, and motion were aligned so the first scroll explained the value without needing a second pass.',
    result: 'Outcome: stronger first impression and clearer request flow.',
    span: 'narrow',
  },
  {
    tag: 'Research workflow',
    title: 'Complex data stopped feeling like a wall of controls.',
    copy:
      'We created an editorial structure that separated context, actions, and outputs, making dense information feel approachable.',
    result: 'Outcome: more frequent use across desktop and mobile.',
    span: 'full',
  },
]

const INSIGHTS = [
  {
    tag: 'Perspective',
    title: 'Why enterprise products need editorial structure',
    copy:
      'Large interfaces read better when information is staged deliberately instead of being pushed all at once.',
    span: 'wide',
  },
  {
    tag: 'Motion',
    title: 'Calm motion does more work than decorative motion',
    copy:
      'Short reveals, gentle lifts, and predictable transitions support trust instead of competing with it.',
    span: 'narrow',
  },
  {
    tag: 'Systems',
    title: 'Design systems should make the page feel faster',
    copy:
      'The benefit is not consistency alone. It is the lower cognitive load when patterns stay familiar.',
    span: 'narrow',
  },
]

const ABOUT_VALUES = [
  {
    title: 'Outcome-led',
    copy:
      'We design around the change the business needs, then express it with editorial clarity.',
  },
  {
    title: 'Enterprise-ready',
    copy:
      'Complex workflows stay comprehensible because the system is built to scale, not just to look good.',
  },
  {
    title: 'Human by design',
    copy:
      'The interface feels premium, but it stays approachable, calm, and easy to navigate.',
  },
]

const HERO_SIGNALS = [
  {
    title: 'Editorial hierarchy',
    copy: 'One green highlight. The rest stays in dark charcoal and carries the story.',
  },
  {
    title: 'Measured motion',
    copy: 'Fade, lift, and subtle parallax keep the page calm while it still feels alive.',
  },
  {
    title: 'Surface texture',
    copy: 'Sparse dots collapse as the pointer moves, giving the layout a tactile field.',
  },
]

const DOT_COLUMNS = 12
const DOT_ROWS = 8

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function buildDots() {
  const dots = []

  for (let row = 0; row < DOT_ROWS; row += 1) {
    for (let column = 0; column < DOT_COLUMNS; column += 1) {
      const index = row * DOT_COLUMNS + column
      const baseX = ((column + 0.5) / DOT_COLUMNS) * 100
      const baseY = ((row + 0.5) / DOT_ROWS) * 100
      const offsetX = (row % 2 === 0 ? -0.9 : 1.1) + ((column % 3) - 1) * 0.45
      const offsetY = (column % 2 === 0 ? -0.6 : 0.7) + ((row % 3) - 1) * 0.35

      dots.push({
        id: index,
        x: clamp(baseX + offsetX, 4, 96),
        y: clamp(baseY + offsetY, 4, 96),
        tone: index % 8 === 0 ? 'accent' : index % 5 === 0 ? 'soft' : 'base',
        baseScale: 0.86 + (index % 5) * 0.03,
        baseOpacity: 0.14 + (index % 4) * 0.03,
      })
    }
  }

  return dots
}

const DOTS = buildDots()

function useMounted() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMounted(true)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  return mounted
}

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      setPrefersReducedMotion(media.matches)
    }

    update()
    media.addEventListener('change', update)

    return () => media.removeEventListener('change', update)
  }, [])

  return prefersReducedMotion
}

function useScrollProgress(disabled) {
  useEffect(() => {
    const root = document.documentElement

    if (disabled) {
      root.style.setProperty('--dm-scroll-progress', '0')
      return undefined
    }

    let frame = 0

    const update = () => {
      const limit = Math.max(window.innerHeight * 1.1, 1)
      const raw = Math.min(window.scrollY / limit, 1)
      const eased = raw * raw * (3 - 2 * raw)
      root.style.setProperty('--dm-scroll-progress', eased.toFixed(4))
    }

    const onChange = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onChange, { passive: true })
    window.addEventListener('resize', onChange)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onChange)
      window.removeEventListener('resize', onChange)
    }
  }, [disabled])
}

function useReveal(disabled, threshold = 0.2, rootMargin = '0px 0px -14% 0px') {
  const ref = useRef(null)
  const supportsObserver = typeof IntersectionObserver !== 'undefined'
  const [visible, setVisible] = useState(!supportsObserver)

  useEffect(() => {
    if (disabled || !supportsObserver) {
      return undefined
    }

    const node = ref.current

    if (!node) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [disabled, supportsObserver, threshold, rootMargin])

  return [ref, disabled || visible]
}

function useViewportSize() {
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))

  useEffect(() => {
    const update = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    update()
    window.addEventListener('resize', update)

    return () => window.removeEventListener('resize', update)
  }, [])

  return viewport
}

function usePointerSurface(disabled) {
  const [pointer, setPointer] = useState({
    active: false,
    x: 0,
    y: 0,
  })
  const frameRef = useRef(0)

  useEffect(() => () => window.cancelAnimationFrame(frameRef.current), [])

  const handlePointerMove = (event) => {
    if (disabled) {
      return
    }

    const next = {
      active: true,
      x: event.clientX,
      y: event.clientY,
    }

    window.cancelAnimationFrame(frameRef.current)
    frameRef.current = window.requestAnimationFrame(() => {
      setPointer(next)
    })
  }

  const handlePointerLeave = () => {
    if (disabled) {
      return
    }

    window.cancelAnimationFrame(frameRef.current)
    setPointer((current) =>
      current.active
        ? {
            ...current,
            active: false,
          }
        : current,
    )
  }

  return {
    pointer,
    handlePointerLeave,
    handlePointerMove,
  }
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" focusable="false">
      <path d="M3.25 12.75L12.75 3.25" />
      <path d="M6.5 3.25H12.75V9.5" />
    </svg>
  )
}

function SurfaceDots({ pointer, reducedMotion }) {
  const viewport = useViewportSize()
  const radius = Math.min(viewport.width, viewport.height) * 0.18

  return (
    <div className="dm-dots" aria-hidden="true">
      <span className="dm-dots__orb dm-dots__orb--left" />
      <span className="dm-dots__orb dm-dots__orb--right" />

      {DOTS.map((dot) => {
        const dotX = (dot.x / 100) * viewport.width
        const dotY = (dot.y / 100) * viewport.height

        let shiftX = 0
        let shiftY = 0
        let scale = dot.baseScale
        let opacity = dot.baseOpacity

        if (pointer.active && !reducedMotion) {
          const dx = pointer.x - dotX
          const dy = pointer.y - dotY
          const distance = Math.hypot(dx, dy)
          const influence = Math.max(0, 1 - distance / radius)

          shiftX = clamp(dx * influence * 0.1, -14, 14)
          shiftY = clamp(dy * influence * 0.1, -14, 14)
          scale = clamp(dot.baseScale - influence * 0.72, 0.18, 1)
          opacity = clamp(dot.baseOpacity + influence * 0.46, 0.08, 0.82)
        }

        return (
          <span
            key={dot.id}
            className={`dm-dot dm-dot--${dot.tone}`}
            style={{
              '--dot-shift-x': `${shiftX}px`,
              '--dot-shift-y': `${shiftY}px`,
              '--dot-scale': scale,
              '--dot-opacity': opacity,
              '--dot-x': `${dot.x}%`,
              '--dot-y': `${dot.y}%`,
            }}
          />
        )
      })}
    </div>
  )
}

function SectionIntro({ kicker, title, copy, centered = false, note }) {
  return (
    <div className={`dm-section__intro ${centered ? 'dm-section__intro--center' : ''}`}>
      <p className="dm-kicker">{kicker}</p>
      <h2 className="dm-section__title">{title}</h2>
      <p className="dm-section__copy">{copy}</p>
      {note ? <p className="dm-section__note">{note}</p> : null}
    </div>
  )
}

function HeroPanel({ visible }) {
  return (
    <aside className={`dm-hero__panel ${visible ? 'is-visible' : ''}`}>
      <div className="dm-hero__panel-card">
        <p className="dm-hero__panel-label">Brand signature</p>

        <div className="dm-hero__panel-list">
          {HERO_SIGNALS.map((item) => (
            <article key={item.title} className="dm-hero__panel-item">
              <strong>{item.title}</strong>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </aside>
  )
}

function App() {
  const mounted = useMounted()
  const reducedMotion = usePrefersReducedMotion()
  const heroVisible = mounted || reducedMotion

  useDocumentTitle('Divami | Innovation Alchemy for digital products')
  useScrollProgress(reducedMotion)

  const [approachRef, approachVisible] = useReveal(reducedMotion)
  const [offeringsRef, offeringsVisible] = useReveal(reducedMotion)
  const [casesRef, casesVisible] = useReveal(reducedMotion)
  const [insightsRef, insightsVisible] = useReveal(reducedMotion)
  const [aboutRef, aboutVisible] = useReveal(reducedMotion)
  const { pointer, handlePointerLeave, handlePointerMove } = usePointerSurface(reducedMotion)

  return (
    <div
      className={`dm-page ${mounted ? 'is-ready' : ''} ${reducedMotion ? 'reduce-motion' : ''}`}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
    >
      <SurfaceDots pointer={pointer} reducedMotion={reducedMotion} />

      <header className="dm-header">
        <div className="dm-container dm-header__inner">
          <a className="dm-brand" href="#home" aria-label="Divami home">
            <span className="dm-brand__mark" aria-hidden="true" />
            <span className="dm-brand__text">divami</span>
          </a>

          <nav className="dm-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`${item.active ? 'is-active' : ''}`.trim()}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="dm-button dm-button--ghost dm-header__cta" href="#case-studies">
            Explore work
            <ArrowIcon />
          </a>
        </div>
      </header>

      <main>
        <section className={`dm-hero ${heroVisible ? 'is-visible' : ''}`} id="home">
          <div className="dm-container dm-hero__inner">
            <div className="dm-hero__content">
              <p className={`dm-kicker dm-hero__eyebrow ${heroVisible ? 'is-visible' : ''}`}>
                Divami choice
              </p>

              <h1 className={`dm-hero__title ${heroVisible ? 'is-visible' : ''}`}>
                <span className="dm-hero__line dm-hero__line--accent">Innovation Alchemy</span>
                <span className="dm-hero__line">for products that need</span>
                <span className="dm-hero__line">trust to scale.</span>
              </h1>

              <p className={`dm-hero__lede ${heroVisible ? 'is-visible' : ''}`}>
                Strategy, interface design, and delivery alignment for teams that need
                enterprise credibility without losing a human feel.
              </p>

              <div className={`dm-hero__actions ${heroVisible ? 'is-visible' : ''}`}>
                <a className="dm-button dm-button--outline" href="#case-studies">
                  See case studies
                  <ArrowIcon />
                </a>
                <a className="dm-button dm-button--ghost" href="#offerings">
                  View offerings
                  <ArrowIcon />
                </a>
              </div>

              <div className={`dm-hero__chips ${heroVisible ? 'is-visible' : ''}`}>
                <span className="dm-chip">Product strategy</span>
                <span className="dm-chip">Experience design</span>
                <span className="dm-chip">Design systems</span>
              </div>
            </div>

            <HeroPanel visible={heroVisible} />
          </div>
        </section>

        <section
          ref={approachRef}
          className={`dm-section dm-section--dark dm-approach ${approachVisible ? 'is-visible' : ''}`}
          id="approach"
        >
          <div className="dm-container dm-approach__layout">
            <SectionIntro
              kicker="Approach"
              title="We start with the decision tree, then design the surface."
              copy="The point is not decoration. It is clarity: what matters, who decides, where friction sits, and how the system stays coherent as it scales."
              note="Dark sections create rhythm, not drama."
            />

            <div className="dm-approach__cards">
              {APPROACH_STEPS.map((item) => (
                <article key={item.number} className="dm-step">
                  <div className="dm-step__top">
                    <span className="dm-step__number">{item.number}</span>
                    <span className="dm-step__label">Approach</span>
                  </div>
                  <h3 className="dm-step__title">{item.title}</h3>
                  <p className="dm-step__copy">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          ref={offeringsRef}
          className={`dm-section dm-section--light dm-offerings ${offeringsVisible ? 'is-visible' : ''}`}
          id="offerings"
        >
          <div className="dm-container">
            <SectionIntro
              centered
              kicker="Offerings"
              title="Offerings that keep the product story coherent."
              copy="From first positioning pass to the final interaction rules, each layer is designed to support the next."
            />

            <div className="dm-offerings__grid">
              {OFFERINGS.map((item) => (
                <article key={item.number} className={`dm-offering dm-offering--${item.span}`}>
                  <div className="dm-offering__top">
                    <span className="dm-offering__number">{item.number}</span>
                    <span className="dm-offering__tag">{item.title}</span>
                  </div>

                  <p className="dm-offering__copy">{item.copy}</p>

                  <ul className="dm-offering__list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          ref={casesRef}
          className={`dm-section dm-section--dark dm-cases ${casesVisible ? 'is-visible' : ''}`}
          id="case-studies"
        >
          <div className="dm-container">
            <SectionIntro
              centered
              kicker="Case studies"
              title="Case studies built around outcomes, not decoration."
              copy="The centerpiece is the result: clearer funnels, calmer workflows, and less work needed to explain what the product is doing."
            />

            <div className="dm-cases__metrics">
              {CASE_METRICS.map((item) => (
                <article key={item.value} className="dm-metric">
                  <strong className="dm-metric__value">{item.value}</strong>
                  <p className="dm-metric__label">{item.label}</p>
                </article>
              ))}
            </div>

            <div className="dm-cases__grid">
              {CASE_STUDIES.map((item) => (
                <article key={item.tag} className={`dm-case dm-case--${item.span}`}>
                  <p className="dm-case__tag">{item.tag}</p>
                  <h3 className="dm-case__title">{item.title}</h3>
                  <p className="dm-case__copy">{item.copy}</p>
                  <p className="dm-case__result">{item.result}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          ref={insightsRef}
          className={`dm-section dm-section--light dm-insights ${insightsVisible ? 'is-visible' : ''}`}
          id="insights"
        >
          <div className="dm-container">
            <SectionIntro
              centered
              kicker="Insights"
              title="Insights that show how we think."
              copy="Editorial structure, calm motion, and systems thinking create products people can read quickly and trust immediately."
            />

            <div className="dm-insights__grid">
              {INSIGHTS.map((item) => (
                <article key={item.tag} className={`dm-article dm-article--${item.span}`}>
                  <p className="dm-article__tag">{item.tag}</p>
                  <h3 className="dm-article__title">{item.title}</h3>
                  <p className="dm-article__copy">{item.copy}</p>
                  <span className="dm-article__meta">Read time 6 min</span>
                </article>
              ))}

              <aside className="dm-quote">
                <p className="dm-quote__copy">
                  The best interfaces reduce the amount of explaining a team has to do.
                </p>
                <p className="dm-quote__meta">A design system only matters when the page feels calmer because of it.</p>
              </aside>
            </div>
          </div>
        </section>

        <section
          ref={aboutRef}
          className={`dm-section dm-section--dark dm-about ${aboutVisible ? 'is-visible' : ''}`}
          id="about"
        >
          <div className="dm-container dm-about__layout">
            <div className="dm-about__story">
              <SectionIntro
                kicker="About"
                title="A trusted outcomes partner with a design studio's eye."
                copy="Divami works where product complexity, enterprise credibility, and human clarity need to align. We care about what the interface says, how it moves, and what the team can ship with it."
              />

              <div className="dm-about__actions">
                <a className="dm-button dm-button--outline" href="#approach">
                  Review the approach
                  <ArrowIcon />
                </a>
                <a className="dm-button dm-button--ghost" href="#home">
                  Back to top
                  <ArrowIcon />
                </a>
              </div>
            </div>

            <div className="dm-about__values">
              {ABOUT_VALUES.map((item) => (
                <article key={item.title} className="dm-value">
                  <h3 className="dm-value__title">{item.title}</h3>
                  <p className="dm-value__copy">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>

          <footer className="dm-footer dm-container">
            <div className="dm-footer__brand">
              <span className="dm-brand__mark" aria-hidden="true" />
              <span>divami</span>
            </div>

            <p className="dm-footer__copy">
              Editorial product design for teams that need clarity, pace, and measurable lift.
            </p>
          </footer>
        </section>
      </main>
    </div>
  )
}

export default App
