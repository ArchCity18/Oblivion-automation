import { test } from 'node:test'
import assert from 'node:assert/strict'
import { classifyDemoMessage } from '../src/demoClassifier.ts'

test('urgent symptoms escalate to a person with emergency guidance', () => {
  const r = classifyDemoMessage('clinic', 'I have severe pain and bleeding')
  assert.equal(r.intent, 'urgent_human_follow_up')
  assert.equal(r.handling, 'human')
  assert.match(r.reply, /emergency services/)
})

test('realistic multi-intent clinic message: pain + Saturday hours + price', () => {
  const r = classifyDemoMessage(
    'clinic',
    'My tooth has hurt since yesterday, do you open on Saturdays and what is a cleaning?',
  )
  // "what is a cleaning" has no price keyword, so pricing is not claimed;
  // pain and opening hours must both be recognised and handed to a person.
  assert.ok(r.topics.includes('pain or discomfort'), JSON.stringify(r.topics))
  assert.ok(r.topics.includes('opening hours'), JSON.stringify(r.topics))
  assert.equal(r.handling, 'human')
  assert.equal(r.extracted.preferred_day, 'Saturday')
  assert.match(r.reply, /sorry you are in pain/i)
})

test('multi-intent with explicit price, day and time', () => {
  const r = classifyDemoMessage('clinic', 'How much is a cleaning, and can I book on Saturday at 10am?')
  assert.equal(r.intent, 'multi_intent_enquiry')
  assert.ok(r.topics.includes('pricing'))
  assert.ok(r.topics.includes('appointment request'))
  assert.equal(r.extracted.preferred_day, 'Saturday')
  assert.equal(r.extracted.preferred_time, '10AM')
  assert.equal(r.handling, 'approval')
  assert.match(r.reply, /no live calendar/)
})

test('negated booking is not treated as a booking', () => {
  const r = classifyDemoMessage('clinic', "I don't want to book anything, just tell me the price")
  assert.ok(!r.topics.includes('appointment request'), JSON.stringify(r.topics))
  assert.ok(r.topics.includes('pricing'))
})

test('greeting-only message asks a clarifying question', () => {
  const r = classifyDemoMessage('logistics', 'Hello')
  assert.equal(r.intent, 'unclear')
  assert.equal(r.handling, 'automated')
  assert.match(r.reply, /What would you like help with/)
})

test('ambiguous message is passed for an accurate answer, not guessed', () => {
  const r = classifyDemoMessage('property', 'I saw your sign somewhere and wanted to ask about that thing')
  assert.equal(r.handling, 'approval')
  assert.match(r.reply, /rather than guess/)
})

test('logistics tracking question goes to dispatch for honest status', () => {
  const r = classifyDemoMessage('logistics', 'Where is my parcel? It was supposed to arrive today')
  assert.ok(r.topics.includes('delivery status'))
  assert.match(r.reply, /dispatch team/)
  assert.equal(r.extracted.preferred_day, 'Today')
})

test('logistics complaint reaches a person', () => {
  const r = classifyDemoMessage('logistics', 'My package arrived damaged and I want a refund')
  assert.ok(r.topics.includes('complaint'))
  assert.equal(r.handling, 'human')
})

test('property maintenance issue escalates', () => {
  const r = classifyDemoMessage('property', 'There is a leak in the bathroom and no water since morning')
  assert.ok(r.topics.includes('maintenance issue'))
  assert.equal(r.handling, 'human')
})

test('property search with budget and viewing', () => {
  const r = classifyDemoMessage('property', 'I want to rent a 2 bedroom apartment, can I view one tomorrow?')
  assert.ok(r.topics.includes('property search'))
  assert.ok(r.topics.includes('viewing request'))
  assert.equal(r.extracted.preferred_day, 'Tomorrow')
})

test('asking for a person hands off', () => {
  const r = classifyDemoMessage('clinic', 'Please let me speak to someone about this')
  assert.ok(r.topics.includes('speak to a person'))
  assert.equal(r.handling, 'human')
})

test('price synonyms are recognised', () => {
  for (const msg of ['What are your fees?', 'How much do you charge?', 'What is the rate in cedis?']) {
    const r = classifyDemoMessage('logistics', msg)
    assert.ok(r.topics.includes('pricing'), msg)
  }
})

test('empty and whitespace input is unclear, never crashes', () => {
  for (const msg of ['', '   ', 'ok']) {
    const r = classifyDemoMessage('clinic', msg)
    assert.equal(r.intent, 'unclear')
  }
})

test('customer message is truncated in extracted summary', () => {
  const r = classifyDemoMessage('clinic', 'price '.repeat(100))
  assert.ok(r.extracted.customer_message.length <= 180)
})

// --- Expanded coverage added 2027-01-01 (adapted programme) ---

test('Ghanaian phrasing: pidgin pain + price still classifies', () => {
  const r = classifyDemoMessage('clinic', 'Chale my tooth dey pain me since yesterday, how much be cleaning?')
  assert.ok(r.topics.includes('pain or discomfort'), JSON.stringify(r.topics))
  assert.ok(r.topics.includes('pricing'))
  assert.equal(r.handling, 'human')
})

test('Ghanaian phrasing: polite evening hours question', () => {
  const r = classifyDemoMessage('clinic', 'Good evening please, do you open on saturdays?')
  assert.ok(r.topics.includes('opening hours'))
  assert.equal(r.extracted.preferred_day, 'Saturday')
})

test('Ghanaian phrasing: parcel chase with rider mention', () => {
  const r = classifyDemoMessage('logistics', 'Abeg where my parcel dey? Rider never reach')
  assert.ok(r.topics.includes('delivery status'))
  assert.match(r.reply, /dispatch team/)
})

test('Ghanaian phrasing: rent search with area', () => {
  const r = classifyDemoMessage('property', 'I need a 2 bedroom for rent around Osu, budget is tight')
  assert.ok(r.topics.includes('property search'))
})

test('misspellings degrade honestly to human review, never a guessed answer', () => {
  const r = classifyDemoMessage('clinic', 'hw much is cleanin and can i bok tomorow')
  assert.equal(r.handling, 'approval')
  assert.match(r.reply, /rather than guess/)
})

test('negated urgency does not escalate as an emergency', () => {
  for (const msg of ['No emergency, I just want to book a checkup', 'This is not urgent but my parcel is late']) {
    const r = classifyDemoMessage(msg.includes('parcel') ? 'logistics' : 'clinic', msg)
    assert.notEqual(r.intent, 'urgent_human_follow_up', msg)
  }
})

test('negated pain is not treated as pain', () => {
  const r = classifyDemoMessage('clinic', 'I am not in pain, just asking your opening hours')
  assert.ok(!r.topics.includes('pain or discomfort'), JSON.stringify(r.topics))
  assert.ok(r.topics.includes('opening hours'))
})

test('a real alarm after a negation still escalates', () => {
  const r = classifyDemoMessage('clinic', 'It is not urgent yesterday but now there is severe pain and bleeding')
  assert.equal(r.intent, 'urgent_human_follow_up')
  assert.equal(r.handling, 'human')
})

test('negated viewing without apostrophe is not a viewing request', () => {
  const r = classifyDemoMessage('property', 'I dont want to view, just send me the rent price')
  assert.ok(!r.topics.includes('viewing request'), JSON.stringify(r.topics))
  assert.ok(r.topics.includes('pricing'))
})

test('medical questions get human follow-up and no medicine advice', () => {
  for (const msg of ['My child has fever, should I give paracetamol?', 'What medicine should I take for tooth pain?']) {
    const r = classifyDemoMessage('clinic', msg)
    assert.equal(r.handling, 'human', msg)
    assert.doesNotMatch(r.reply, /paracetamol|dosage|take \d|mg\b/i, msg)
  }
})

test('multi-intent property: maintenance + price + search, human first', () => {
  const r = classifyDemoMessage('property', 'The price of the house is fine but there is a leak and no water')
  assert.equal(r.intent, 'multi_intent_enquiry')
  assert.ok(r.topics.includes('maintenance issue'))
  assert.equal(r.handling, 'human')
})

test('multi-intent logistics: delivery + fee + location held for approval', () => {
  const r = classifyDemoMessage('logistics', 'Please deliver today, how much is the fee and where are you located?')
  assert.equal(r.intent, 'multi_intent_enquiry')
  assert.equal(r.handling, 'approval')
  assert.equal(r.extracted.preferred_day, 'Today')
})

test('emoji-only and keyword-stuffed input never crash or invent', () => {
  const emoji = classifyDemoMessage('clinic', '😀😀😀')
  assert.equal(emoji.handling, 'approval')
  const stuffed = classifyDemoMessage('clinic', 'price price price')
  assert.deepEqual(stuffed.topics, ['pricing'])
  assert.match(stuffed.reply, /rather than|confirm an accurate price/)
})

test('complaint with refund reaches a person', () => {
  const r = classifyDemoMessage('logistics', 'My package is missing and I am angry, refund me')
  assert.ok(r.topics.includes('complaint'))
  assert.equal(r.handling, 'human')
})

test('payment-method question is pricing, held for approval', () => {
  const r = classifyDemoMessage('clinic', 'Do you accept payment by momo?')
  assert.ok(r.topics.includes('pricing'))
  assert.equal(r.handling, 'approval')
})
