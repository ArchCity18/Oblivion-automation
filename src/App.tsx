import { useEffect, useRef, useState } from 'react'
import { contactEmail, contactWhatsAppDisplay, offers } from './siteContent'
import { businesses, workflowSteps, type Industry, type Scenario } from './demoData'
import { IndustryWorkflows, Logo, Reveal, TrustSection, WorkflowCanvas, usePrefersReducedMotion } from './components'
import { classifyDemoMessage } from './demoClassifier'
import { conversationMessage, whatsappHref } from './whatsapp'
import { ContactSection, FinalCtaSection, FounderSection, HowItWorksSection, NextStepsSection, PricingSection, ProofSection } from './ConversionSections'






export default function App() {
  const reduced = usePrefersReducedMotion()
  const [industry, setIndustry] = useState<Industry>('clinic')
  const [conversation, setConversation] = useState<{ question: Scenario; answer?: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [pipeline, setPipeline] = useState(0)
  const [clock, setClock] = useState('')
  const [customPrompt, setCustomPrompt] = useState('')
  const [copiedJson, setCopiedJson] = useState(false)
  const [technicalOpen, setTechnicalOpen] = useState(false)
  const [contactInView, setContactInView] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [heroInView, setHeroInView] = useState(true)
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
    const onScroll = () => setScrolled(window.scrollY > 24)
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
  function openAudit(message: string, source: string) { window.open(whatsappHref(message, source), '_blank', 'noopener,noreferrer') }
  function chooseIndustry(next: Industry) { timers.current.forEach(window.clearTimeout); timers.current = []; setIndustry(next); setConversation(null); setBusy(false); setPipeline(0); setCustomPrompt('') }
  function buildCustomScenario(text: string): Scenario {
    const result = classifyDemoMessage(industry, text)
    return {
      prompt: text,
      reply: result.reply,
      intent: result.intent,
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
  async function copyLeadJson() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(leadRecord, null, 2))
      setCopiedJson(true)
      window.setTimeout(() => setCopiedJson(false), 1800)
    } catch {
      setCopiedJson(false)
    }
  }
  function ask(question: Scenario) { if (busy) return; timers.current.forEach(window.clearTimeout); setConversation({ question }); setBusy(true); setPipeline(0); timers.current = workflowSteps.map((_, i) => window.setTimeout(() => setPipeline(i + 1), reduced ? (i + 1) * 55 : (i + 1) * 210)); timers.current.push(window.setTimeout(() => { setConversation({ question, answer: question.reply }); setPipeline(workflowSteps.length); setBusy(false) }, reduced ? 430 : 1650)) }
  const leadRecord = conversation ? { demonstration_only: true, business_category: business.name, enquiry: conversation.question.prompt, identified_intent: conversation.question.intent, extracted_information: conversation.question.extracted, suggested_response: conversation.answer ?? 'Preparing a sample response…', handling: conversation.question.handling, next_step: conversation.question.next, external_services_connected: false, data_saved: false } : { demonstration_only: true, status: 'Enter an enquiry or choose a sample prompt', external_services_connected: false, data_saved: false }
  const summaryFields = conversation?.question.extracted ?? {}
  const summaryRequest = summaryFields.request ?? conversation?.question.intent.replaceAll('_', ' ') ?? 'Run a sample enquiry to see a summary.'
  const summaryDay = summaryFields.preferred_day ?? 'Not specified'
  const summaryNext = conversation?.question.next ?? 'A next step will appear after the sample runs.'

  return <div className="site-shell" id="top">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className={`site-header review-header${scrolled ? ' is-scrolled' : ''}`}><div className="container site-header-inner"><Logo /><button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(v => !v)}><span aria-hidden="true">{menuOpen ? '×' : '☰'}</span></button><nav id="main-nav" className={`review-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation"><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#workflows" onClick={() => setMenuOpen(false)}>Solutions</a><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a className="button button-primary site-header-cta" href={whatsappHref('Hi Oblivion Automation, I’d like to book a free workflow audit for my business.', 'header')} target="_blank" rel="noopener noreferrer">Book a free workflow audit</a></nav></div></header>
    <main id="main-content">
      <section className="hero hero-canvas">
        <div className="container hero-center">
          <div className="hero-copy hero-enter">
            <div className="eyebrow"><span className="hero-wordmark">OBLIVION AUTOMATION</span><span className="eyebrow-rest"><span aria-hidden="true">/ </span>CUSTOMER ENQUIRY AUTOMATION FOR SMALL TEAMS IN GHANA</span></div>
            <h1>Reply to the next customer.<br /><span className="hero-accent">Stay in control of every reply.</span></h1>
            <p className="hero-lead">For clinics, dispatch teams and agencies whose customers message while everyone is busy. We sort each enquiry, draft a reply from answers you have approved — and nothing goes out until your team says yes.</p>
            <div className="hero-actions"><a className="button button-primary button-pill" href={whatsappHref('Hi Oblivion Automation, I’d like to book a free workflow audit for my business.', 'hero')} target="_blank" rel="noopener noreferrer">Book a free workflow audit</a><a className="button button-quiet button-pill" href="#sandbox">Try a sample enquiry</a></div>
            <ul className="hero-proof" aria-label="How the service works"><li><span className="hero-check" aria-hidden="true">✓</span>Answers use information you approve</li><li><span className="hero-check" aria-hidden="true">✓</span>Your team handles the exceptions</li><li><span className="hero-check" aria-hidden="true">✓</span>Urgent cases go straight to a person</li></ul>
          </div>
          <WorkflowCanvas />
        </div>
      </section>

      <Reveal as="section" className="sandbox section" id="sandbox"><div className="container"><div className="section-heading"><div><span className="kicker">A CUSTOMER MESSAGE, STEP BY STEP</span><h2>Try a question.<br /><span>See how the team gets it.</span></h2></div><p>Pick a business, tap a sample, or type a message the way your customers actually write. This demo runs on example rules right here on the page — it is not connected to live AI, WhatsApp, a CRM or a calendar, and nothing you type is sent or saved.</p></div>
        <div className="sandbox-window"><div className="window-bar"><div className="window-brand"><span className="window-mark">O</span> YOUR CUSTOMER CONVERSATION</div><div className="window-live"><i className="pulse-dot" /> INTERACTIVE SAMPLE</div></div>
          <div className="sandbox-grid"><aside className="scenario-panel"><span className="panel-kicker">FIRST, WHO’S GETTING IN TOUCH?</span><div className="industry-tabs" role="group" aria-label="Choose a business to preview">{(Object.keys(businesses) as Industry[]).map(key => <button key={key} type="button" aria-pressed={industry === key} className={`industry-tab ${industry === key ? 'active' : ''}`} onClick={() => chooseIndustry(key)}><span aria-hidden="true">{businesses[key].icon}</span>{businesses[key].name}</button>)}</div><div className="prompt-title">WHAT MIGHT THEY ASK?</div><div className="prompt-list">{business.scenarios.map((scenario, index) => <button type="button" key={scenario.prompt} className="prompt-button" disabled={busy} onClick={() => ask(scenario)}><span aria-hidden="true">0{index + 1}</span>{scenario.prompt}<b aria-hidden="true">↗</b></button>)}</div></aside>
            <div className="chat-panel"><div className="chat-top"><div className="chat-avatar">{business.icon}</div><div><b>{business.chatName}</b><small>SAMPLE BUSINESS</small></div></div><div className="chat-thread"><div className="day-chip">TODAY</div>{!conversation && <div className="chat-welcome"><span>✳</span><b>Hi there 👋</b><p>Thanks for getting in touch with {business.chatName}. What can we help you with?</p><small>Pick one of the questions to see a sample conversation.</small></div>}{conversation && <><div className="bubble bubble-user"><span className="bubble-sender">Customer</span>{conversation.question.prompt}<small>{clock} · EXAMPLE</small></div>{busy && <div className="typing-bubble" aria-hidden="true"><i /><i /><i /><span>PUTTING TOGETHER A HELPFUL REPLY…</span></div>}{conversation.answer && <div className="bubble bubble-agent"><span className="bubble-sender">{business.chatName}</span>{conversation.answer}<small>{clock} · SAMPLE REPLY</small></div>}</>}</div><form className="chat-composer" onSubmit={handleCustomSubmit}><input type="text" value={customPrompt} maxLength={500} autoComplete="off" onChange={e => setCustomPrompt(e.target.value)} placeholder={`Message ${business.chatName}…`} aria-label={`Message ${business.chatName}`} aria-describedby="sample-privacy-note" disabled={busy} /><button type="submit" disabled={busy || !customPrompt.trim()} aria-label="Send message">↑</button></form><p className="sample-privacy-note" id="sample-privacy-note">Sample only — please don’t enter personal or customer details.</p></div>
            <aside className="telemetry">
              <div className="telemetry-head"><div><span className="panel-kicker">WORKFLOW PREVIEW</span><b>How this enquiry is handled</b></div><span className="trace-id">DEMONSTRATION</span></div>
              <div className="plain-summary" aria-live="polite"><b>What your team receives</b><p><strong>Customer wants:</strong> {summaryRequest}</p><p><strong>Preferred day:</strong> {summaryDay}</p><p><strong>Next step:</strong> {summaryNext}</p></div>
              <div className="pipeline">{workflowSteps.map((step, i) => <div className={`pipeline-step ${pipeline > i ? 'complete' : pipeline === i && busy ? 'running' : ''}`} key={step}><span className="step-number">{pipeline > i ? '✓' : `0${i + 1}`}</span><div><b>{step}</b><small>{pipeline > i ? 'SAMPLE STEP COMPLETE' : pipeline === i && busy ? 'WORKING THROUGH EXAMPLE' : conversation ? 'UP NEXT' : 'READY FOR AN ENQUIRY'}</small></div><i className="step-indicator" /></div>)}</div>
              {conversation?.answer && <div className={`handling-result ${conversation.question.handling}`}><b>{conversation.question.handling === 'automated' ? 'Automated response' : conversation.question.handling === 'approval' ? 'Suggested response · team approval' : 'Human handoff'}</b><span>{conversation.question.handling === 'automated' ? 'A straightforward question, answered from approved information.' : conversation.question.handling === 'approval' ? 'Your team reads it first, then sends.' : 'This one goes to a person, with the full message attached.'}</span></div>}
              <button type="button" className="technical-toggle" aria-expanded={technicalOpen} onClick={() => setTechnicalOpen(open => !open)}>See what your team receives (technical view)<span aria-hidden="true">{technicalOpen ? '−' : '+'}</span></button>
              {technicalOpen && <div className="technical-view"><div className="extracted-box"><b>INTERPRETED REQUEST</b><span>{conversation?.question.intent.replaceAll('_', ' ') ?? 'Waiting for an enquiry'}</span><b>INFORMATION EXTRACTED</b><span>{conversation ? Object.entries(conversation.question.extracted).map(([k, v]) => `${k.replaceAll('_', ' ')}: ${v}`).join(' · ') : 'Details will appear here'}</span><b>SUGGESTED RESPONSE</b><span>{conversation?.answer ?? (conversation ? 'Preparing…' : 'A response preview will appear here')}</span></div><div className="json-heading"><span>STRUCTURED LEAD PREVIEW · EXAMPLE ONLY</span><button type="button" className="copy-json-btn" onClick={copyLeadJson} aria-live="polite">{copiedJson ? 'COPIED ✓' : 'COPY EXAMPLE'}</button></div><pre className={`json-view ${pipeline === workflowSteps.length ? 'updated' : ''}`}><code>{JSON.stringify(leadRecord, null, 2)}</code></pre><div className="db-foot"><span>DEMONSTRATION ONLY · NO DATA IS SAVED</span><span>NO LIVE CONNECTION</span></div></div>}
            </aside>
          </div>
        </div></div></Reveal>
      <div className="demo-live-cta"><p>Want this working for your business on WhatsApp?</p><a className="button button-primary" href={whatsappHref(`Hi Oblivion Automation, I’d like to talk about a WhatsApp enquiry pilot for my business (${business.name.toLowerCase()}).`, 'sample demo')} target="_blank" rel="noopener noreferrer">Talk about a WhatsApp pilot <span aria-hidden="true">↗</span></a><small>This opens a WhatsApp message to us — the sample above stays on this page.</small></div>
      <ProofSection />

      <IndustryWorkflows />
      <HowItWorksSection />
      <TrustSection />
      <Reveal as="section" className="services section" id="services"><div className="container"><div className="section-heading centered"><span className="kicker">THE WORK WE CAN TAKE OFF YOUR PLATE</span><h2>Five useful places<br />to begin.</h2><p>Choose the task that sounds familiar. Open a service for the details; you don’t need to understand all five to get started.</p></div><div className="service-grid">{offers.map(offer => <article className="service-card service-detail-card" key={offer.n}><div className="service-top"><span className="service-no">{offer.n} / SERVICE</span></div><h3>{offer.title}</h3><p className="service-summary">{offer.problem}</p><details className="service-more"><summary>How it could work <span aria-hidden="true">＋</span></summary><dl className="service-details"><div><dt>How it works</dt><dd>{offer.works}</dd></div><div><dt>What improves</dt><dd>{offer.gain}</dd></div><div><dt>Where a person steps in</dt><dd>{offer.human}</dd></div></dl><div className="service-flow" role="img" aria-label={`Example process: ${offer.flow}`}>{offer.flow.split(' → ').map((step, j) => <span key={step}>{j > 0 && <i aria-hidden="true">→</i>}{step}</span>)}</div></details><button type="button" className="service-link" onClick={() => openAudit(`Hi Oblivion Automation, I’d like to talk through ${offer.title.toLowerCase()} for my business.`, 'services')}>Talk through this task <span aria-hidden="true">↗</span></button></article>)}</div></div></Reveal>

      <PricingSection openAudit={openAudit} />
      <NextStepsSection />
      <FounderSection />

      <FinalCtaSection />
      <ContactSection intakeRef={intakeSection} />
    </main>
    <footer className="site-footer"><div className="container footer-main"><div><Logo /><p>Built in Accra, for the teams who answer the messages.</p></div><nav className="footer-nav" aria-label="Footer"><a href="#services">Services</a><a href="#workflows">Solutions</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a><a href="#about">About</a><a href="#contact">Contact</a></nav><div className="footer-contact"><a className="button button-primary footer-whatsapp" href={whatsappHref(conversationMessage, 'footer')} target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp <span aria-hidden="true">↗</span></a><span className="footer-phone">WhatsApp: {contactWhatsAppDisplay}</span><a className="footer-email" href={`mailto:${contactEmail}`}>Email us at {contactEmail}</a></div></div><div className="container footer-bottom"><span>© 2026 OBLIVION AUTOMATION</span><span>BUILT AROUND PEOPLE. MADE TO HELP.</span><span>NO ANALYTICS COOKIES ON THIS SITE</span></div></footer>
    <div className={`mobile-contact-bar${contactInView || heroInView ? ' is-hidden' : ''}`} aria-hidden={contactInView || heroInView}><a className="button button-primary" href={whatsappHref(conversationMessage, 'mobile bar')} target="_blank" rel="noopener noreferrer" tabIndex={contactInView || heroInView ? -1 : 0}>WhatsApp us <span aria-hidden="true">↗</span></a></div>
  </div>
}

