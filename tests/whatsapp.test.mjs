import { test } from 'node:test'
import assert from 'node:assert/strict'
import { whatsappHref, conversationMessage } from '../src/whatsapp.ts'

test('builds a wa.me link to the published number with encoded context and source', () => {
  const href = whatsappHref(
    "Hi Oblivion Automation, I'd like a quote for the First workflow founding pilot (GH₵500 setup + GH₵300/month).",
    'pricing',
  )
  assert.ok(href.startsWith('https://wa.me/233505121863?text='))
  const text = decodeURIComponent(href.split('?text=')[1])
  assert.match(text, /First workflow founding pilot/)
  assert.match(text, /GH₵500 setup/)
  assert.match(text, /\(via the Oblivion Automation website — pricing\)$/)
})

test('special characters are URL-encoded, not raw', () => {
  const href = whatsappHref('Price & availability? 50% deposit', 'services')
  assert.ok(!href.includes(' & '))
  assert.ok(href.includes('%26'))
  assert.ok(href.includes('%3F'))
})

test('generic conversation message states the no-obligation first chat', () => {
  assert.match(conversationMessage, /15-minute/)
  assert.match(conversationMessage, /no-obligation/)
})
