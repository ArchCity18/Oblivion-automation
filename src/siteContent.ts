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
    'I’m Archilles. I build automation for small teams here in Ghana — the kind that drafts the first reply and then stops, so a person still makes the calls that matter. We start with one workflow, see how it handles real enquiries, and only grow from there.',
  photoUrl: '',
}

export const pricingPlans = [
  {
    id: 'starter',
    eyebrow: 'FIRST 3 ONLY',
    title: 'Founding pilot',
    suitableFor:
      'One enquiry workflow, scoped and reviewed with your team before anything goes live.',
    priceLine: 'GH₵500 setup + GH₵300/month',
    priceNote: 'Founding price while we build our first case studies. Standard setup from GH₵1,800 after the founding places fill.',
    featuredReason: 'Best first step',
    includes: [
      'One customer-enquiry workflow',
      'Replies based on information you approve',
      'Human handoff for exceptions',
      'Monthly tuning, support and handover notes included',
    ],
    limits: [
      'Up to 300 enquiries a month',
      'Support Mon–Sat, 8am–6pm, on WhatsApp',
      'Up to 2 hours of tuning a month',
      '3-month minimum, then cancel with 30 days’ notice',
    ],
  },
  {
    id: 'pilot',
    eyebrow: 'GUIDED BUILD',
    title: 'Full setup',
    suitableFor:
      'A short pilot on real enquiries, with human approval while accuracy is proven.',
    priceLine: 'From GH₵3,500 setup + GH₵500/month',
    priceNote: 'For teams that want lead capture, calendar checks and staff handoff from day one.',
    featuredReason: '',
    includes: [
      'Everything in the Founding pilot',
      'Lead summary for follow-up',
      'Calendar or availability checks',
      'Sample replies reviewed with your team, adjustments included',
    ],
    limits: [
      'Up to 1,000 enquiries a month',
      'Support Mon–Sat, 8am–6pm, on WhatsApp',
      'Up to 4 hours of tuning a month',
      '3-month minimum, then cancel with 30 days’ notice',
    ],
  },
  {
    id: 'operations',
    eyebrow: 'OPERATIONS',
    title: 'Monthly care',
    suitableFor:
      'Additional workflows once the first one is earning its keep.',
    priceLine: 'From GH₵800/month',
    priceNote: 'Ongoing tuning, new flows and a monthly review of what the workflow handled.',
    featuredReason: '',
    includes: [
      'Additional agreed workflows',
      'Channel connections where available',
      'Support level agreed in the quote',
      'We sit with you and review what went wrong and what got handed over',
    ],
    limits: [
      'Up to 6 hours of tuning and new flows a month',
      'Support Mon–Sat, 8am–6pm, on WhatsApp',
      'Month-to-month — cancel with 30 days’ notice',
    ],
  },
]

export const faqItems: { question: string; answer: string; confirmed: boolean }[] = [
  {
    question: 'What happens if the assistant isn’t sure?',
    answer: 'Then it says so. It only uses information you have approved, asks a follow-up if something is missing, and hands the conversation to your team whenever a person should take over.',
    confirmed: true,
  },
  {
    question: 'Will it sound like our business?',
    answer: 'That is the point. We write the replies the way you already talk to customers, inside the boundaries you set — and you read and approve them before anything goes live.',
    confirmed: true,
  },
  {
    question: 'Is the demo on this page connected to a live AI or WhatsApp?',
    answer:
      'No. The demo is a sample using example rules so you can see the shape of a reply, a team summary, and a human handoff. Nothing you type there is sent or saved. A real pilot is connected only after we agree the workflow, the approved information, and who approves replies.',
    confirmed: true,
  },
  {
    question: 'Will automation replace my team?',
    answer:
      'No. It takes the routine first replies off their plate so they can look after the customer in front of them. Anything that needs judgement still goes to a person.',
    confirmed: true,
  },
  {
    question: 'Where does AI come in — and where doesn’t it?',
    answer:
      'Honestly: the sorting and first draft can use AI, working only from information you approved. The rules around it are not AI — your approved answers, your prices, who approves, and what must go to a person are fixed by you and checked before anything sends. The sample on this page uses simple example rules, not live AI, so you can see the shape safely.',
    confirmed: true,
  },
  {
    question: 'How is pricing worked out?',
    answer:
      'Published prices are the starting point: the Founding pilot is GH₵500 setup + GH₵300/month for our first three clients (standard setup from GH₵1,800 after those places fill), Full setup is from GH₵3,500 setup + GH₵500/month, and Monthly care is from GH₵800/month. Each plan states its enquiry limit, support hours and tuning hours on the card above. After a free audit you get a fixed written quote before work begins — 50% to start, 50% on handover, with Meta WhatsApp and AI usage fees itemised separately.',
    confirmed: true,
  },
]

// Service offers, industry workflows and trust copy live here with the
// rest of the business content so there is a single content source.

export const offers = [
  { n: '01', title: 'Customer enquiry automation', problem: 'Messages arrive while the team is serving someone else.', works: 'A prepared first reply answers common questions from information you approve.', gain: 'Nobody left on read.', human: 'Unclear, sensitive or unusual questions can be passed to your team.', flow: 'ENQUIRY → FIRST REPLY → TEAM WHEN NEEDED' },
  { n: '02', title: 'Lead capture & qualification', problem: 'Useful details get buried in chats, calls or email threads.', works: 'A short guided conversation collects the details your team needs.', gain: 'One short summary, not a long chat scroll.', human: 'Your team reviews the request and decides how to follow up.', flow: 'MESSAGE → KEY DETAILS → FOLLOW-UP' },
  { n: '03', title: 'Appointment scheduling', problem: 'Back-and-forth messages make arranging a visit harder than it should be.', works: 'The assistant can collect preferred days, times and contact details.', gain: 'Requests arrive complete.', human: 'Without a confirmed calendar connection, your team confirms availability.', flow: 'PREFERENCE → AVAILABILITY CHECK → CONFIRMATION' },
  { n: '04', title: 'Administrative workflow automation', problem: 'Routine copying and sorting takes time away from customer work.', works: 'A defined workflow can structure information from the documents and inputs you choose.', gain: 'Same tidy format every time.', human: 'A person checks exceptions and approves consequential records.', flow: 'DOCUMENT → STRUCTURED DETAILS → HUMAN REVIEW' },
  { n: '05', title: 'Help with everyday operations', problem: 'Small process gaps can create repeated follow-ups and handoff confusion.', works: 'We map one process with your team and see where sorting and drafting help — AI where it earns its place, plain rules where it doesn’t.', gain: 'Scoped to how you already work.', human: 'Your team sets the rules, reviews the outcome and owns the decisions.', flow: 'YOUR PROCESS → AGREED RULES → TEAM-LED WORKFLOW' },
]
export const industryWorkflows = [
  { id:'clinic', tab:'Dental & Medical Clinic', title:'The 9pm tooth-pain message — answered tonight, drafted by morning.', nodes:[['✉','Patient messages','WhatsApp · 9:04pm'],['✓','Your note sends at once','Text you approved in advance'],['✳','Sort how urgent it is','Pain level + what they need'],['✎','Draft ready for morning','Next open slot offered'],['✋','Reception approves','In the morning, one tap']], subs:['Approved facts','Calendar','Patient log'], outcome:'At night, your pre-approved note replies straight away — received, opening time, and what to do in an emergency. The real reply waits as a draft your receptionist approves in the morning. Nobody approves anything at midnight.' },
  { id:'logistics', tab:'Logistics & Dispatch', title:'“Where is my parcel?” answered without stopping the vans.', nodes:[['✉','Customer asks','WhatsApp · tracking'],['✓','Check dispatch sheet','Status · rider · ETA'],['✳','Sort the issue','Delay · complaint · new job'],['✎','Draft update','Clear ETA, no guessing'],['✋','Dispatcher approves','Owner decides']], subs:['Dispatch sheet','Rider list','Job log'], outcome:'Customers get honest status updates drafted from your own dispatch data — and complaints reach a person before they become public.' },
  { id:'realestate', tab:'Real Estate Agency', title:'Viewing requests qualified while your agents are out showing homes.', nodes:[['✉','Buyer enquires','WhatsApp · listing link'],['✓','Check listings','Price · area · availability'],['✳','Qualify the buyer','Budget + timeline'],['✎','Draft viewing options','Times that fit the agent'],['✋','Agent approves','Owner decides']], subs:['Listings','Agent calendar','Lead log'], outcome:'Every enquiry captured with budget and area, viewing options drafted, and the agent walks in already knowing who is serious.' },
] as const
export const trustPoints = [
  { title:'You can see everything it did', body:'Open any enquiry and read exactly what was checked, what was drafted, and who approved it. No black box.', note:['WHAT DID IT DO?','Checked your approved price list twice before drafting.'] },
  { title:'Rules around every reply', body:'Clear rules you set, approved facts only, and a person’s approval before the real reply reaches the customer. No invented prices, no silent sends — the only message that sends on its own is the after-hours note whose exact words you approved in advance.', note:["WHAT DIDN'T IT DO?",'Quote a discount. That needs the owner, so it asked first.'] },
  { title:'Urgent means a person, fast', body:'Pain, a complaint, anything unclear — that goes straight to your team with the full message attached. Never a generic bot answer.', note:['ESCALATED IN 40 SECONDS','Severe pain flagged. Reception alerted with the summary.'] },
] as const
