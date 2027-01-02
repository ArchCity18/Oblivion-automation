import { useEffect, useRef, useState } from 'react'
import { contactEmail, contactWhatsAppDisplay, offers } from './siteContent'
import { businesses, workflowSteps, type Industry, type Scenario } from './demoData'
import { CopyButton, Icon, IndustryWorkflows, Logo, Reveal, ToastProvider, TrustSection, WorkflowCanvas, usePrefersReducedMotion } from './components'
import { classifyDemoMessage } from './demoClassifier'
import { conversationMessage, whatsappHref } from './whatsapp'
import { ActCta, ContactSection, FinalCtaSection, FounderSection, NextStepsSection, PricingSection, ProofSection } from './ConversionSections'






export default function App() {
  const reduced = usePrefersReducedMotion()
  const [industry, setIndustry] = useState<Industry>('clinic')
  const [conversation, setConversation] = useState<{ question: Scenario; answer?: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [pipeline, setPipeline] = useState(0)
  const [clock, setClock] = useState('')
  const [customPrompt, setCustomPrompt] = useState('')
  const [contactInView, setContactInView] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [heroInView, setHeroInView] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [currentSection, setCurrentSection] = useState('')
  const timers = useRef<number[]>([])
  const intakeSection = useRef<HTMLDivElement | null>(null)
  const business = businesses[industry]
  useEffect(() => {
    const section = intakeSection.current
    if (!section || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setContactInView(entry.isIntersecting), { threshold: 0.08 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  useEffect(() => { const hero = document.querySelector('.hero'); if (!hero || !('IntersectionObserver' in window)) return; const o = new IntersectionObserver(([e]) => setHeroInView(e.isIntersecting), { threshold: 0.12 }); o.observe(hero); return () => o.disconnect() }, [])
  useEffect(() => { const update = () => setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })); update(); const id = window.setInterval(update, 30000); return () => clearInterval(id) }, [])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])
  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 24); const max = document.documentElement.scrollHeight - window.innerHeight; setScrollProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onMove = (event: MouseEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>('.price-card,.service-detail-card,.next-steps-grid li')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('mousemove', onMove) }
  }, [])
  useEffect(() => {
    const labels: Record<string, string> = { sandbox: 'See it work', workflows: 'Solutions', pricing: 'Pricing', about: 'About', contact: 'Questions' }
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => { for (const e of entries) if (e.isIntersecting) setCurrentSection(labels[e.target.id] ?? '') }, { rootMargin: '-35% 0px -55% 0px' })
    Object.keys(labels).forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  // CTA receipt: WhatsApp taps get a brief pressed/loading settle so
  // slow data never looks like nothing happened. Navigation is never
  // delayed or blocked — this is visual confirmation only.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const el = (event.target as HTMLElement).closest<HTMLElement>('a[href*="wa.me"],[data-cta]')
      if (!el || el.classList.contains('is-cta-loading')) return
      el.classList.add('is-cta-loading'); el.setAttribute('aria-busy', 'true')
      window.setTimeout(() => { el.classList.remove('is-cta-loading'); el.removeAttribute('aria-busy') }, 1100)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  function resetDemo() { timers.current.forEach(window.clearTimeout); timers.current = []; setConversation(null); setBusy(false); setPipeline(0); setCustomPrompt('') }
  function openAudit(message: string, source: string) { window.open(whatsappHref(message, source), '_blank', 'noopener,noreferrer') }
  function chooseIndustry(next: Industry) { timers.current.forEach(window.clearTimeout); timers.current = []; setIndustry(next); setConversation(null); setBusy(false); setPipeline(0); setCustomPrompt('') }
  function buildCustomScenario(text: string): Scenario {
    const result = classifyDemoMessage(industry, text)
    return {
      prompt: text,
      reply: result.reply,
      intent: result.topics?.includes('general enquiry') ? 'unclear' : result.intent,
      value: text.slice(0, 120),
      next: result.next,
      handling: result.handling,
      extracted: result.extracted,
    }
  }
  function handleCustomSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = customPrompt.trim()
    if (!trimmed || busy) return
    setCustomPrompt('')
    ask(buildCustomScenario(trimmed))
  }
  function ask(question: Scenario) { if (busy) return; timers.current.forEach(window.clearTimeout); setConversation({ question }); setBusy(true); setPipeline(0); timers.current = workflowSteps.map((_, i) => window.setTimeout(() => setPipeline(i + 1), reduced ? (i + 1) * 55 : (i + 1) * 210)); timers.current.push(window.setTimeout(() => { setConversation({ question, answer: question.reply }); setPipeline(workflowSteps.length); setBusy(false) }, reduced ? 430 : 1650)) }
  const summaryFields = conversation?.question.extracted ?? {}
  const summaryRequest = summaryFields.request ?? conversation?.question.intent.replaceAll('_', ' ') ?? 'Run a sample enquiry to see a summary.'
  const summaryDay = summaryFields.preferred_day ?? 'Not specified'
  const summaryNext = conversation?.question.next ?? 'A next step will appear after the sample runs.'

  return <ToastProvider><div className="site-shell" id="top">
    <a className="skip-link" href="#main-content">Skip to main content</a><div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress})` }} /></div>
    <header className={`site-header review-header${scrolled ? ' is-scrolled' : ''}`}><div className="container site-header-inner"><Logo /><button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(v => !v)}><Icon name={menuOpen ? 'close' : 'menu'} size={22} /></button><nav id="main-nav" className={`review-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation"><a href="#sandbox" onClick={() => setMenuOpen(false)}>See it work</a><a href="#workflows" onClick={() => setMenuOpen(false)}>Solutions</a><a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a className="button button-primary site-header-cta" href={whatsappHref('Hi Oblivion Automation, I’d like to book a free workflow audit for my business.', 'header')} target="_blank" rel="noopener noreferrer">Book your free workflow audit</a></nav></div></header>
    <main id="main-content">
      <section className="hero hero-canvas">
        <div className="container hero-center">
          <div className="hero-copy hero-enter">
            <div className="eyebrow"><span className="hero-wordmark">OBLIVION AUTOMATION</span><span className="eyebrow-rest"><span aria-hidden="true">/ </span>CUSTOMER ENQUIRY AUTOMATION FOR SMALL TEAMS IN GHANA</span></div>
            <h1>Reply to the next customer.<br /><span className="hero-accent">Stay in control of every reply.</span></h1>
            <p className="hero-lead">It’s 9pm. A customer messages your business on WhatsApp — and nobody sees it until morning. By then, they’ve gone elsewhere. We answer at once with a short note you approved in advance — received, opening time, what to do in an emergency — and draft the real reply from answers you approved, ready for your team to approve in the morning. Nobody left on read. Nobody approving at midnight.</p>
            <div className="hero-actions"><a className="button button-primary button-pill" href={whatsappHref('Hi Oblivion Automation, I’d like to book a free workflow audit for my business.', 'hero')} target="_blank" rel="noopener noreferrer">Book your free workflow audit</a><a className="button button-quiet button-pill" href="#sandbox">Try a sample enquiry</a></div>
            <ul className="hero-proof" aria-label="How the service works"><li><span className="hero-check" aria-hidden="true"><Icon name="check" size={13} /></span>Answers use information you approve</li><li><span className="hero-check" aria-hidden="true"><Icon name="check" size={13} /></span>Your team handles the exceptions</li><li><span className="hero-check" aria-hidden="true"><Icon name="check" size={13} /></span>Urgent cases go straight to a person</li></ul>
          </div>
          <WorkflowCanvas />
        </div>
      </section>

      <Reveal as="section" className="sandbox section" id="sandbox"><div className="container"><div className="section-heading"><div><span className="kicker">ACT 2 · SEE THE FIX</span><h2>Try a question.<br /><span>See how the team gets it.</span></h2></div><p>Type a message the way your customers actually write. This sample runs on example rules on this page — not connected to live AI or WhatsApp, and nothing you type is sent or saved.</p></div>
        <div className="sandbox-window"><div className="window-bar"><div className="window-brand"><span className="window-mark">O</span> YOUR CUSTOMER CONVERSATION</div><div className="window-live"><i className="pulse-dot" /> INTERACTIVE SAMPLE</div></div>
          <div className="sandbox-grid"><aside className="scenario-panel"><span className="panel-kicker">FIRST, WHO’S GETTING IN TOUCH?</span><div className="industry-tabs" role="group" aria-label="Choose a business to preview">{(Object.keys(businesses) as Industry[]).map(key => <button key={key} type="button" aria-pressed={industry === key} className={`industry-tab ${industry === key ? 'active' : ''}`} onClick={() => chooseIndustry(key)}><span aria-hidden="true"><Icon name={key === 'clinic' ? 'clinic' : key === 'logistics' ? 'dispatch' : 'home'} size={17} /></span>{businesses[key].name}</button>)}</div><div className="prompt-title">WHAT MIGHT THEY ASK?</div><div className="prompt-list">{business.scenarios.map((scenario, index) => <button type="button" key={scenario.prompt} className="prompt-button" disabled={busy} onClick={() => ask(scenario)}><span aria-hidden="true">0{index + 1}</span>{scenario.prompt}<b aria-hidden="true"><Icon name="arrow-up-right" size={15} /></b></button>)}</div></aside>
            <div className="chat-panel"><div className="chat-top"><div className="chat-avatar"><Icon name={industry === 'clinic' ? 'clinic' : industry === 'logistics' ? 'dispatch' : 'home'} size={19} /></div><div><b>{business.chatName}</b><small>SAMPLE BUSINESS</small></div></div><div className="chat-thread"><div className="day-chip">TODAY</div>{!conversation && <div className="chat-welcome"><span><Icon name="spark" size={17} /></span><b>Hi there 👋</b><p>Thanks for getting in touch with {business.chatName}. What can we help you with?</p><small>Pick one of the questions to see a sample conversation.</small></div>}{conversation && <><div className="bubble bubble-user"><span className="bubble-sender">Customer</span>{conversation.question.prompt}<small>{clock} · EXAMPLE</small></div>{busy && <div className="typing-bubble" aria-hidden="true"><i /><i /><i /><span>PUTTING TOGETHER A HELPFUL REPLY…</span></div>}{conversation.answer && <div className="bubble bubble-agent"><span className="bubble-sender">{business.chatName}</span>{conversation.answer}<small>{clock} · SAMPLE REPLY</small></div>}</>}</div><form className="chat-composer" onSubmit={handleCustomSubmit}><input type="text" value={customPrompt} maxLength={500} autoComplete="off" onChange={e => setCustomPrompt(e.target.value)} placeholder={`Message ${business.chatName}…`} aria-label={`Message ${business.chatName}`} aria-describedby="sample-privacy-note" disabled={busy} /><button type="submit" disabled={busy || !customPrompt.trim()} aria-label="Send message"><Icon name="arrow-up" size={19} /></button></form><p className="sample-privacy-note" id="sample-privacy-note">Sample only — please don’t enter personal or customer details.</p></div>
            <aside className="telemetry">
              <div className="telemetry-head"><div><span className="panel-kicker">WORKFLOW PREVIEW</span><b>How this enquiry is handled</b></div><span className="trace-id">DEMONSTRATION</span></div>
              <div className="plain-summary" aria-live="polite"><b>What your team receives</b><p><strong>Customer wants:</strong> {summaryRequest}</p><p><strong>Preferred day:</strong> {summaryDay}</p><p><strong>Next step:</strong> {summaryNext}</p></div>
              <details className="pipeline-details"><summary>See the steps behind it</summary><div className="pipeline">{workflowSteps.map((step, i) => <div className={`pipeline-step ${pipeline > i ? 'complete' : pipeline === i && busy ? 'running' : ''}`} key={step}><span className="step-number">{pipeline > i ? <Icon name="check" size={14} /> : `0${i + 1}`}</span><div><b>{step}</b><small>{pipeline > i ? 'SAMPLE STEP COMPLETE' : pipeline === i && busy ? 'WORKING THROUGH EXAMPLE' : conversation ? 'UP NEXT' : 'READY FOR AN ENQUIRY'}</small></div><i className="step-indicator" /></div>)}</div></details>
              {conversation?.answer && <div className={`handling-result ${conversation.question.handling}`}><b>{conversation.question.handling === 'automated' ? 'Answered from approved information' : conversation.question.handling === 'approval' ? 'Draft ready · your team approves first' : 'Passed to a person'}</b><span>{conversation.question.handling === 'automated' ? 'A straightforward question, answered from approved information.' : conversation.question.handling === 'approval' ? 'Your team reads it first, then sends.' : 'This one goes to a person, with the full message attached.'}</span></div>}
              {conversation?.answer && conversation.question.intent === 'unclear' && <p className="demo-nomatch" role="status">That one wasn't clear enough to answer from approved information — so it goes to a person with the full message. Try one of the sample questions to see a clearer case.</p>}
              {conversation?.answer && <div className="demo-actions">
                <button type="button" className="demo-action" onClick={resetDemo}><Icon name="reset" size={15} /> Try another question</button>
                <a className="demo-action" href={`https://wa.me/?text=${encodeURIComponent('Try this sample enquiry demo from Oblivion Automation — see how a customer message gets answered with the owner still in control: https://oblivion-automation.vercel.app/#sandbox')}`} target="_blank" rel="noopener noreferrer"><Icon name="share" size={15} /> Share this sample</a>
              </div>}
            </aside>
          </div>
        </div></div></Reveal>
      <ProofSection />

      <IndustryWorkflows />
      <Reveal as="section" className="services section" id="services"><div className="container"><div className="section-heading"><div><span className="kicker">WHERE IT HELPS FIRST</span><h2>Five useful places to begin.</h2></div><p>Pick the one that sounds like your day. You don’t need all five — we start with one workflow and prove it.</p></div><ul className="service-rows">{offers.map(offer => <li key={offer.n}><span className="service-no">{offer.n}</span><div><h3>{offer.title}</h3><p>{offer.problem} {offer.gain}</p></div><button type="button" className="service-link" data-cta onClick={() => openAudit(`Hi Oblivion Automation, I’d like to book a free workflow audit — ${offer.title.toLowerCase()} sounds like our problem.`, 'act 2 services')}>This one <Icon name="arrow-up-right" size={14} /></button></li>)}</ul></div></Reveal>
      <ActCta source="act 2" line="That 9pm message gets an answer tonight — and a draft ready by morning." />

      <PricingSection openAudit={openAudit} />
      <NextStepsSection />
      <ActCta source="act 3" line="Fifteen minutes on WhatsApp. A fixed price in writing. Then you decide." />
      <TrustSection />
      <FounderSection />
      <ContactSection intakeRef={intakeSection} />
      <FinalCtaSection />
    </main>
    <footer className="site-footer"><div className="container footer-main"><div><Logo /><p>Built in Accra, for the teams who answer the messages.</p></div><nav className="footer-nav" aria-label="Footer"><a href="#sandbox">See it work</a><a href="#workflows">Solutions</a><a href="#pricing">Pricing</a><a href="#about">About</a><a href="#contact">Contact</a><a href="/privacy.html">Privacy</a></nav><div className="footer-contact"><a className="button button-primary footer-whatsapp" href={whatsappHref(conversationMessage, 'footer')} target="_blank" rel="noopener noreferrer">Book your free workflow audit <Icon name="arrow-up-right" size={15} /></a><span className="footer-phone">WhatsApp: {contactWhatsAppDisplay} <CopyButton value={contactWhatsAppDisplay} label="WhatsApp number" /></span><span className="footer-email-row"><a className="footer-email" href={`mailto:${contactEmail}`}>Email us at {contactEmail}</a> <CopyButton value={contactEmail} label="Email address" /></span></div></div><div className="container footer-bottom"><span>© 2026 OBLIVION AUTOMATION</span><span>BUILT AROUND PEOPLE. MADE TO HELP.</span><span>NO ANALYTICS COOKIES ON THIS SITE</span></div></footer>
    <div className={`mobile-contact-bar${contactInView || heroInView ? ' is-hidden' : ''}`} aria-hidden={contactInView || heroInView}><a className="button button-primary" href={whatsappHref(conversationMessage, 'mobile bar')} target="_blank" rel="noopener noreferrer" tabIndex={contactInView || heroInView ? -1 : 0}>{currentSection && <span className="mobile-bar-section">{currentSection} · </span>}Book your free workflow audit <Icon name="arrow-up-right" size={15} /></a></div>
  </div></ToastProvider>
}
