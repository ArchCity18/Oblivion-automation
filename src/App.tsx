import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { contactEmail, contactWhatsAppDisplay, contactWhatsAppNumber } from './siteContent'
import { ContactSection, FounderSection, PricingSection, ProofSection } from './ConversionSections'
const whatsappHref = `https://wa.me/${contactWhatsAppNumber}?text=${encodeURIComponent("Hi Oblivion Automation, I'd like a 15-minute WhatsApp conversation about my business. I understand this first conversation is no-obligation.")}`
const liveDemoWhatsAppHref = `https://wa.me/${contactWhatsAppNumber}?text=${encodeURIComponent("Hi Oblivion Automation, I'd like to talk about a WhatsApp enquiry pilot for my business.")}`
const NeuralRouter = lazy(() => import('./NeuralRouter'))
function SceneFallback() { return <div className="scene-fallback"><div className="fallback-core" /><span>ROUTING PREVIEW</span></div> }
type Industry = 'clinic' | 'logistics' | 'property'
type Handling = 'automated' | 'approval' | 'human'
type Scenario = { prompt: string; reply: string; intent: string; value: string; next: string; handling: Handling; extracted: Record<string, string> }
const businesses: Record<Industry, { name: string; icon: string; chatName: string; scenarios: Scenario[] }> = {
  clinic: { name: 'Dental & Medical Clinic', icon: '＋', chatName: 'Dental Clinic', scenarios: [
    { prompt: 'Do you have appointments available tomorrow?', reply: 'I can note tomorrow as your preferred day. This preview is not connected to a live calendar, so a team member would need to confirm an available time with you.', intent: 'appointment_request', value: 'Not provided', next: 'Ask team to confirm availability', handling: 'human', extracted: { request: 'Appointment', preferred_day: 'Tomorrow' } },
    { prompt: 'I want to know more about your services.', reply: 'I’d be happy to point you in the right direction. What service are you interested in? If you prefer, I can ask someone from the team to get in touch.', intent: 'service_information', value: 'Not provided', next: 'Ask which service', handling: 'automated', extracted: { request: 'Service information', service: 'Not specified' } },
    { prompt: 'How much does your service cost?', reply: 'The right price depends on the service you need. Tell me a little more and I can pass your question to the team for an accurate answer.', intent: 'pricing_enquiry', value: 'Not provided', next: 'Request an accurate quote', handling: 'approval', extracted: { request: 'Pricing', service: 'Not specified' } },
    { prompt: 'I’d like to speak with someone about a custom request.', reply: 'Of course. I’ll make sure a person follows up about your request. If you like, share a few details so I can include them in the handoff.', intent: 'custom_request', value: 'Not provided', next: 'Human follow-up requested', handling: 'human', extracted: { request: 'Custom request', human_follow_up: 'Requested' } },
  ] },
  logistics: { name: 'Logistics & Dispatch', icon: '⇢', chatName: 'Dispatch Team', scenarios: [
    { prompt: 'Can I arrange a collection tomorrow?', reply: 'I can note tomorrow as your preferred collection day. A member of the dispatch team would need to confirm an available collection time.', intent: 'dispatch_request', value: 'Not provided', next: 'Ask team to confirm availability', handling: 'human', extracted: { request: 'Collection', preferred_day: 'Tomorrow' } },
    { prompt: 'I want to know more about your services.', reply: 'Happy to help. Are you looking for local delivery, scheduled dispatch, or something else? I can pass your question to the team too.', intent: 'service_information', value: 'Not provided', next: 'Clarify service needed', handling: 'automated', extracted: { request: 'Service information', service: 'Not specified' } },
    { prompt: 'How much does your service cost?', reply: 'Pricing depends on the route and service. Share the pickup and delivery details and the team can prepare an accurate quote.', intent: 'pricing_enquiry', value: 'Not provided', next: 'Request route for quote', handling: 'approval', extracted: { request: 'Pricing', route: 'Not provided' } },
    { prompt: 'I’d like to speak with someone about a custom request.', reply: 'Absolutely. I’ll pass this to a person on the dispatch team. What would you like them to know about your request?', intent: 'custom_request', value: 'Not provided', next: 'Human follow-up requested', handling: 'human', extracted: { request: 'Custom dispatch request', human_follow_up: 'Requested' } },
  ] },
  property: { name: 'Real Estate Agency', icon: '⌂', chatName: 'Property Agency', scenarios: [
    { prompt: 'Can I view a property tomorrow?', reply: 'I can pass along tomorrow as your preferred viewing day. An agent will need to confirm a time and property with you.', intent: 'viewing_request', value: 'Not provided', next: 'Ask agent to confirm a viewing', handling: 'human', extracted: { request: 'Property viewing', preferred_day: 'Tomorrow' } },
    { prompt: 'I want to know more about your services.', reply: 'I can help with property enquiries. Are you looking to rent, buy, or arrange a viewing?', intent: 'service_information', value: 'Not provided', next: 'Clarify property enquiry', handling: 'automated', extracted: { request: 'Service information', service: 'Not specified' } },
    { prompt: 'How much does your service cost?', reply: 'Costs depend on the property and the service involved. Tell me what you have in mind and an agent can provide accurate details.', intent: 'pricing_enquiry', value: 'Not provided', next: 'Request details for accurate pricing', handling: 'approval', extracted: { request: 'Pricing', property: 'Not specified' } },
    { prompt: 'I’d like to speak with someone about a custom request.', reply: 'Of course. I’ll pass this to an agent so they can discuss the details with you. What would you like me to include?', intent: 'custom_request', value: 'Not provided', next: 'Human follow-up requested', handling: 'human', extracted: { request: 'Custom property enquiry', human_follow_up: 'Requested' } },
  ] },
}
const offers = [
  { n: '01', title: 'Customer enquiry automation', problem: 'Messages arrive while the team is serving someone else.', works: 'A prepared first reply answers common questions from information you approve.', gain: 'Customers get a timely response and know what to do next.', human: 'Unclear, sensitive or unusual questions can be passed to your team.', flow: 'ENQUIRY → FIRST REPLY → TEAM WHEN NEEDED' },
  { n: '02', title: 'Lead capture & qualification', problem: 'Useful details get buried in chats, calls or email threads.', works: 'A short guided conversation collects the details your team needs.', gain: 'A clearer handoff, with the customer’s request summarised.', human: 'Your team reviews the request and decides how to follow up.', flow: 'MESSAGE → KEY DETAILS → FOLLOW-UP' },
  { n: '03', title: 'Appointment scheduling', problem: 'Back-and-forth messages make arranging a visit harder than it should be.', works: 'The assistant can collect preferred days, times and contact details.', gain: 'Less manual coordination and a clearer appointment request.', human: 'Without a confirmed calendar connection, your team confirms availability.', flow: 'PREFERENCE → AVAILABILITY CHECK → CONFIRMATION' },
  { n: '04', title: 'Administrative workflow automation', problem: 'Routine copying and sorting takes time away from customer work.', works: 'A defined workflow can structure information from the documents and inputs you choose.', gain: 'Information arrives in a more consistent format for review.', human: 'A person checks exceptions and approves consequential records.', flow: 'DOCUMENT → STRUCTURED DETAILS → HUMAN REVIEW' },
  { n: '05', title: 'AI-assisted business operations', problem: 'Small process gaps can create repeated follow-ups and handoff confusion.', works: 'We map one process with your team and identify where a rule-based assistant can help.', gain: 'A practical, clearly scoped workflow that fits the way you work.', human: 'Your team sets the rules, reviews the outcome and owns the decisions.', flow: 'YOUR PROCESS → AGREED RULES → TEAM-LED WORKFLOW' },
]
const workflowSteps = ['Incoming enquiry', 'Intent identified', 'Key details extracted', 'Approved information checked', 'Draft reply prepared', 'Human handoff decision', 'Lead summary ready']
const fade = (reduced: boolean) => ({ initial: reduced ? false : { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 as const }, transition: { duration: reduced ? 0 : 0.5 } })
function Logo() { const [markFailed, setMarkFailed] = useState(false); return <a href="#top" className="brand brand-image" aria-label="Oblivion Automation home">{markFailed ? <span className="brand-mark" aria-hidden="true">O</span> : <img src="/oblivion-mark.png" alt="" aria-hidden="true" onError={() => setMarkFailed(true)} />}<span className="brand-copy"><b>OBLIVION <i>AUTOMATION</i></b></span></a> }

function WorkflowCanvas() {
  const [expanded, setExpanded] = useState(false)
  const nodes = [
    { icon: '✉', label: 'Enquiry arrives', sub: 'WhatsApp · 9:04pm' },
    { icon: '✓', label: 'Check approved info', sub: 'Hours · services · rules' },
    { icon: '✳', label: 'Classify & draft', sub: 'Intent + urgency', agent: true },
    { icon: '✋', label: 'Ask for approval', sub: 'Owner decides', human: true },
  ]
  return <div className="canvas-wrap">
    <div className="canvas-flow" role="img" aria-label="Example workflow: enquiry arrives, approved information is checked, the message is classified and a reply drafted, then the owner approves before anything is sent.">
      {nodes.map((n, i) => <div className="canvas-step" key={n.label} style={{ animationDelay: `${0.35 + i * 0.55}s` }}>
        {i > 0 && <span className="canvas-link" aria-hidden="true" style={{ animationDelay: `${0.1 + i * 0.55}s` }} />}
        <div className={`canvas-node${n.human ? ' node-approval' : ''}${n.agent ? ' node-agent' : ''}`}>
          <span className="canvas-node-icon" aria-hidden="true">{n.icon}</span>
          <b>{n.label}</b><small>{n.sub}</small>
          <span className="canvas-port port-in" aria-hidden="true" /><span className="canvas-port port-out" aria-hidden="true" />
        </div>
        {n.agent && <div className="canvas-subnodes" aria-hidden="true">
          <span><i>Approved facts</i><em>GROUNDING</em></span>
          <span><i>Calendar</i><em>TOOL</em></span>
          <span><i>Lead log</i><em>TOOL</em></span>
        </div>}
      </div>)}
      <div className="canvas-step canvas-expand-step" style={{ animationDelay: '2.6s' }}>
        <span className="canvas-link" aria-hidden="true" style={{ animationDelay: '2.35s' }} />
        <span className="canvas-click-tag" aria-hidden="true">CLICK HERE</span>
        <button type="button" className="canvas-expand" aria-expanded={expanded} aria-label="Reveal what happens after approval" onClick={() => setExpanded(v => !v)}>{expanded ? '−' : '+'}</button>
      </div>
    </div>
    {expanded && <div className="canvas-branches" role="status">
      <div className="branch branch-yes"><b>Approved</b><span>Reply sent → lead logged → follow-up set</span></div>
      <div className="branch branch-no"><b>Not yet</b><span>Draft held → owner reminded → nothing reaches the customer</span></div>
    </div>}
    <p className="workflow-strip-note">Built for dental &amp; medical clinics, logistics &amp; dispatch, and real estate agencies — <a href="#sandbox">try the sample</a> or <a href="#services">find your task</a>.</p>
  </div>
}


const industryWorkflows = [
  { id:'clinic', tab:'Dental & Medical Clinic', title:'The 9pm tooth-pain message, handled before morning.', nodes:[['✉','Patient messages','WhatsApp · 9:04pm'],['✓','Check approved info','Hours · services · rules'],['✳','Classify urgency','Pain level + intent'],['✎','Draft reply','Next open slot offered'],['✋','Reception approves','Owner decides']], subs:['Approved facts','Calendar','Patient log'], outcome:'Urgent cases escalate to a person immediately. Routine questions get a drafted reply your receptionist approves in one tap.' },
  { id:'logistics', tab:'Logistics & Dispatch', title:'“Where is my parcel?” answered without stopping the vans.', nodes:[['✉','Customer asks','WhatsApp · tracking'],['✓','Check dispatch sheet','Status · rider · ETA'],['✳','Classify the issue','Delay · complaint · new job'],['✎','Draft update','Clear ETA, no guessing'],['✋','Dispatcher approves','Owner decides']], subs:['Dispatch sheet','Rider list','Job log'], outcome:'Customers get honest status updates drafted from your own dispatch data — and complaints reach a person before they become public.' },
  { id:'realestate', tab:'Real Estate Agency', title:'Viewing requests qualified while your agents are out showing homes.', nodes:[['✉','Buyer enquires','WhatsApp · listing link'],['✓','Check listings','Price · area · availability'],['✳','Qualify the buyer','Budget + timeline'],['✎','Draft viewing options','Times that fit the agent'],['✋','Agent approves','Owner decides']], subs:['Listings','Agent calendar','Lead log'], outcome:'Every enquiry captured with budget and area, viewing options drafted, and the agent walks in already knowing who is serious.' },
] as const
function IndustryWorkflows() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => { if (paused) return; const id = window.setInterval(() => setActive(a => (a + 1) % industryWorkflows.length), 7000); return () => window.clearInterval(id) }, [paused])
  const wf = industryWorkflows[active]
  return <section className="workflows section" id="workflows"><div className="container">
    <div className="section-heading centered"><span className="kicker">SEE YOUR WORKFLOW</span><h2>Built for the way<br />your customers already message you.</h2><p>Pick your business. This is the exact path every enquiry takes — classified, drafted from information you approve, and sent only when your team says yes.</p></div>
    <div className="workflow-tabs" role="tablist" aria-label="Industry workflows">{industryWorkflows.map((w, i) => <button key={w.id} type="button" role="tab" aria-selected={i === active} className={i === active ? 'active' : ''} onClick={() => { setActive(i); setPaused(true) }}>{w.tab}</button>)}</div>
    <div className="workflow-panel" key={wf.id} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <h3>{wf.title}</h3>
      <div className="workflow-canvas">{wf.nodes.map((n, i) => <div className="workflow-step" key={n[1]} style={{ animationDelay: `${i * 0.55}s` }}><div className={`workflow-node${i === wf.nodes.length - 1 ? ' workflow-node-final' : ''}`}><span className="workflow-node-icon" aria-hidden="true">{n[0]}</span><b>{n[1]}</b><small>{n[2]}</small></div>{i < wf.nodes.length - 1 && <span className="workflow-link" aria-hidden="true" />}</div>)}</div>
      <div className="workflow-subs" aria-hidden="true">{wf.subs.map(s2 => <span key={s2}>{s2}</span>)}</div>
      <p className="workflow-outcome">{wf.outcome}</p>
    </div>
  </div></section>
}


const trustPoints = [
  { title:'Full visibility on every enquiry', body:'Watch each message move through the workflow, or open any past enquiry and see exactly what was checked, drafted and approved.', note:['WHAT DID IT DO?','Checked your approved price list twice before drafting.'] },
  { title:'Rules around every reply', body:'Structured classification, approved facts only, and human approval before anything reaches the customer. No invented prices, no silent sends.', note:["WHAT DIDN'T IT DO?",'Quote a discount. That needs the owner, so it asked first.'] },
  { title:'Urgent means a person, fast', body:'Pain, complaints and anything ambiguous escalate to your team immediately with the full context attached — never a generic bot answer.', note:['ESCALATED IN 40 SECONDS','Severe pain flagged. Reception alerted with the summary.'] },
] as const
function TrustSection() {
  const [active, setActive] = useState(0)
  const point = trustPoints[active]
  return <section className="trust section" id="trust"><div className="container trust-grid">
    <div className="trust-copy">
      <span className="kicker">SEE + UNDERSTAND + TRUST</span>
      <h2>See every decision.<br />Approve every reply.</h2>
      <p className="trust-lead">Every enquiry is classified, drafted from information you approve, and held for a person when it matters.</p>
      <div className="trust-accordions">{trustPoints.map((t, i) => <div key={t.title} className={`trust-item${i === active ? ' active' : ''}`}><button type="button" aria-expanded={i === active} onClick={() => setActive(i)}>{t.title}<span aria-hidden="true">{i === active ? '−' : '+'}</span></button>{i === active && <p>{t.body}</p>}</div>)}</div>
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

export default function App() {
  const reduced = useReducedMotion()
  const [showHeroScene, setShowHeroScene] = useState(false)
  const [industry, setIndustry] = useState<Industry>('clinic')
  const [conversation, setConversation] = useState<{ question: Scenario; answer?: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [pipeline, setPipeline] = useState(0)
  const [clock, setClock] = useState('')
  const [customPrompt, setCustomPrompt] = useState('')
  const [copiedJson, setCopiedJson] = useState(false)
  const [technicalOpen, setTechnicalOpen] = useState(false)
  const [contactInView, setContactInView] = useState(false)
  const timers = useRef<number[]>([])
  const intakeSection = useRef<HTMLDivElement | null>(null)
  const business = businesses[industry]
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (reduced || window.innerWidth < 900 || connection?.saveData) return
    let fallbackTimer = 0
    let idleHandle: number | undefined
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number
      cancelIdleCallback?: (handle: number) => void
    }
    const loadScene = () => setShowHeroScene(true)
    if (idleWindow.requestIdleCallback) idleHandle = idleWindow.requestIdleCallback(loadScene, { timeout: 1200 })
    else fallbackTimer = window.setTimeout(loadScene, 250)
    return () => {
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle)
      if (fallbackTimer) window.clearTimeout(fallbackTimer)
    }
  }, [reduced])
  useEffect(() => {
    const section = intakeSection.current
    if (!section || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setContactInView(entry.isIntersecting), { threshold: 0.08 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  useEffect(() => { const update = () => setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })); update(); const id = window.setInterval(update, 30000); return () => clearInterval(id) }, [])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])
  function pulse() { window.dispatchEvent(new Event('oblivion:pulse')) }
  function openAudit(topic = '') { const href = topic ? `https://wa.me/${contactWhatsAppNumber}?text=${encodeURIComponent(`Hi Oblivion Automation, I’d like to ask about ${topic}.`)}` : whatsappHref; window.open(href, '_blank', 'noopener,noreferrer') }
  function chooseIndustry(next: Industry) { timers.current.forEach(window.clearTimeout); timers.current = []; setIndustry(next); setConversation(null); setBusy(false); setPipeline(0); setCustomPrompt('') }
  function buildCustomScenario(text: string): Scenario {
    const lower = text.toLowerCase()
    const urgent = /\b(urgent|emergency|bleeding|severe pain|chest pain|accident|can'?t breathe|cannot breathe)\b/.test(lower)
    if (urgent) {
      const medical = industry === 'clinic'
      return {
        prompt: text,
        reply: medical
          ? 'This sample cannot assess urgent symptoms. Please contact the clinic directly now. If you may be in immediate danger, contact local emergency services.'
          : 'This sample cannot assess an urgent situation. Please contact the business directly now. If anyone may be in immediate danger, contact local emergency services.',
        intent: 'urgent_human_follow_up', value: text.slice(0, 120), next: 'Contact the business directly; use emergency services if there is immediate danger', handling: 'human',
        extracted: { urgency: 'Flagged by a rule-based demo', customer_message: text.slice(0, 180) },
      }
    }
    const chosen = lower.includes('price') || lower.includes('cost') || lower.includes('how much') ? business.scenarios[2]
      : lower.includes('book') || lower.includes('appointment') || lower.includes('tomorrow') || lower.includes('available') ? business.scenarios[0]
      : lower.includes('speak') || lower.includes('person') || lower.includes('custom') || lower.includes('someone') ? business.scenarios[3]
      : business.scenarios[1]
    return { ...chosen, prompt: text, value: text.slice(0, 120), extracted: { ...chosen.extracted, customer_message: text.slice(0, 180) } }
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
    <header className="site-header review-header"><div className="container site-header-inner"><Logo /><nav className="review-nav" aria-label="Main navigation"><a href="#sandbox">Demo</a><a href="#workflows">Workflows</a><a href="#services">Services</a><a href="#pricing">Pricing</a><a className="button button-primary site-header-cta" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp us</a></nav></div></header>
    <main id="main-content">
      <section className="hero hero-canvas">
        <div className="container hero-center">
          <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <div className="eyebrow"><span className="hero-wordmark">OBLIVION AUTOMATION</span><span aria-hidden="true">/</span> CUSTOMER ENQUIRY AUTOMATION FOR SMALL TEAMS IN GHANA</div>
            <h1>Reply to the next customer.<br /><span className="hero-accent">Stay in control of every reply.</span></h1>
            <p className="hero-lead">For clinics, dispatch teams and agencies whose enquiries arrive while everyone is busy. Every message classified, a reply drafted from information you approve — and nothing sent until your team says yes.</p>
            <div className="hero-actions"><a className="button button-primary button-pill" href="#sandbox" onClick={pulse}>Try a sample enquiry</a><a className="button button-quiet button-pill" href={whatsappHref} target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp</a></div>
            <ul className="hero-proof" aria-label="How the service works"><li><span className="hero-check" aria-hidden="true">✓</span>Answers use information you approve</li><li><span className="hero-check" aria-hidden="true">✓</span>Your team handles the exceptions</li><li><span className="hero-check" aria-hidden="true">✓</span>Urgent cases go straight to a person</li></ul>
          </motion.div>
          <WorkflowCanvas />
        </div>
      </section>

      <motion.section className="sandbox section" id="sandbox" {...fade(Boolean(reduced))}><div className="container"><div className="section-heading"><div><span className="kicker">A CUSTOMER MESSAGE, STEP BY STEP</span><h2>Try a question.<br /><span>See how the team gets it.</span></h2></div><p>Choose a business, use a sample or write your own message. This is an on-page demonstration using example rules. It is not connected to live AI, WhatsApp, a CRM or a calendar. Nothing is sent or saved.</p></div>
        <div className="sandbox-window"><div className="window-bar"><div className="window-brand"><span className="window-mark">O</span> YOUR CUSTOMER CONVERSATION</div><div className="window-live"><i className="pulse-dot" /> INTERACTIVE SAMPLE</div></div>
          <div className="sandbox-grid"><aside className="scenario-panel"><span className="panel-kicker">FIRST, WHO’S GETTING IN TOUCH?</span><div className="industry-tabs" role="group" aria-label="Choose a business to preview">{(Object.keys(businesses) as Industry[]).map(key => <button key={key} type="button" aria-pressed={industry === key} className={`industry-tab ${industry === key ? 'active' : ''}`} onClick={() => chooseIndustry(key)}><span aria-hidden="true">{businesses[key].icon}</span>{businesses[key].name}</button>)}</div><div className="prompt-title">WHAT MIGHT THEY ASK?</div><div className="prompt-list">{business.scenarios.map((scenario, index) => <button type="button" key={scenario.prompt} className="prompt-button" disabled={busy} onClick={() => ask(scenario)}><span aria-hidden="true">0{index + 1}</span>{scenario.prompt}<b aria-hidden="true">↗</b></button>)}</div><div className="sandbox-caption">A SAMPLE CONVERSATION · NOTHING IS SENT</div></aside>
            <div className="chat-panel"><div className="chat-top"><div className="chat-avatar">{business.icon}</div><div><b>{business.chatName}</b><small>SAMPLE REPLY · NOT CONNECTED</small></div><span className="chat-channel">SAMPLE CHAT</span></div><div className="chat-thread"><div className="day-chip">TODAY</div>{!conversation && <div className="chat-welcome"><span>✳</span><b>Hi there 👋</b><p>Thanks for getting in touch with {business.chatName}. What can we help you with?</p><small>Pick one of the questions to see a sample conversation.</small></div>}{conversation && <><div className="bubble bubble-user"><span className="bubble-sender">Customer</span>{conversation.question.prompt}<small>{clock} · EXAMPLE</small></div>{busy && <div className="typing-bubble" aria-hidden="true"><i /><i /><i /><span>PUTTING TOGETHER A HELPFUL REPLY…</span></div>}{conversation.answer && <div className="bubble bubble-agent"><span className="bubble-sender">{business.chatName}</span>{conversation.answer}<small>{clock} · SAMPLE REPLY</small></div>}</>}</div><form className="chat-composer" onSubmit={handleCustomSubmit}><input type="text" value={customPrompt} maxLength={500} autoComplete="off" onChange={e => setCustomPrompt(e.target.value)} placeholder={`Message ${business.chatName}…`} aria-label={`Message ${business.chatName}`} aria-describedby="sample-privacy-note" disabled={busy} /><button type="submit" disabled={busy || !customPrompt.trim()} aria-label="Send message">↑</button></form><p className="sample-privacy-note" id="sample-privacy-note">Sample only — please don’t enter personal or customer details.</p></div>
            <aside className="telemetry">
              <div className="telemetry-head"><div><span className="panel-kicker">WORKFLOW PREVIEW</span><b>How this enquiry is handled</b></div><span className="trace-id">DEMONSTRATION</span></div>
              <div className="plain-summary" aria-live="polite"><b>What your team receives</b><p><strong>Customer wants:</strong> {summaryRequest}</p><p><strong>Preferred day:</strong> {summaryDay}</p><p><strong>Next step:</strong> {summaryNext}</p></div>
              <div className="pipeline">{workflowSteps.map((step, i) => <div className={`pipeline-step ${pipeline > i ? 'complete' : pipeline === i && busy ? 'running' : ''}`} key={step}><span className="step-number">{pipeline > i ? '✓' : `0${i + 1}`}</span><div><b>{step}</b><small>{pipeline > i ? 'SAMPLE STEP COMPLETE' : pipeline === i && busy ? 'WORKING THROUGH EXAMPLE' : conversation ? 'UP NEXT' : 'READY FOR AN ENQUIRY'}</small></div><i className="step-indicator" /></div>)}</div>
              {conversation?.answer && <div className={`handling-result ${conversation.question.handling}`}><b>{conversation.question.handling === 'automated' ? 'Automated response' : conversation.question.handling === 'approval' ? 'Suggested response · team approval' : 'Human handoff'}</b><span>{conversation.question.handling === 'automated' ? 'Suitable for a grounded first reply.' : conversation.question.handling === 'approval' ? 'A person checks details before sending.' : 'A person confirms or follows up.'}</span></div>}
              <button type="button" className="technical-toggle" aria-expanded={technicalOpen} onClick={() => setTechnicalOpen(open => !open)}>See what your team receives (technical view)<span aria-hidden="true">{technicalOpen ? '−' : '+'}</span></button>
              {technicalOpen && <div className="technical-view"><div className="extracted-box"><b>INTERPRETED REQUEST</b><span>{conversation?.question.intent.replaceAll('_', ' ') ?? 'Waiting for an enquiry'}</span><b>INFORMATION EXTRACTED</b><span>{conversation ? Object.entries(conversation.question.extracted).map(([k, v]) => `${k.replaceAll('_', ' ')}: ${v}`).join(' · ') : 'Details will appear here'}</span><b>SUGGESTED RESPONSE</b><span>{conversation?.answer ?? (conversation ? 'Preparing…' : 'A response preview will appear here')}</span></div><div className="json-heading"><span>STRUCTURED LEAD PREVIEW · EXAMPLE ONLY</span><button type="button" className="copy-json-btn" onClick={copyLeadJson} aria-live="polite">{copiedJson ? 'COPIED ✓' : 'COPY EXAMPLE'}</button></div><pre className={`json-view ${pipeline === workflowSteps.length ? 'updated' : ''}`}><code>{JSON.stringify(leadRecord, null, 2)}</code></pre><div className="db-foot"><span>DEMONSTRATION ONLY · NO DATA IS SAVED</span><span>NO LIVE CONNECTION</span></div></div>}
            </aside>
          </div>
        </div></div></motion.section>
      <div className="demo-live-cta"><p>Want this working for your business on WhatsApp?</p><a className="button button-primary" href={liveDemoWhatsAppHref} target="_blank" rel="noopener noreferrer">Talk about a WhatsApp pilot <span aria-hidden="true">↗</span></a><small>This opens a WhatsApp message to us. The sample above is not connected to WhatsApp, live AI, a CRM or a calendar.</small></div>
      <ProofSection />
      <FounderSection />

      <IndustryWorkflows />
      <TrustSection />
      <motion.section className="services section" id="services" {...fade(Boolean(reduced))}><div className="container"><div className="section-heading centered"><span className="kicker">THE WORK WE CAN TAKE OFF YOUR PLATE</span><h2>Five useful places<br />to begin.</h2><p>Choose the task that sounds familiar. Open a service for the details; you don’t need to understand all five to get started.</p></div><div className="service-grid">{offers.map(offer => <motion.article className="service-card service-detail-card" key={offer.n} {...(!reduced ? { whileHover: { y: -3, transition: { duration: .2 } } } : {})}><div className="service-top"><span className="service-no">{offer.n} / SERVICE</span></div><h3>{offer.title}</h3><p className="service-summary">{offer.problem}</p><details className="service-more"><summary>How it could work <span aria-hidden="true">＋</span></summary><dl className="service-details"><div><dt>How it works</dt><dd>{offer.works}</dd></div><div><dt>What improves</dt><dd>{offer.gain}</dd></div><div><dt>Where a person steps in</dt><dd>{offer.human}</dd></div></dl><div className="service-flow" role="img" aria-label={`Example process: ${offer.flow}`}>{offer.flow.split(' → ').map((step, j) => <span key={step}>{j > 0 && <i aria-hidden="true">→</i>}{step}</span>)}</div></details><button type="button" className="service-link" onClick={() => openAudit(offer.title)}>Talk through this task <span>↗</span></button></motion.article>)}</div></div></motion.section>

      <PricingSection openAudit={openAudit} reducedMotion={Boolean(reduced)} />

      <ContactSection intakeRef={intakeSection} reducedMotion={Boolean(reduced)} />
    </main>
    <footer className="site-footer"><div className="container footer-main"><div><Logo /><p>Good systems give people more time to do good work.</p></div><div className="footer-contact"><a className="button button-primary footer-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp <span aria-hidden="true">↗</span></a><span className="footer-phone">WhatsApp: {contactWhatsAppDisplay}</span><a className="footer-email" href={`mailto:${contactEmail}`}>Email us at {contactEmail}</a></div></div><div className="container footer-bottom"><span>© 2026 OBLIVION AUTOMATION</span><span>BUILT AROUND PEOPLE. MADE TO HELP.</span></div></footer>
    <div className={`mobile-contact-bar${contactInView ? ' is-hidden' : ''}`} aria-hidden={contactInView}><a className="button button-primary" href={whatsappHref} target="_blank" rel="noopener noreferrer" tabIndex={contactInView ? -1 : 0}>WhatsApp us <span aria-hidden="true">↗</span></a></div>
  </div>
}

