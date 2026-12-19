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
