import { contactWhatsAppNumber } from './siteContent.ts'

/**
 * Builds a wa.me link with a prefilled message.
 *
 * Every conversion point passes its own context (plan, service, industry)
 * plus a discreet source tag, so Archilles can tell which part of the site
 * produced a conversation without the visitor re-explaining themselves.
 * The visitor sees the draft in WhatsApp and can edit or delete any of it
 * before sending — nothing is sent by the site itself.
 */
export function whatsappHref(message: string, source: string): string {
  const text = `${message}\n\n(via the Oblivion Automation website — ${source})`
  return `https://wa.me/${contactWhatsAppNumber}?text=${encodeURIComponent(text)}`
}

export const conversationMessage =
  "Hi Oblivion Automation, I'd like a 15-minute WhatsApp conversation about my business. I understand this first conversation is no-obligation."
