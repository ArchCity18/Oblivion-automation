// Oblivion Automation site content.
// Contact details are filled in from Archilles before deployment.
// Do not invent pricing, testimonials, or proof claims here.

export const contactEmail = 'obilivionautomation@gmail.com'
export const contactWhatsAppNumber = '233505121863'
export const contactWhatsAppDisplay = '+233 50 512 1863'

// No public proof yet. This section stays hidden until there is a real
// walkthrough, pilot note, or customer quote to show.
export const proof = {
  walkthrough: { url: '', type: 'video', alt: '', caption: '' },
  pilotNote: '',
  quote: { text: '', attribution: '' },
}

export const founder = {
  name: 'Archilles Kwame Amankwah Ahwireng',
  role: 'Founder, Oblivion Automation',
  city: 'Accra, Ghana',
  background:
    'I build practical automation for small teams: helpful first replies, clear handoffs, and human approval for decisions that need a person. We start with one workflow, prove it on real enquiries, and only then expand.',
  photoUrl: '',
}

export const pricingPlans = [
  {
    id: 'starter',
    eyebrow: 'FOUNDING PILOT',
    title: 'First workflow',
    suitableFor:
      'One enquiry workflow, scoped and reviewed with your team before anything goes live.',
    priceLine: 'GH₵500 setup + GH₵300/month',
    priceNote: 'Founding price while we build our first case studies. Standard setup from GH₵1,800 after the founding places fill.',
    featuredReason: 'Best first step',
    includes: [
      'One customer-enquiry workflow',
      'Replies based on information you approve',
      'Human handoff for exceptions',
      'Monthly tuning and support included in care plan',
      'Handover notes for your team',
    ],
  },
  {
    id: 'pilot',
    eyebrow: 'PILOT',
    title: 'Guided pilot',
    suitableFor:
      'A short pilot on real enquiries, with human approval while accuracy is proven.',
    priceLine: 'From GH₵3,500 setup + GH₵500/month',
    priceNote: 'For teams that want lead capture, calendar checks and staff handoff from day one.',
    featuredReason: '',
    includes: [
      'Everything in First workflow',
      'Lead summary for follow-up',
      'Calendar or availability checks',
      'Review of sample replies with your team',
      'Adjustments during the pilot',
    ],
  },
  {
    id: 'operations',
    eyebrow: 'GROW',
    title: 'Operations support',
    suitableFor:
      'Additional workflows once the first one is earning its keep.',
    priceLine: 'From GH₵800/month',
    priceNote: 'Ongoing tuning, new flows and a monthly review of what the workflow handled.',
    featuredReason: '',
    includes: [
      'Additional agreed workflows',
      'Channel connections where available',
      'Support level agreed in the quote',
      'Periodic review of failures and exceptions',
    ],
  },
]

export const faqItems: { question: string; answer: string; confirmed: boolean }[] = [
  {
    question: 'Is the demo on this page connected to a live AI or WhatsApp?',
    answer:
      'No. The demo is a sample using example rules so you can see the shape of a reply, a team summary, and a human handoff. Nothing you type there is sent or saved. A real pilot is connected only after we agree the workflow, the approved information, and who approves replies.',
    confirmed: true,
  },
  {
    question: 'Will automation replace my team?',
    answer:
      'No. The goal is to handle routine first replies and follow-up prompts so your team can focus on customers and exceptions. Decisions that need a person are handed to a person.',
    confirmed: true,
  },
  {
    question: 'What do you need from us to start?',
    answer:
      'Examples of common enquiries, the answers your team already gives, your opening hours and booking rules, and one person who can approve replies during the pilot. We scope one workflow first instead of automating everything at once.',
    confirmed: true,
  },
  {
    question: 'How is pricing worked out?',
    answer:
      'Published prices are the starting point: the First workflow founding pilot is GH₵500 setup + GH₵300/month for our first three clients (standard setup from GH₵1,800 after those places fill), the Guided pilot is from GH₵3,500 setup + GH₵500/month, and Operations support is from GH₵800/month. After a free audit you get a fixed written quote before work begins — 50% to start, 50% on handover, with Meta WhatsApp and AI usage fees itemised separately.',
    confirmed: true,
  },
]
