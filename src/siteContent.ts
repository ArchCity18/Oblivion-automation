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
  name: 'Archilles',
  role: 'Founder, Oblivion Automation',
  city: 'Accra, Ghana',
  background:
    'I build practical automation for small teams: helpful first replies, clear handoffs, and human approval for decisions that need a person. We start with one workflow, prove it on real enquiries, and only then expand.',
  photoUrl: '',
}

export const pricingPlans = [
  {
    id: 'starter',
    eyebrow: 'START SMALL',
    title: 'First workflow',
    suitableFor:
      'One enquiry workflow, scoped and reviewed with your team before anything goes live.',
    fromPrice: '',
    currency: 'GH₵',
    featuredReason: '',
    includes: [
      'One customer-enquiry workflow',
      'Replies based on information you approve',
      'Human handoff for exceptions',
      'Handover notes for your team',
    ],
  },
  {
    id: 'pilot',
    eyebrow: 'PILOT',
    title: 'Guided pilot',
    suitableFor:
      'A short pilot on real enquiries, with human approval while accuracy is proven.',
    fromPrice: '',
    currency: 'GH₵',
    featuredReason: 'Best first step',
    includes: [
      'Everything in First workflow',
      'Lead summary for follow-up',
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
    fromPrice: '',
    currency: 'GH₵',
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
      'Pricing is quoted after a short scoping conversation, because it depends on the workflow, channels, and support level. You will know the full quote before anything goes live.',
    confirmed: true,
  },
  {
    question: 'What happens when the system is unsure?',
    answer:
      'It should not guess. Uncertain, sensitive, or urgent enquiries are summarised and handed to your team with the customer details needed to follow up.',
    confirmed: true,
  },
]
