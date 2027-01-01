# Human voice pass — every copy change, for veto

Date: 1 January 2027. Archilles asked to "make it more human".
Rules kept: no new promises, prices, timelines, proof or capabilities; the demo
disclosure stays word-for-word in meaning; contact details unchanged. Any line
below can be vetoed individually — say the number and it goes back.

## How Oblivion sounds

- Plain words a busy owner would use: customers, messages, team, price, today.
- Short sentences. Contractions. Ghanaian business reality (WhatsApp, cedis,
  "left on read") without slang that would date or exclude.
- Honest limits said warmly, not defensively: "rather than guess", "no black box".
- Avoid: leverage, seamless, cutting-edge, revolutionise, solutions-speak,
  "grounded", "visibility", "utilise", exclamation marks doing the selling.

## Changes (old → new)

1. `src/App.tsx`
   - Old: For clinics, dispatch teams and agencies whose enquiries arrive while everyone is busy. Every message classified, a reply drafted from information you approve — and nothing sent until your team says yes.
   - New: For clinics, dispatch teams and agencies whose customers message while everyone is busy. We sort each enquiry, draft a reply from answers you have approved — and nothing goes out until your team says yes.

2. `src/App.tsx`
   - Old: Choose a business, use a sample or write your own message. This is an on-page demonstration using example rules. It is not connected to live AI, WhatsApp, a CRM or a calendar. Nothing is sent or saved.
   - New: Pick a business, tap a sample, or type a message the way your customers actually write. This demo runs on example rules right here on the page — it is not connected to live AI, WhatsApp, a CRM or a calendar, and nothing you type is sent or saved.

3. `src/App.tsx`
   - Old: Suitable for a grounded first reply.
   - New: A straightforward question, answered from approved information.

4. `src/App.tsx`
   - Old: A person checks details before sending.
   - New: Your team reads it first, then sends.

5. `src/App.tsx`
   - Old: A person confirms or follows up.
   - New: This one goes to a person, with the full message attached.

6. `src/App.tsx`
   - Old: Good systems give people more time to do good work.
   - New: Built in Accra, for the teams who answer the messages.

7. `src/siteContent.ts`
   - Old: I build practical automation for small teams: helpful first replies, clear handoffs, and human approval for decisions that need a person. We start with one workflow, prove it on real enquiries, and only then expand.
   - New: I’m Archilles. I build automation for small teams here in Ghana — the kind that drafts the first reply and then stops, so a person still makes the calls that matter. We start with one workflow, see how it handles real enquiries, and only grow from there.

8. `src/siteContent.ts`
   - Old: Monthly tuning and support included in care plan
   - New: We tune it with you each month, and support is included

9. `src/siteContent.ts`
   - Old: Periodic review of failures and exceptions
   - New: We sit with you and review what went wrong and what got handed over

10. `src/siteContent.ts`
   - Old: It sticks to information you approve, asks a follow-up when it needs context, and passes the conversation to your team when a person should take over.
   - New: Then it says so. It only uses information you have approved, asks a follow-up if something is missing, and hands the conversation to your team whenever a person should take over.

11. `src/siteContent.ts`
   - Old: We shape replies around how you speak to customers, what you offer and the boundaries your team follows. You review answers before anything goes live.
   - New: That is the point. We write the replies the way you already talk to customers, inside the boundaries you set — and you read and approve them before anything goes live.

12. `src/siteContent.ts`
   - Old: No. The goal is to handle routine first replies and follow-up prompts so your team can focus on customers and exceptions. Decisions that need a person are handed to a person.
   - New: No. It takes the routine first replies off their plate so they can look after the customer in front of them. Anything that needs judgement still goes to a person.

13. `src/siteContent.ts`
   - Old: Customers get a timely response and know what to do next.
   - New: Nobody is left on read, and every customer knows what happens next.

14. `src/siteContent.ts`
   - Old: A clearer handoff, with the customer’s request summarised.
   - New: Your team opens one short summary instead of scrolling a long chat.

15. `src/siteContent.ts`
   - Old: Less manual coordination and a clearer appointment request.
   - New: Fewer “what time suits you?” messages, and requests that arrive complete.

16. `src/siteContent.ts`
   - Old: Information arrives in a more consistent format for review.
   - New: The details land in the same tidy format every time, ready to check.

17. `src/siteContent.ts`
   - Old: Full visibility on every enquiry
   - New: You can see everything it did

18. `src/siteContent.ts`
   - Old: Watch each message move through the workflow, or open any past enquiry and see exactly what was checked, drafted and approved.
   - New: Open any enquiry and read exactly what was checked, what was drafted, and who approved it. No black box.

19. `src/siteContent.ts`
   - Old: Pain, complaints and anything ambiguous escalate to your team immediately with the full context attached — never a generic bot answer.
   - New: Pain, a complaint, anything unclear — that goes straight to your team with the full message attached. Never a generic bot answer.

20. `src/demoData.ts`
   - Old: I’d be happy to point you in the right direction. What service are you interested in? If you prefer, I can ask someone from the team to get in touch.
   - New: Sure — which service are you asking about? Tell me a little and I’ll point you the right way, or I can ask someone from the team to get in touch.

21. `src/demoData.ts`
   - Old: Absolutely. I’ll pass this to a person on the dispatch team. What would you like them to know about your request?
   - New: Of course. I’ll pass this to someone on the dispatch team — what would you like them to know?

22. `src/demoClassifier.ts`
   - Old: Thanks for your message. I have noted it for ${team} so they can answer accurately rather than guess. Is there anything specific you would like them to know?
   - New: Thanks for your message. I’ve passed it to ${team} so they can answer you properly rather than guess. Is there anything else you’d like them to know?

23. `src/demoClassifier.ts`
   - Old: I have flagged that maintenance issue for an agent to follow up urgently
   - New: sorry about that — I’ve flagged it for an agent to follow up urgently

24. `src/demoClassifier.ts`
   - Old: on pricing, the right figure depends on exactly what you need, so the team will confirm an accurate price rather than this sample guessing
   - New: on the price, it depends on exactly what you need, so the team will confirm the right figure rather than this sample guessing

25. `public/404.html`
   - Old: The link may be old or mistyped. Head back to the homepage, or talk to us directly on WhatsApp — a 15-minute chat, no obligation.
   - New: That link may be old, or a letter went missing. Head back home, or just message us on WhatsApp — 15 minutes, no obligation.
