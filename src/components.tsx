import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
import { industryWorkflows, trustPoints } from './siteContent'

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

// Fade-up reveal on scroll. Content is visible without JS (see the
// noscript style in index.html), under reduced motion, and after a
// fallback timeout if IntersectionObserver never fires.
export function Reveal({ as: Tag = 'div', className = '', id, children }: { as?: ElementType; className?: string; id?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || visible) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' })
    observer.observe(el)
    const fallback = window.setTimeout(() => setVisible(true), 2500)
    return () => { observer.disconnect(); window.clearTimeout(fallback) }
  }, [visible])
  return <Tag ref={ref} id={id} className={`reveal${visible ? ' is-visible' : ''} ${className}`}>{children}</Tag>
}

export function Logo() { return <a href="#top" className="brand brand-image" aria-label="Oblivion Automation home"><svg className="brand-mark-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="14" fill="#172f42" /><circle cx="30" cy="34" r="15" fill="none" stroke="#f3eee4" strokeWidth="6" /><circle cx="47" cy="17" r="6" fill="#d96e56" /></svg><span className="brand-copy"><b>OBLIVION <i>AUTOMATION</i></b></span></a> }


const heroMessages = [
  'Hi, do you open on Saturdays? My tooth has been hurting since yesterday.',
  'Hello, can you deliver to East Legon today? How much is the fee?',
  'Good evening, is the 2-bedroom at Osu still available for viewing?',
]

export function WorkflowCanvas() {
  const [expanded, setExpanded] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const [typed, setTyped] = useState(heroMessages[0])
  const [activeStep, setActiveStep] = useState(-1)
  const [inView, setInView] = useState(true)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [selected, setSelected] = useState(3)
  const nodes = [
    { icon: '✉', label: 'Enquiry arrives', sub: 'WhatsApp · 9:04pm', detail: 'A customer messages the way they already do. Nothing changes for them.' },
    { icon: '✓', label: 'Check approved info', sub: 'Hours · services · rules', detail: 'Prices, hours and policies come only from information you approved. No approved fact, no invented answer.' },
    { icon: '✳', label: 'Classify & draft', sub: 'Intent + urgency', agent: true, detail: 'The message is sorted by intent and urgency, and a reply is drafted in your voice — urgent or unclear goes straight to a person.' },
    { icon: '✋', label: 'Ask for approval', sub: 'Owner decides', human: true, detail: 'Your team reads the draft and approves, edits, or takes over. Nothing goes out until your team says yes.' },
  ]
  useEffect(() => {
    const el = wrapRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (reducedMotion || !inView) return
    let cancelled = false
    const wait = (ms: number) => new Promise<void>(resolve => window.setTimeout(resolve, ms))
    async function run() {
      let index = 0
      await wait(1400)
      while (!cancelled) {
        const message = heroMessages[index % heroMessages.length]
        setActiveStep(-1)
        setTyped('')
        await wait(350)
        for (let i = 1; i <= message.length && !cancelled; i++) {
          setTyped(message.slice(0, i))
          await wait(26)
        }
        await wait(420)
        for (let step = 0; step < 4 && !cancelled; step++) {
          setActiveStep(step)
          await wait(680)
        }
        if (cancelled) break
        setActiveStep(4)
        await wait(2400)
        index++
      }
    }
    run()
    return () => { cancelled = true }
  }, [reducedMotion, inView])
  return <div className="workflow-workspace"><div className="workspace-bar"><span className="workspace-dots" aria-hidden="true"><i /><i /><i /></span><span className="workspace-title">Customer enquiry workflow</span><span className="workspace-label">Illustrative workflow demonstration</span></div><div ref={wrapRef} className={`canvas-wrap workspace-canvas${expanded ? ' is-expanded' : ''}`}>
    <div className="hero-message" aria-hidden="true">
      <span className="hero-message-avatar">✉</span>
      <span className="hero-message-text">{typed}<i className="hero-caret" /></span>
      <span className="hero-message-time">9:04pm</span>
    </div>
    <div className="canvas-flow" aria-label="Example workflow: enquiry arrives, approved information is checked, the message is classified and a reply drafted, then the owner approves before anything is sent.">
      {nodes.map((n, i) => <div className="canvas-step" key={n.label} style={{ animationDelay: `${0.15 + i * 0.14}s` }}>
        {i > 0 && <span className={`canvas-link${activeStep >= i ? ' is-live' : ''}`} aria-hidden="true" style={{ animationDelay: `${0.05 + i * 0.14}s` }} />}
        <button type="button" aria-pressed={selected === i} aria-label={`${n.label} — show explanation`} onClick={() => setSelected(i)} className={`canvas-node${n.human ? ' node-approval' : ''}${n.agent ? ' node-agent' : ''}${activeStep === i ? ' is-active' : ''}${activeStep > i ? ' is-done' : ''}${selected === i ? ' is-selected' : ''}`}>
          <span className="canvas-node-icon" aria-hidden="true">{n.icon}</span>
          <b>{n.label}</b><small>{n.sub}</small>
          <span className="canvas-port port-in" aria-hidden="true" /><span className="canvas-port port-out" aria-hidden="true" />
          <span className="canvas-check" aria-hidden="true">✓</span>
        </button>
        {n.agent && <div className="canvas-subnodes" aria-hidden="true">
          <span><i>Approved facts</i><em>GROUNDING</em></span>
          <span><i>Calendar</i><em>TOOL</em></span>
          <span><i>Lead log</i><em>TOOL</em></span>
        </div>}
      </div>)}
      <div className="canvas-step canvas-expand-step" style={{ animationDelay: '0.85s' }}>
        <span className={`canvas-link${activeStep >= 4 ? ' is-live' : ''}`} aria-hidden="true" style={{ animationDelay: '0.75s' }} />
        <span className="canvas-click-tag" aria-hidden="true">CLICK HERE</span>
        <button type="button" className="canvas-expand" aria-expanded={expanded} aria-controls="canvas-branches" aria-label="Reveal what happens after approval" onClick={() => setExpanded(v => !v)}>{expanded ? '−' : '+'}</button>
      </div>
    </div>
    {expanded && <div className="canvas-branches" id="canvas-branches" role="status">
      <div className="branch branch-yes" style={{ animationDelay: '0.15s' }}><b>Approved</b><span>Reply sent → lead logged → follow-up set</span></div>
      <div className="branch branch-no" style={{ animationDelay: '0.3s' }}><b>Not yet</b><span>Draft held → owner reminded → nothing reaches the customer</span></div>
    </div>}
    <div className="workspace-detail" role="status"><b>{nodes[selected].label}</b><span>{nodes[selected].detail}</span></div>
    <p className="workflow-strip-note">Built for dental &amp; medical clinics, logistics &amp; dispatch, and real estate agencies — <a href="#sandbox">try the sample</a> or <a href="#services">find your task</a>.</p>
  </div></div>
}


export function IndustryWorkflows() {
  const reducedMotion = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hoverPaused, setHoverPaused] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [execStep, setExecStep] = useState(-1)
  const pausedRef = useRef(false)
  pausedRef.current = paused
  const [panelInView, setPanelInView] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const rotationPaused = paused || hoverPaused || Boolean(reducedMotion)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) { setPanelInView(true); return }
    const observer = new IntersectionObserver(([entry]) => setPanelInView(entry.isIntersecting), { threshold: 0.2 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (reducedMotion || !panelInView) return
    let cancelled = false
    const wait = (ms: number) => new Promise<void>(resolve => window.setTimeout(resolve, ms))
    async function run() {
      await wait(700)
      while (!cancelled) {
        for (let step = 0; step < 5 && !cancelled; step++) {
          while (pausedRef.current && !cancelled) await wait(200)
          if (cancelled) break
          setExecStep(step)
          let elapsed = 0
          while (elapsed < 780 && !cancelled) {
            await wait(120)
            if (!pausedRef.current) elapsed += 120
          }
        }
        if (cancelled) break
        setExecStep(5)
        let held = 0
        while (held < 2200 && !cancelled) {
          await wait(200)
          if (!pausedRef.current) held += 200
        }
        if (cancelled) break
        setExecStep(-1)
        await wait(650)
      }
    }
    run()
    return () => { cancelled = true }
  }, [reducedMotion, panelInView, active])
  useEffect(() => { if (rotationPaused) return; const id = window.setInterval(() => setActive(a => (a + 1) % industryWorkflows.length), 7000); return () => window.clearInterval(id) }, [rotationPaused])
  const wf = industryWorkflows[active]
  function onTabKeyDown(event: React.KeyboardEvent, index: number) {
    let next: number | null = null
    if (event.key === 'ArrowRight') next = (index + 1) % industryWorkflows.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + industryWorkflows.length) % industryWorkflows.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = industryWorkflows.length - 1
    if (next === null) return
    event.preventDefault()
    setActive(next)
    setPaused(true)
    tabRefs.current[next]?.focus()
  }
  return <section ref={sectionRef} className="workflows section" id="workflows"><div className="container">
    <div className="section-heading centered"><span className="kicker">SEE YOUR WORKFLOW</span><h2>Built for the way<br />your customers already message you.</h2><p>Pick your business. This is the exact path every enquiry takes — classified, drafted from information you approve, and sent only when your team says yes.</p></div>
    <div className="workflow-tabs" role="tablist" aria-label="Industry workflows">{industryWorkflows.map((w, i) => <button key={w.id} ref={el => { tabRefs.current[i] = el }} id={`workflow-tab-${w.id}`} type="button" role="tab" aria-selected={i === active} aria-controls={`workflow-panel-${w.id}`} tabIndex={i === active ? 0 : -1} className={i === active ? 'active' : ''} onClick={() => { setActive(i); setPaused(true) }} onKeyDown={event => onTabKeyDown(event, i)}>{w.tab}</button>)}<button type="button" className={`workflow-pause${paused ? ' is-paused' : ''}${hoverPaused && !paused ? ' is-hover-paused' : ''}`} aria-pressed={paused} onClick={() => setPaused(v => !v)}><span className="pause-icon" aria-hidden="true"><i /><i /></span><span className="pause-label">{paused ? 'Resume rotation' : hoverPaused ? 'Rotation held' : 'Pause rotation'}</span>{!paused && <span className="pause-live-dot" aria-hidden="true" />}{!paused && !reducedMotion && <span className="pause-progress" key={active} aria-hidden="true" />}</button></div>
    <div className="workflow-panel" key={wf.id} id={`workflow-panel-${wf.id}`} role="tabpanel" aria-labelledby={`workflow-tab-${wf.id}`} onMouseEnter={() => setHoverPaused(true)} onMouseLeave={() => setHoverPaused(false)} onFocus={() => setHoverPaused(true)} onBlur={() => setHoverPaused(false)}>
      <h3>{wf.title}</h3>
      <div className="workflow-canvas">{wf.nodes.map((n, i) => <div className="workflow-step" key={n[1]} style={{ animationDelay: `${i * 0.13}s` }}><div className={`workflow-node${i === wf.nodes.length - 1 ? ' workflow-node-final' : ''}${execStep === i ? ' is-active' : ''}${execStep > i ? ' is-done' : ''}`}><span className="workflow-node-icon" aria-hidden="true">{n[0]}</span><b>{n[1]}</b><small>{n[2]}</small><span className="workflow-check" aria-hidden="true">✓</span></div>{i < wf.nodes.length - 1 && <span className={`workflow-link${execStep > i ? ' is-live' : ''}`} aria-hidden="true" />}</div>)}</div>
      <div className={`workflow-subs${execStep >= 2 && execStep <= 3 ? ' is-lit' : ''}`} aria-hidden="true">{wf.subs.map(s2 => <span key={s2}>{s2}</span>)}</div>
      <p className="workflow-outcome">{wf.outcome}</p>
    </div>
  </div></section>
}


export function TrustSection() {
  const [active, setActive] = useState(0)
  const point = trustPoints[Math.max(active, 0)]
  return <section className="trust section" id="trust"><div className="container trust-grid">
    <div className="trust-copy">
      <span className="kicker">SEE + UNDERSTAND + TRUST</span>
      <h2>See every decision.<br />Approve every reply.</h2>
      <p className="trust-lead">Every enquiry is classified, drafted from information you approve, and held for a person when it matters.</p>
      <div className="trust-accordions">{trustPoints.map((t, i) => <div key={t.title} className={`trust-item${i === active ? ' active' : ''}`}><button type="button" id={`trust-button-${i}`} aria-expanded={i === active} aria-controls={`trust-panel-${i}`} onClick={() => setActive(i === active ? -1 : i)}>{t.title}<span aria-hidden="true">{i === active ? '−' : '+'}</span></button><div className={`trust-panel${i === active ? ' is-open' : ''}`}><div className="trust-panel-inner"><p id={`trust-panel-${i}`} role="region" aria-labelledby={`trust-button-${i}`} aria-hidden={i !== active}>{t.body}</p></div></div></div>)}</div>
    </div>
    <div className="trust-canvas" aria-label="Example workflow run showing checks and human approval">
      <div className="trust-note trust-note-top" key={point.note[0]}><small>{point.note[0]}</small><p>{point.note[1]}</p></div>
      <div className="trust-flow">
        <div className="trust-node trust-step-1"><span aria-hidden="true">✉</span><b>New enquiry</b><small>WhatsApp</small><i className="trust-check" aria-hidden="true">✓</i></div>
        <span className="trust-link" aria-hidden="true" />
        <div className="trust-node trust-node-wide trust-step-2"><span aria-hidden="true">✳</span><b>Classify &amp; draft</b><small>Approved facts only</small><i className="trust-check" aria-hidden="true">✓</i></div>
        <span className="trust-link" aria-hidden="true" />
        <div className="trust-node trust-node-final trust-step-3"><span aria-hidden="true">✋</span><b>Ask the owner</b><small>Approve · edit · take over</small><i className="trust-check" aria-hidden="true">✓</i></div>
      </div>
      <div className="trust-subs" aria-hidden="true"><span>✓ Approved facts</span><span>✓ Calendar</span><span>✓ Lead log</span><span className="trust-sub-held">Held: discounts &amp; promises</span></div>
      <p className="trust-caption">A run, replayed. Green means checked. Held means a person decides.</p>
    </div>
  </div></section>
}
