/**
 * Deterministic classifier for the on-page sample demo.
 *
 * This is intentionally rule-based and testable: it is NOT live AI, it is
 * not connected to WhatsApp, a CRM, a calendar or any price list, and
 * nothing typed into the demo is sent or saved. Its job is to show the
 * shape of a real workflow — classify, extract, draft from approved
 * information, hand to a person when it matters — including for realistic,
 * ambiguous and multi-intent messages, not just the canned prompts.
 */

export type DemoIndustry = 'clinic' | 'logistics' | 'property'
export type DemoHandling = 'automated' | 'approval' | 'human'

export type DemoClassification = {
  intent: string
  handling: DemoHandling
  reply: string
  next: string
  topics: string[]
  extracted: Record<string, string>
}

const URGENT =
  /\b(emergency|urgent|urgently|bleeding|severe pain|chest pain|can'?t breathe|cannot breathe|difficulty breathing|accident|collapsed|unconscious)\b/
const PAIN = /\b(pain|painful|hurt|hurts|hurting|ache|aching|swollen|swelling|broken tooth|chipped|infection|fever)\b/
const PRICING = /\b(price|prices|cost|costs|how much|charge|charges|fee|fees|rate|rates|cedis|gh₵|ghs|pay|payment|deposit)\b/
const HOURS = /\b(open|opens|opening|close|closes|closing|hours|weekend|saturday|sunday|holiday)\b/
const BOOKING =
  /\b(book|booking|appointment|schedule|reserve|reservation|viewing|view|collection|collect|pickup|pick up|deliver|delivery|slot|available|availability)\b/
const BOOKING_NEGATED = /\b(don'?t|dont|do not|not|no need|never|won'?t|wont)\b[^.?!]{0,24}\b(book|booking|appointment|schedule|reserve|viewing|view)\b/
// Negated urgency/pain must not escalate: "no emergency", "not urgent",
// "not in pain" are reassurances, not alarms. Strip those phrases before
// testing so a second, real alarm word in the same message still escalates.
const URGENT_NEGATED = /\b(no|not|non|never)\b[^.?!]{0,16}\b(emergency|urgent|urgently)\b/g
const PAIN_NEGATED = /\b(not|no|never|without)\b[^.?!]{0,16}\b(pain|painful|hurt|hurts|hurting|ache|aching|swollen|swelling|fever)\b/g
const HUMAN = /\b(speak|talk|person|human|agent|someone|somebody|call me|phone me|manager|owner|receptionist)\b/
const LOCATION = /\b(where|located|location|address|directions|find you|near)\b/
const TRACKING = /\b(track|tracking|parcel|package|where is my|status|delay|delayed|late|rider|driver)\b/
const COMPLAINT = /\b(complaint|complain|damaged|broken|lost|missing|wrong|refund|angry|disappointed)\b/
const MAINTENANCE = /\b(leak|leaking|no water|no light|power|electricity|blocked|drain|repair|maintenance)\b/
const PROPERTY_SEARCH = /\b(rent|buy|bedroom|bedrooms|apartment|house|flat|land|budget|area)\b/
const GREETING_ONLY = /^(hi+|hello|hey|good (morning|afternoon|evening)|please|ok+|okay|thanks|thank you)[\s!.]*$/
const DAY =
  /\b(today|tomorrow|mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|saturdays?|sundays?|this weekend|next week)\b/
const TIME = /\b(\d{1,2}(?::\d{2})?\s*(?:am|pm)|\d{1,2}:\d{2})\b/

const teamName: Record<DemoIndustry, string> = {
  clinic: 'the clinic team',
  logistics: 'the dispatch team',
  property: 'an agent',
}

function capitalise(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function classifyDemoMessage(industry: DemoIndustry, rawText: string): DemoClassification {
  const text = rawText.trim()
  const lower = text.toLowerCase()
  const team = teamName[industry]
  const day = lower.match(DAY)?.[1]?.replace(/s$/, '')
  const time = lower.match(TIME)?.[1]
  const baseExtracted: Record<string, string> = { customer_message: text.slice(0, 180) }
  if (day) baseExtracted.preferred_day = capitalise(day)
  if (time) baseExtracted.preferred_time = time.toUpperCase()

  if (URGENT.test(lower.replace(URGENT_NEGATED, ' '))) {
    return {
      intent: 'urgent_human_follow_up',
      handling: 'human',
      reply:
        industry === 'clinic'
          ? 'This sample cannot assess urgent symptoms. Please contact the clinic directly now. If you may be in immediate danger, contact local emergency services.'
          : 'This sample cannot assess an urgent situation. Please contact the business directly now. If anyone may be in immediate danger, contact local emergency services.',
      next: 'Contact the business directly; use emergency services if there is immediate danger',
      topics: ['urgent'],
      extracted: { urgency: 'Flagged by a rule-based demo', ...baseExtracted },
    }
  }

  if (!text || GREETING_ONLY.test(lower) || lower.length < 3) {
    return {
      intent: 'unclear',
      handling: 'automated',
      reply: `Hello, thanks for getting in touch. What would you like help with — a price, opening hours, booking something, or speaking to ${team}?`,
      next: 'Ask what the customer needs',
      topics: [],
      extracted: { request: 'Not specified yet', ...baseExtracted },
    }
  }

  const topics: string[] = []
  if (industry === 'clinic' && PAIN.test(lower.replace(PAIN_NEGATED, ' '))) topics.push('pain or discomfort')
  if (industry === 'property' && MAINTENANCE.test(lower)) topics.push('maintenance issue')
  if (industry === 'logistics' && TRACKING.test(lower)) topics.push('delivery status')
  if (COMPLAINT.test(lower) && industry !== 'clinic') topics.push('complaint')
  if (PRICING.test(lower)) topics.push('pricing')
  if (HOURS.test(lower)) topics.push('opening hours')
  if (BOOKING.test(lower) && !BOOKING_NEGATED.test(lower)) {
    topics.push(industry === 'property' ? 'viewing request' : industry === 'logistics' ? 'collection or delivery request' : 'appointment request')
  }
  if (industry === 'property' && PROPERTY_SEARCH.test(lower)) topics.push('property search')
  if (LOCATION.test(lower) && !topics.includes('delivery status')) topics.push('location')
  if (HUMAN.test(lower)) topics.push('speak to a person')

  if (topics.length === 0) {
    return {
      intent: 'service_information',
      handling: 'approval',
      reply: `Thanks for your message. I’ve passed it to ${team} so they can answer you properly rather than guess. Is there anything else you’d like them to know?`,
      next: `Pass the message to ${team} for an accurate answer`,
      topics: ['general enquiry'],
      extracted: { request: 'General enquiry', ...baseExtracted },
    }
  }

  const needsHuman =
    topics.includes('pain or discomfort') ||
    topics.includes('maintenance issue') ||
    topics.includes('complaint') ||
    topics.includes('speak to a person')
  const handling: DemoHandling = needsHuman ? 'human' : topics.length > 1 || topics.includes('pricing') ? 'approval' : 'automated'

  const acknowledgements: string[] = []
  for (const topic of topics) {
    switch (topic) {
      case 'pain or discomfort':
        acknowledgements.push(
          'I am sorry you are in pain. I have flagged this for the clinic team to follow up with you directly — if it gets worse, please contact the clinic straight away',
        )
        break
      case 'maintenance issue':
        acknowledgements.push('sorry about that — I’ve flagged it for an agent to follow up urgently')
        break
      case 'delivery status':
        acknowledgements.push(
          'I cannot check a live dispatch sheet in this sample, so I have passed your delivery question to the dispatch team for an honest status update',
        )
        break
      case 'complaint':
        acknowledgements.push(`I am sorry about that. I have passed it to ${team} so a person can look into it properly`)
        break
      case 'pricing':
        acknowledgements.push(
          'on the price, it depends on exactly what you need, so the team will confirm the right figure rather than this sample guessing',
        )
        break
      case 'opening hours':
        acknowledgements.push(
          `on opening hours${day ? ` for ${capitalise(day)}` : ''}, this sample is not connected to the real schedule, so ${team} will confirm`,
        )
        break
      case 'appointment request':
      case 'collection or delivery request':
      case 'viewing request':
        acknowledgements.push(
          `I have noted your ${topic}${day ? ` for ${capitalise(day)}` : ''}${time ? ` at ${time}` : ''}; ${team} will confirm availability, as this sample has no live calendar`,
        )
        break
      case 'property search':
        acknowledgements.push('I have noted what you are looking for so an agent can match it against current listings')
        break
      case 'location':
        acknowledgements.push(`${team} can share the exact location and directions`)
        break
      case 'speak to a person':
        acknowledgements.push(`of course — I will make sure a person from ${team} follows up`)
        break
    }
  }

  const reply = capitalise(acknowledgements.join('; ')) + '.'
  const intent =
    topics.length > 1
      ? 'multi_intent_enquiry'
      : topics[0].replaceAll(' ', '_').replace('pain_or_discomfort', 'pain_or_discomfort_follow_up')

  return {
    intent,
    handling,
    reply,
    next: needsHuman
      ? `Hand to ${team} with the summary below`
      : `Draft held for ${team} to approve before sending`,
    topics,
    extracted: {
      request: topics.map(capitalise).join(' + '),
      ...(topics.includes('pain or discomfort') ? { urgency: 'Pain mentioned — human follow-up' } : {}),
      ...baseExtracted,
    },
  }
}
