import { useEffect, useRef, useState, type FormEvent, type Ref } from 'react'
import { motion } from 'framer-motion'
import { contactEmail, contactWhatsAppDisplay, faqItems, founder, pricingPlans, proof } from './siteContent'
import { conversationMessage, whatsappHref } from './whatsapp'

type ContactProps = { intakeRef?: Ref<HTMLDivElement>; reducedMotion: boolean }
type Plan = (typeof pricingPlans)[number]
const waConversation = whatsappHref(conversationMessage, 'contact')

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
  return <section className="founder section" aria-labelledby="founder-title"><div className={`container founder-layout${founder.photoUrl ? ' has-photo' : ' no-photo'}`}>{founder.photoUrl && <div className="founder-portrait"><img src={founder.photoUrl} alt={`Portrait of ${founder.name}`} loading="lazy" /></div>}<div><span className="kicker">WHO WE ARE</span><h2 id="founder-title">Who’s behind this</h2><h3>{founder.name}</h3>{founder.role && <p className="founder-role">{founder.role}</p>}{founder.city && <p className="founder-city">{founder.city}</p>}{founder.background && <p className="founder-background">{founder.background}</p>}</div></div></section>
}

export function PricingSection({ openAudit, reducedMotion }: { openAudit: (message: string, source: string) => void; reducedMotion: boolean }) {
  return <motion.section className="pricing section" id="pricing" initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reducedMotion ? 0 : 0.5 }}><div className="container"><div className="section-heading centered"><span className="kicker">A SCOPE WE AGREE BEFORE WORK STARTS</span><h2>Small first step.<br /><span>Room to build on it.</span></h2><p>Honest cedis, no surprises. Founding pilot places are limited to our first three clients — after that, standard pricing applies.</p></div>
    <div className="pricing-grid pricing-three">{pricingPlans.map((plan: Plan) => <article className={`price-card${plan.featuredReason ? ' price-featured' : ''}`} key={plan.id}>
      {plan.featuredReason && <span className="featured-ribbon">{plan.featuredReason}</span>}<span className="plan-label">{plan.eyebrow}</span><h3>{plan.title}</h3><p>{plan.suitableFor}</p>
      <div className="scope-price">{plan.priceLine}</div><p className="price-note">{plan.priceNote}</p>
      <ul className="price-includes">{plan.includes.map((item: string) => <li key={item}>{item}</li>)}</ul>
      <button type="button" className={`button ${plan.featuredReason ? 'button-primary' : 'button-quiet'} full`} onClick={() => openAudit(plan.id === 'starter' ? `Hi Oblivion Automation, I’d like a quote for the First workflow founding pilot (${plan.priceLine}). Is a founding place still available?` : `Hi Oblivion Automation, I’d like a quote for ${plan.title} (${plan.priceLine}).`, 'pricing')}>Request a quote <span aria-hidden="true">↗</span></button>
    </article>)}</div>
    <div className="price-factors-once"><strong>What affects the final price</strong><ul><li>Number of workflows</li><li>Channels connected</li><li>Languages required</li><li>Support level</li></ul></div>
    <p className="pricing-note">Prices in Ghana cedis. 50% to start, 50% on handover. Meta WhatsApp and AI usage fees are separate and itemised in your written quote after a free audit — the quote fixes the final figure before work begins.</p>
    <p className="conversation-note">Typical first conversation: 15 minutes on WhatsApp. No obligation.</p>
  </div></motion.section>
}


export function NextStepsSection() {
  const steps = [
    { n: '01', title: 'A 15-minute WhatsApp chat', body: 'Tell us where the day gets stuck — which enquiries pile up, and what your team answers again and again. No obligation, and no need to understand the technology first.' },
    { n: '02', title: 'A free audit and a fixed written quote', body: 'We scope one workflow and put the price in writing before work begins: 50% to start, 50% on handover, with Meta WhatsApp and AI usage fees itemised separately. Nothing starts until you agree the scope.' },
    { n: '03', title: 'A pilot with your team in control', body: 'Replies are drafted from information you approve and reviewed with your team before anything goes live. Exceptions and urgent cases go straight to a person. We expand only after the first workflow proves itself on real enquiries.' },
  ]
  return <section className="next-steps section" id="next-steps" aria-labelledby="next-steps-title"><div className="container"><div className="section-heading centered"><span className="kicker">WHAT HAPPENS NEXT</span><h2 id="next-steps-title">Saying yes commits you<br /><span>to a conversation, not a contract.</span></h2></div><ol className="next-steps-grid">{steps.map(step => <li key={step.n}><span className="next-step-no">{step.n}</span><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol></div></section>
}

export function ContactSection({ intakeRef, reducedMotion }: ContactProps) {
  const [form, setForm] = useState({ businessName: '', email: '', phone: '', businessActivity: '', automationNeeds: '' })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState<'email' | 'whatsapp' | null>(null)
  const [copyFailed, setCopyFailed] = useState(false)
  const successHeading = useRef<HTMLHeadingElement | null>(null)
  const businessNameInput = useRef<HTMLInputElement | null>(null)
  const briefLines = [
    `Business: ${form.businessName}`,
    ...(form.businessActivity.trim() ? [`What we do: ${form.businessActivity}`] : []),
    `What we want to make easier: ${form.automationNeeds}`,
    ...(form.email.trim() ? [`Email: ${form.email}`] : []),
    ...(form.phone.trim() ? [`Phone: ${form.phone}`] : []),
  ]
  const briefText = briefLines.join('\n')
  const emailHref = `mailto:${contactEmail}?subject=${encodeURIComponent(`Automation enquiry from ${form.businessName || 'a business'}`)}&body=${encodeURIComponent(briefText)}`
  const briefWhatsappHref = whatsappHref(`Hi Oblivion Automation,\n\n${briefText}`, 'contact form')
  useEffect(() => { if (submitted) successHeading.current?.focus() }, [submitted])
  function change(field: keyof typeof form, value: string) { setForm(current => ({ ...current, [field]: value })) }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSubmitted(true)
  }
  function editDetails() {
    setSubmitted(false)
    window.setTimeout(() => businessNameInput.current?.focus(), 0)
  }
  async function copy(kind: 'email' | 'whatsapp', value: string) {
    try { await navigator.clipboard.writeText(value); setCopyFailed(false); setCopied(kind); window.setTimeout(() => setCopied(null), 1800) } catch { setCopied(null); setCopyFailed(true) }
  }
  return <motion.section className="intake-section section" id="contact" initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reducedMotion ? 0 : 0.5 }}><div className="container contact-faq"><div><span className="kicker">A FEW THINGS PEOPLE ASK</span><h2>Good to know.</h2></div><div className="faq-list">
    <details><summary>What happens if the assistant isn’t sure?</summary><p>It sticks to information you approve, asks a follow-up when it needs context, and passes the conversation to your team when a person should take over.</p></details>
    <details><summary>Will it sound like our business?</summary><p>We shape replies around how you speak to customers, what you offer and the boundaries your team follows. You review answers before anything goes live.</p></details>
    <details><summary>Do we need to replace our tools?</summary><p>We first look at the tools your team already relies on and explain any connection limits before work begins.</p></details>
    {faqItems.filter(item => item.confirmed && item.answer.trim()).map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
  </div></div><div className="container intake-layout" ref={intakeRef}><div className="intake-intro"><span className="kicker">WHEN YOU’RE READY</span><h2>Tell us where the day gets stuck.</h2><p>Share a few details, then choose whether to prepare an email or WhatsApp message. Nothing is sent until you send it.</p><div className="intake-alt"><a className="button button-primary" href={waConversation} target="_blank" rel="noopener noreferrer">Talk it through on WhatsApp <span aria-hidden="true">↗</span></a><a className="button button-quiet contact-email-cta" href={`mailto:${contactEmail}`}>Email us <span aria-hidden="true">↗</span></a></div></div>
    <div className="intake-card">{submitted ? <div className="intake-success" role="status"><span className="intake-badge">✓ BRIEF READY</span><h3 ref={successHeading} tabIndex={-1}>Thanks, {form.businessName}.</h3><p>Your message is ready. Choose how you’d like to send it. This form does not send anything by itself.</p><div className="intake-summary"><div><b>Business</b><span>{form.businessName}</span></div><div><b>What to make easier</b><span>{form.automationNeeds}</span></div></div><div className="intake-actions"><a className="button button-primary" href={briefWhatsappHref} target="_blank" rel="noopener noreferrer">Continue in WhatsApp <span aria-hidden="true">↗</span></a><a className="button button-quiet" href={emailHref}>Open email draft <span aria-hidden="true">↗</span></a></div><div className="contact-copy-list"><div><b>Email</b><span>{contactEmail}</span><button type="button" onClick={() => copy('email', contactEmail)}>{copied === 'email' ? 'Copied' : 'Copy'}</button></div><div><b>WhatsApp</b><span>{contactWhatsAppDisplay}</span><button type="button" onClick={() => copy('whatsapp', contactWhatsAppDisplay)}>{copied === 'whatsapp' ? 'Copied' : 'Copy'}</button></div></div>{copyFailed && <p className="contact-form-error" role="alert">Copying did not work in this browser. You can select the email or WhatsApp number above and copy it manually.</p>}<p className="no-send-note">This form does not send or store your details. It prepares a draft that opens in WhatsApp or your email app — you review it and press send there.</p><button type="button" className="intake-reset" onClick={editDetails}>Edit details</button></div> : <form className="intake-form" onSubmit={submit} noValidate>
      <label><span>Business name</span><input ref={businessNameInput} type="text" required autoComplete="organization" maxLength={120} placeholder="Your business name" value={form.businessName} onChange={event => change('businessName', event.target.value)} /></label>
      <div className="intake-row"><label><span>Email address <small>optional — only if you would like a reply by email</small></span><input type="email" autoComplete="email" inputMode="email" maxLength={160} placeholder="you@company.com" value={form.email} onChange={event => change('email', event.target.value)} /></label><label><span>Phone number <small>optional — WhatsApp already shares your number when you message us</small></span><input type="tel" autoComplete="tel" inputMode="tel" pattern="[+0-9][0-9 ()-]{6,}" title="Enter a phone number, for example +233 50 000 0000" maxLength={32} placeholder="+233 50 000 0000" value={form.phone} onChange={event => change('phone', event.target.value)} /></label></div>
      <label><span>What does your business do? <small>optional</small></span><input type="text" maxLength={160} placeholder="For example, a clinic or delivery service" value={form.businessActivity} onChange={event => change('businessActivity', event.target.value)} /></label>
      <label><span>What would you like to make easier?</span><textarea rows={4} required maxLength={1500} placeholder="Tell us about the task" value={form.automationNeeds} onChange={event => change('automationNeeds', event.target.value)} /></label>
      <p className="no-send-note">This form does not send or store anything by itself. It prepares a draft that opens in WhatsApp or your email app — you review it and press send there.</p><button type="submit" className="button button-primary full">Review your brief <span aria-hidden="true">→</span></button>
  </form>}</div></div></motion.section>
}
