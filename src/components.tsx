import { createContext, useCallback, useContext, useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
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


// SVG icon system (UI/UX gaps P0): replaces text glyphs that render
// differently per device font. currentColor, decorative by default.
const iconPaths: Record<string, ReactNode> = {
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="M6 6l12 12M18 6L6 18" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  minus: <><path d="M5 12h14" /></>,
  check: <><path d="M5 12.5l4.5 4.5L19 7.5" /></>,
  'arrow-up': <><path d="M12 19V5M6 11l6-6 6 6" /></>,
  'arrow-up-right': <><path d="M7 17L17 7M9 7h8v8" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /></>,
  hand: <><path d="M8 12V6a1.5 1.5 0 013 0v5V4.5a1.5 1.5 0 013 0V11V5a1.5 1.5 0 013 0v7c0 5-3 8-7 8s-6-2-7.5-6L2 10.5c-.4-1.2 1.2-2 2-1L5 11V7a1.5 1.5 0 013 0v5" /></>,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 012-2h9" /></>,
  share: <><circle cx="6" cy="12" r="2.5" /><circle cx="17" cy="5" r="2.5" /><circle cx="17" cy="19" r="2.5" /><path d="M8.2 10.8l6.6-4.6M8.2 13.2l6.6 4.6" /></>,
  reset: <><path d="M4 10a8 8 0 111 6" /><path d="M4 16v-6h6" /></>,
  clinic: <><path d="M12 4v16M4 12h16" /></>,
  dispatch: <><path d="M3 12h13M13 6l6 6-6 6" /></>,
  home: <><path d="M4 11l8-7 8 7M6 9v11h12V9" /></>,
}
export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return <svg className="ui-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{iconPaths[name]}</svg>
}

// Toast receipt system: every tap that does something invisible
// (copy, share) answers visibly and to screen readers.
const ToastContext = createContext<(message: string) => void>(() => {})
export function useToast() { return useContext(ToastContext) }
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const show = useCallback((message: string) => {
    window.clearTimeout(timer.current)
    setToast({ id: Date.now(), message })
    timer.current = window.setTimeout(() => setToast(null), 2800)
  }, [])
  return <ToastContext.Provider value={show}>{children}
    <div className={`toast${toast ? ' is-shown' : ''}`} role="status" aria-live="polite" key={toast?.id ?? 'none'}>
      {toast && <><span className="toast-check"><Icon name="check" size={15} /></span>{toast.message}</>}
    </div>
  </ToastContext.Provider>
}

export function CopyButton({ value, label }: { value: string; label: string }) {
  const toast = useToast()
  const [copied, setCopied] = useState(false)
  async function copy() {
    let ok = false
    try { await navigator.clipboard.writeText(value); ok = true } catch {
      const area = document.createElement('textarea')
      area.value = value; area.style.position = 'fixed'; area.style.opacity = '0'
      document.body.appendChild(area); area.select()
      try { ok = document.execCommand('copy') } catch { ok = false }
      area.remove()
    }
    if (ok) { setCopied(true); toast(`${label} copied`); window.setTimeout(() => setCopied(false), 2000) }
    else toast(`Copy didn't work here — long-press to copy: ${value}`)
  }
  return <button type="button" className="copy-button" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`}>
    <Icon name={copied ? 'check' : 'copy'} size={15} /><span>{copied ? 'Copied' : 'Copy'}</span>
  </button>
}

export function Logo() { return <a href="#top" className="brand brand-image" aria-label="Oblivion Automation home"><svg className="brand-mark-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="14" fill="#172f42" /><circle cx="30" cy="34" r="15" fill="none" stroke="#f3eee4" strokeWidth="6" /><circle cx="47" cy="17" r="6" fill="#d96e56" /></svg><span className="brand-copy"><b>OBLIVION <i>AUTOMATION</i></b></span></a> }


const heroStories = [
  {
    message: 'Hi, do you open on Saturdays? My tooth has been hurting since yesterday.',
    ack: 'Hello, thanks for messaging. We’ve received your message and open at 8am. If the pain gets severe tonight, please call the clinic number or go to the nearest emergency unit. We’ll reply properly in the morning.',
    reply: 'Hello, thanks for messaging. Yes, we are open on Saturdays. Sorry your tooth is hurting — I have passed this to the team to confirm the earliest time we can see you.',
  },
  {
    message: 'Hello, can you deliver to East Legon today? How much is the fee?',
    ack: 'Hello, thanks for messaging. We’ve received your request and open at 8am — we’ll confirm the fee and time first thing in the morning.',
    reply: 'Hello, thanks for messaging. Yes, we can deliver to East Legon today. The team will confirm the delivery fee and time before anything is dispatched.',
  },
  {
    message: 'Good evening, is the 2-bedroom at Osu still available for viewing?',
    ack: 'Good evening, thanks for messaging. We’ve received your enquiry and open at 8am — an agent will confirm availability in the morning.',
    reply: 'Good evening, thanks for asking. The team will confirm whether the Osu 2-bedroom is still available and arrange a viewing time with you.',
  },
]

const storyPhases = ['Prompt', 'Workflow', 'Reply']

export function WorkflowCanvas() {
  const [expanded, setExpanded] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [phase, setPhase] = useState(0)
  const [story, setStory] = useState(0)
  const [typed, setTyped] = useState(heroStories[0].message)
  const [activeStep, setActiveStep] = useState(-1)
  const [chatStep, setChatStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const [restart, setRestart] = useState(0)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [selected, setSelected] = useState(3)
  const pausedRef = useRef(false)
  pausedRef.current = paused
  const inViewRef = useRef(true)
  inViewRef.current = inView
  const jumpRef = useRef<{ phase: number; story: number } | null>(null)
  const nodes = [
    { icon: 'mail', label: 'Enquiry arrives', sub: 'WhatsApp · 9:04pm', detail: 'A customer messages the way they already do. Nothing changes for them.' },
    { icon: 'check', label: 'Check approved info', sub: 'Hours · services · rules', detail: 'Prices, hours and policies come only from information you approved. No approved fact, no invented answer.' },
    { icon: 'spark', label: 'Sort & draft', sub: 'Urgent or routine', agent: true, detail: 'The message is sorted by what the customer needs and how urgent it is, and a reply is drafted in your voice — urgent or unclear goes straight to a person.' },
    { icon: 'hand', label: 'Ask for approval', sub: 'Owner decides', human: true, detail: 'After hours, only your pre-approved note has sent. The real reply waits as a draft — your team approves, edits, or takes over in the morning.' },
  ]
  useEffect(() => { setMounted(true) }, [])
  useEffect(() => {
    const el = wrapRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!mounted || reducedMotion) return
    let cancelled = false
    const tick = (ms: number) => new Promise<void>(resolve => window.setTimeout(resolve, ms))
    // Pause and off-screen both freeze the story mid-beat; resume
    // continues from the same spot instead of restarting.
    async function wait(ms: number) {
      let elapsed = 0
      while (elapsed < ms && !cancelled) {
        const slice = Math.min(25, ms - elapsed)
        await tick(slice)
        if (!pausedRef.current && inViewRef.current) elapsed += slice
      }
    }
    async function run() {
      let index = jumpRef.current?.story ?? 0
      let startPhase = jumpRef.current?.phase ?? 0
      jumpRef.current = null
      if (startPhase === 0) await wait(600)
      while (!cancelled) {
        const current = heroStories[index % heroStories.length]
        setStory(index % heroStories.length)
        if (startPhase <= 0) {
          setPhase(0)
          setActiveStep(-1)
          setChatStep(0)
          setTyped('')
          await wait(400)
          for (let i = 1; i <= current.message.length && !cancelled; i++) {
            setTyped(current.message.slice(0, i))
            await wait(32)
          }
          await wait(800)
        } else {
          setTyped(current.message)
        }
        if (cancelled) break
        if (startPhase <= 1) {
          setPhase(1)
          for (let step = 0; step < 4 && !cancelled; step++) {
            setActiveStep(step)
            await wait(800)
          }
          if (cancelled) break
          setActiveStep(4)
          await wait(1000)
        } else {
          setActiveStep(4)
        }
        if (cancelled) break
        setPhase(2)
        setChatStep(0)
        await wait(1200)
        if (cancelled) break
        setChatStep(1)
        await wait(1700)
        if (cancelled) break
        setChatStep(2)
        await wait(1100)
        if (cancelled) break
        setChatStep(3)
        await wait(2000)
        index++
        startPhase = 0
      }
    }
    run()
    return () => { cancelled = true }
  }, [mounted, reducedMotion, restart])
  function jumpTo(nextPhase: number) {
    jumpRef.current = { phase: nextPhase, story }
    setPhase(nextPhase)
    setRestart(r => r + 1)
  }
  const animated = mounted && !reducedMotion
  const current = heroStories[story]
  const panelClass = (p: number) => `story-panel${animated && phase === p ? ' is-current' : ''}`
  const panelHidden = (p: number) => animated && phase !== p
  return <div className={`workflow-workspace${paused ? ' is-story-paused' : ''}`}><div className="workspace-bar"><span className="workspace-dots" aria-hidden="true"><i /><i /><i /></span><span className="workspace-title">Customer enquiry workflow</span><span className="workspace-label">Illustrative workflow demonstration</span></div>
  <div className="story-controls">
    <div className="story-phases" role="group" aria-label="Story phases">
      {storyPhases.map((label, i) => <button key={label} type="button" className={`story-phase${phase === i ? ' is-current' : ''}`} aria-pressed={phase === i} onClick={() => jumpTo(i)}><b>{i + 1}</b> {label}</button>)}
    </div>
    <button type="button" className={`story-pause${paused ? ' is-paused' : ''}`} aria-pressed={paused} onClick={() => setPaused(v => !v)}>
      <span className="pause-icon" aria-hidden="true"><i /><i /></span>
      <span>{paused ? 'Resume story' : 'Pause story'}</span>
      {!paused && !reducedMotion && <span className="pause-live-dot" aria-hidden="true" />}
    </button>
  </div>
  <div ref={wrapRef} className={`canvas-wrap workspace-canvas story-stage${animated ? ' is-animated' : ' is-static'}${expanded ? ' is-expanded' : ''}`} data-phase={phase} data-story={story} data-chat-step={chatStep} data-active-step={activeStep}>
    <section className={panelClass(0)} aria-hidden={panelHidden(0)} aria-label="Phase 1: a customer message is typed">
      <div className="story-prompt">
        <p className="story-eyebrow">Customer message · 9:04pm</p>
        <div className="story-prompt-box" aria-hidden="true">
          <span className="story-prompt-text">{typed}<i className="hero-caret" /></span>
          <span className="story-prompt-send"><Icon name="arrow-up" size={16} /></span>
        </div>
        <p className="story-caption">A customer types the way they already do. Nothing changes for them.</p>
      </div>
    </section>
    <section className={panelClass(1)} aria-hidden={panelHidden(1)} aria-label="Phase 2: the workflow checks your approved information, sorts the message, drafts a reply and asks for approval">
      <div className="canvas-flow" aria-label="Example workflow: enquiry arrives, approved information is checked, the message is sorted and a reply drafted, then the owner approves the real reply before it is sent. After hours, only a note the owner approved in advance sends on its own.">
        {nodes.map((n, i) => <div className="canvas-step" key={n.label} style={{ animationDelay: `${0.15 + i * 0.14}s` }}>
          {i > 0 && <span className={`canvas-link${activeStep >= i ? ' is-live' : ''}`} aria-hidden="true" style={{ animationDelay: `${0.05 + i * 0.14}s` }} />}
          <button type="button" tabIndex={panelHidden(1) ? -1 : 0} aria-pressed={selected === i} aria-label={`${n.label} — show explanation`} onClick={() => setSelected(i)} className={`canvas-node${n.human ? ' node-approval' : ''}${n.agent ? ' node-agent' : ''}${activeStep === i ? ' is-active' : ''}${activeStep > i ? ' is-done' : ''}${selected === i ? ' is-selected' : ''}`}>
            <span className="canvas-node-icon" aria-hidden="true"><Icon name={n.icon} size={20} /></span>
            <b>{n.label}</b><small>{n.sub}</small>
            <span className="canvas-port port-in" aria-hidden="true" /><span className="canvas-port port-out" aria-hidden="true" />
            <span className="canvas-check" aria-hidden="true"><Icon name="check" size={13} /></span>
          </button>
          {n.agent && <div className="canvas-subnodes" aria-hidden="true">
            <span><i>Approved facts</i><em>YOUR INFO</em></span>
            <span><i>Calendar</i><em>CHECKED</em></span>
            <span><i>Lead log</i><em>SAVED</em></span>
          </div>}
        </div>)}
        <div className="canvas-step canvas-expand-step" style={{ animationDelay: '0.85s' }}>
          <span className={`canvas-link${activeStep >= 4 ? ' is-live' : ''}`} aria-hidden="true" style={{ animationDelay: '0.75s' }} />
          <span className="canvas-click-tag" aria-hidden="true">CLICK HERE</span>
          <button type="button" tabIndex={panelHidden(1) ? -1 : 0} className="canvas-expand" aria-expanded={expanded} aria-controls="canvas-branches" aria-label="Reveal what happens after approval" onClick={() => setExpanded(v => !v)}><Icon name={expanded ? 'minus' : 'plus'} size={18} /></button>
        </div>
      </div>
      {expanded && <div className="canvas-branches" id="canvas-branches" role="status">
        <div className="branch branch-yes" style={{ animationDelay: '0.15s' }}><b>Approved in the morning</b><span>Reply sent → lead logged → follow-up set</span></div>
        <div className="branch branch-no" style={{ animationDelay: '0.3s' }}><b>Not yet</b><span>Draft held → owner reminded → nothing reaches the customer</span></div>
      </div>}
      <div className="workspace-detail" role="status" key={selected}><b>{nodes[selected].label}</b><span>{nodes[selected].detail}</span></div>
    </section>
    <section className={panelClass(2)} aria-hidden={panelHidden(2)} aria-label="Phase 3: a pre-approved after-hours note sends at once, then the drafted reply is approved by the owner in the morning and sent">
      <div className="story-chat">
        <div className="story-chat-head"><span className="story-chat-avatar" aria-hidden="true"><Icon name="mail" size={17} /></span><span><b>Customer chat</b><small>Your pre-approved note sends at once. The real reply waits for morning approval.</small></span></div>
        <div className="story-bubble story-bubble-customer"><span className="story-bubble-tag">Customer · 9:04pm</span><p>{current.message}</p></div>
        {(!animated || chatStep >= 1) && <div className="story-bubble story-bubble-ack"><span className="story-bubble-tag">Sent at once · words you approved in advance</span><p>{current.ack}</p></div>}
        {chatStep === 0 && animated
          ? <div className="story-bubble story-bubble-draft story-typing" aria-hidden="true"><span className="typing-bubble"><i /><i /><i /></span><span>Drafting from approved information…</span></div>
          : <div className="story-bubble story-bubble-draft"><span className="story-bubble-tag">Draft reply</span><p>{current.reply}</p>
              <span className={`story-approval${chatStep >= 2 ? ' is-approved' : ''}${chatStep >= 3 ? ' is-sent' : ''}`}>
                {chatStep >= 3 ? 'Approved this morning · Sent' : chatStep >= 2 ? 'Approved by owner this morning' : 'Draft ready · waiting for morning approval'}
              </span>
            </div>}
      </div>
    </section>
  </div>
  <p className="workflow-strip-note story-note">Built for dental &amp; medical clinics, logistics &amp; dispatch, and real estate agencies — <a href="#sandbox">try the sample</a> or <a href="#services">find your task</a>.</p>
  </div>
}


export function IndustryWorkflows() {
  const reducedMotion = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hoverPaused, setHoverPaused] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const tabsWrapRef = useRef<HTMLDivElement | null>(null)
  const [pill, setPill] = useState<{ left: number; top: number; width: number; height: number } | null>(null)
  useEffect(() => {
    const measure = () => {
      const btn = tabRefs.current[active]
      if (btn) setPill({ left: btn.offsetLeft, top: btn.offsetTop, width: btn.offsetWidth, height: btn.offsetHeight })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])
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
    <div className="section-heading centered"><span className="kicker">SEE YOUR WORKFLOW</span><h2>Built for the way<br />your customers already message you.</h2><p>Pick your business. This is the path every enquiry takes — sorted, drafted from information you approve, and checked by your team before the real reply sends.</p></div>
    <div ref={tabsWrapRef} className="workflow-tabs has-pill" role="tablist" aria-label="Industry workflows">{pill && <span className="tab-pill" aria-hidden="true" style={{ transform: `translate(${pill.left}px, ${pill.top}px)`, width: pill.width, height: pill.height }} />}{industryWorkflows.map((w, i) => <button key={w.id} ref={el => { tabRefs.current[i] = el }} id={`workflow-tab-${w.id}`} type="button" role="tab" aria-selected={i === active} aria-controls={`workflow-panel-${w.id}`} tabIndex={i === active ? 0 : -1} className={i === active ? 'active' : ''} onClick={() => { setActive(i); setPaused(true) }} onKeyDown={event => onTabKeyDown(event, i)}>{w.tab}</button>)}<button type="button" className={`workflow-pause${paused ? ' is-paused' : ''}${hoverPaused && !paused ? ' is-hover-paused' : ''}`} aria-pressed={paused} onClick={() => setPaused(v => !v)}><span className="pause-icon" aria-hidden="true"><i /><i /></span><span className="pause-label">{paused ? 'Resume rotation' : hoverPaused ? 'Rotation held' : 'Pause rotation'}</span>{!paused && <span className="pause-live-dot" aria-hidden="true" />}{!paused && !reducedMotion && <span className="pause-progress" key={active} aria-hidden="true" />}</button></div>
    <div className="workflow-panel" key={wf.id} id={`workflow-panel-${wf.id}`} role="tabpanel" aria-labelledby={`workflow-tab-${wf.id}`} onMouseEnter={() => setHoverPaused(true)} onMouseLeave={() => setHoverPaused(false)} onFocus={() => setHoverPaused(true)} onBlur={() => setHoverPaused(false)}>
      <h3>{wf.title}</h3>
      <div className="workflow-canvas">{wf.nodes.map((n, i) => <div className="workflow-step" key={n[1]} style={{ animationDelay: `${i * 0.13}s` }}><div className={`workflow-node${i === wf.nodes.length - 1 ? ' workflow-node-final' : ''}${execStep === i ? ' is-active' : ''}${execStep > i ? ' is-done' : ''}`}><span className="workflow-node-icon" aria-hidden="true"><Icon name={['mail','check','spark','check','hand'][i]} size={19} /></span><b>{n[1]}</b><small>{n[2]}</small><span className="workflow-check" aria-hidden="true"><Icon name="check" size={13} /></span></div>{i < wf.nodes.length - 1 && <span className={`workflow-link${execStep > i ? ' is-live' : ''}`} aria-hidden="true" />}</div>)}</div>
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
      <p className="trust-lead">Every enquiry is sorted, drafted from information you approve, and held for a person when it matters.</p>
      <div className="trust-accordions">{trustPoints.map((t, i) => <div key={t.title} className={`trust-item${i === active ? ' active' : ''}`}><button type="button" id={`trust-button-${i}`} aria-expanded={i === active} aria-controls={`trust-panel-${i}`} onClick={() => setActive(i === active ? -1 : i)}>{t.title}<span aria-hidden="true"><Icon name={i === active ? 'minus' : 'plus'} size={17} /></span></button><div className={`trust-panel${i === active ? ' is-open' : ''}`}><div className="trust-panel-inner"><p id={`trust-panel-${i}`} role="region" aria-labelledby={`trust-button-${i}`} aria-hidden={i !== active}>{t.body}</p></div></div></div>)}</div>
    </div>
    <div className="trust-canvas" aria-label="Example workflow run showing checks and human approval">
      <div className="trust-note trust-note-top" key={point.note[0]}><small>{point.note[0]}</small><p>{point.note[1]}</p></div>
      <div className="trust-flow">
        <div className="trust-node trust-step-1"><span aria-hidden="true"><Icon name="mail" size={19} /></span><b>New enquiry</b><small>WhatsApp</small><i className="trust-check" aria-hidden="true"><Icon name="check" size={12} /></i></div>
        <span className="trust-link" aria-hidden="true" />
        <div className="trust-node trust-node-wide trust-step-2"><span aria-hidden="true"><Icon name="spark" size={19} /></span><b>Sort &amp; draft</b><small>Approved facts only</small><i className="trust-check" aria-hidden="true"><Icon name="check" size={12} /></i></div>
        <span className="trust-link" aria-hidden="true" />
        <div className="trust-node trust-node-final trust-step-3"><span aria-hidden="true"><Icon name="hand" size={19} /></span><b>Ask the owner</b><small>Approve · edit · take over</small><i className="trust-check" aria-hidden="true"><Icon name="check" size={12} /></i></div>
      </div>
      <div className="trust-subs" aria-hidden="true"><span><Icon name="check" size={12} /> Approved facts</span><span><Icon name="check" size={12} /> Calendar</span><span><Icon name="check" size={12} /> Lead log</span><span className="trust-sub-held">Held: discounts &amp; promises</span></div>
      <p className="trust-caption">A run, replayed. Green means checked. Held means a person decides.</p>
    </div>
  </div></section>
}
