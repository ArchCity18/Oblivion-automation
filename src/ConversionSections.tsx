import type { Ref } from 'react'
import { CopyButton, Icon, Reveal } from './components'
import { useEffect, useRef, useState } from 'react'
import { contactEmail, contactWhatsAppDisplay, faqItems, founder, pricingPlans, proof } from './siteContent'
import { whatsappHref } from './whatsapp'

type ContactProps = { intakeRef?: Ref<HTMLDivElement> }
type Plan = (typeof pricingPlans)[number]
const auditMessage = 'Hi Oblivion Automation, I’d like to book a free workflow audit for my business.'
export function ActCta({ source, line }: { source: string; line: string }) {
  return <div className="act-cta"><p>{line}</p><a className="button button-primary button-pill" href={whatsappHref(auditMessage, source)} target="_blank" rel="noopener noreferrer">Book your free workflow audit</a><small>15 minutes on WhatsApp · no obligation</small></div>
}

export function ProofSection() {
  if (!proof.walkthrough.url && !proof.pilotNote && !proof.quote.text) return null
  return <section className="optional-proof section" aria-label="Proof"><div className="container proof-grid"><div><span className="kicker">A CLOSER LOOK</span><h2>See the work for yourself.</h2></div>
    {proof.walkthrough.url && <figure className="proof-walkthrough">{proof.walkthrough.type === 'video' ? <video controls preload="metadata" src={proof.walkthrough.url} aria-label={proof.walkthrough.alt || 'Screen-recorded WhatsApp workflow walkthrough'} /> : <img src={proof.walkthrough.url} alt={proof.walkthrough.alt || 'WhatsApp workflow walkthrough'} loading="lazy" />}{proof.walkthrough.caption && <figcaption>{proof.walkthrough.caption}</figcaption>}</figure>}
    {proof.pilotNote && <p className="proof-note">{proof.pilotNote}</p>}
    {proof.quote.text && <blockquote className="proof-quote"><p>“{proof.quote.text}”</p>{proof.quote.attribution && <cite>{proof.quote.attribution}</cite>}</blockquote>}
  </div></section>
}

export function FounderSection() {
  if (!founder.name) return null
  return <section className="founder section" id="about" aria-labelledby="founder-title"><div className={`container founder-layout${founder.photoUrl ? ' has-photo' : ' no-photo'}`}>{founder.photoUrl && <div className="founder-portrait"><img src={founder.photoUrl} alt={`Portrait of ${founder.name}`} loading="lazy" /></div>}<div><span className="kicker">WHO WE ARE</span><h2 id="founder-title">Who’s behind this</h2><h3>{founder.name}</h3>{founder.role && <p className="founder-role">{founder.role}</p>}{founder.city && <p className="founder-city">{founder.city}</p>}{founder.background && <p className="founder-background">{founder.background}</p>}</div></div></section>
}

export function PricingSection({ openAudit }: { openAudit: (message: string, source: string) => void }) {
  return <Reveal as="section" className="pricing section" id="pricing"><div className="container"><div className="section-heading centered"><span className="kicker">ACT 3 · THE OFFER</span><h2>Small first step.<br /><span>Room to build on it.</span></h2><p>Honest cedis, on the page where you can see them — no “DM for price”. Founding pilot places are limited to our first three clients — after that, standard pricing applies.</p></div>
    <div className="pricing-grid pricing-three">{pricingPlans.map((plan: Plan) => <article className={`price-card${plan.featuredReason ? ' price-featured' : ''}`} key={plan.id}>
      {plan.featuredReason && <span className="featured-ribbon">{plan.featuredReason}</span>}<span className="plan-label">{plan.eyebrow}</span><h3>{plan.title}</h3><p>{plan.suitableFor}</p>
      <div className="scope-price">{plan.priceLine}</div><p className="price-note">{plan.priceNote}</p>
      <ul className="price-includes">{plan.includes.map((item: string) => <li key={item}>{item}</li>)}</ul>
      <ul className="price-limits" aria-label={`${plan.title} limits`}>{plan.limits.map((item: string) => <li key={item}>{item}</li>)}</ul>
      <details className="cap-hint"><summary>What do these limits mean?</summary><p>They are the guardrails that keep the price honest: the enquiry limit is how many customer conversations the workflow handles each month, support hours are when you can reach us on WhatsApp, and tuning hours are the time we spend adjusting replies with your team. If you outgrow a limit, we agree the change in writing first — no surprise bill.</p></details>
      <button type="button" data-cta className={`button ${plan.featuredReason ? 'button-primary' : 'button-quiet'} full`} onClick={() => openAudit(plan.id === 'starter' ? `Hi Oblivion Automation, I’d like a quote for the Founding pilot (${plan.priceLine}). Is a founding place still available?` : `Hi Oblivion Automation, I’d like a quote for ${plan.title} (${plan.priceLine}).`, 'pricing')}>Book your free workflow audit <Icon name="arrow-up-right" size={15} /></button>
    </article>)}</div>
    <div className="price-factors-once"><strong>What affects the final price</strong><ul><li>Number of workflows</li><li>Channels connected</li><li>Languages required</li><li>Support level</li></ul></div>
    <p className="pricing-note">Prices in Ghana cedis. 50% to start, 50% on handover. Meta WhatsApp and AI usage fees are separate and itemised in your written quote after a free audit — the quote fixes the final figure before work begins. For guidance, Meta includes the first 1,000 service replies per business number each month free, then charges about $0.004 per reply to Ghana numbers; your quote shows the expected figure for your volume.</p>
    <p className="conversation-note">Typical first conversation: 15 minutes on WhatsApp. No obligation.</p>
  </div></Reveal>
}


export function NextStepsSection() {
  const ref = useRef<HTMLElement | null>(null)
  const [filled, setFilled] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setFilled(true); return }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setFilled(true); observer.disconnect() } }, { threshold: 0.35 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const steps = [
    { n: '01', title: 'A 15-minute WhatsApp chat', body: 'Tell us where enquiries pile up. No obligation, no tech knowledge needed.' },
    { n: '02', title: 'A free audit and a fixed written quote', body: 'One workflow, price in writing before work begins: 50% to start, 50% on handover, Meta/AI fees itemised. Nothing starts until you agree.' },
    { n: '03', title: 'A pilot with your team in control', body: 'Your after-hours note approved word for word, replies drafted from information you approve, urgent cases to a person. We expand only after it proves itself.' },
  ]
  return <section ref={ref} className="next-steps section" id="next-steps" aria-labelledby="next-steps-title"><div className="container"><div className="section-heading centered"><span className="kicker">WHAT HAPPENS NEXT</span><h2 id="next-steps-title">Saying yes commits you to a conversation, not a contract.</h2></div><ol className={`next-steps-grid${filled ? ' is-filled' : ''}`}>{steps.map(step => <li key={step.n}><span className="next-step-no">{step.n}</span><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol></div></section>
}

export function ContactSection({ intakeRef }: ContactProps) {
  return <Reveal as="section" className="intake-section section" id="contact"><div className="container contact-faq"><div><span className="kicker">ACT 4 · BEFORE YOU DECIDE</span><h2>Good to know.</h2><p className="contact-lead">Straight answers, then one clear next step. Prefer email? <a href={`mailto:${contactEmail}`}>{contactEmail}</a> <CopyButton value={contactEmail} label="Email address" /> · WhatsApp {contactWhatsAppDisplay} <CopyButton value={contactWhatsAppDisplay} label="WhatsApp number" /></p></div><div className="faq-list">
    {faqItems.filter(item => item.confirmed && item.answer.trim()).map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
  </div></div><div ref={intakeRef} /></Reveal>
}
export function FinalCtaSection() {
  return <section className="final-cta section"><div className="container final-cta-inner"><span className="kicker">START WITH ONE WORKFLOW</span><h2>Nobody left on read.<br />Your team still in control.</h2><p>A free audit, a fixed written quote, and a pilot your team approves reply by reply. Saying yes commits you to a conversation, not a contract.</p><div className="hero-actions final-cta-actions"><a className="button button-primary button-pill" href={whatsappHref('Hi Oblivion Automation, I’d like to book a free workflow audit for my business.', 'final cta')} target="_blank" rel="noopener noreferrer">Book your free workflow audit</a></div></div></section>
}
