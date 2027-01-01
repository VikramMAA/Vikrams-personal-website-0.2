---
title: "What does the WhatsApp Business API actually cost in India?"
seoTitle: "WhatsApp Business API Cost In India"
description: "Three layers, not one: Meta's per-message rate, your provider's markup, and GST. A worked monthly bill, plus the INR migration deadline on 31 December."
publishedAt: 2026-12-28
updatedAt: 2027-01-01
published: true
tags: ["WhatsApp", "Pricing", "Lead Generation"]
---

Start with the thing that had a deadline on it, because it has now passed.

Meta's own pricing documentation required eligible customers to migrate every Messaging account in the business portfolio to INR **by 31 December 2026**, and says that from 1 January 2027 Meta will no longer deliver messages from non-INR Messaging accounts. That date is behind us.

Not throttle. Not warn. Not deliver.

Check which currency your account bills in before you read the rest of this, because everything else here is a budgeting question and that one is an outage.

Now the actual answer. Your WhatsApp bill is three layers stacked on top of each other, and almost every pricing article written about this covers only the first one. Meta's per-message rate, your provider's platform fee, and GST on the total. The arithmetic is below.

## Layer one: what Meta charges

Since 1 July 2025 this is per message, not per conversation. [Meta's pricing documentation](https://developers.facebook.com/docs/whatsapp/pricing) is explicit that you are charged only when a message is delivered, and not at all for messages the user sends you.

Four categories: marketing, utility, authentication and service. The rate varies by market and by category, and India has its own rate card.

Three structural facts from that same page that change the maths more than the headline rate does.

Every business phone number gets 1,000 free service messages a month. They do not roll over, they reset monthly, and Meta starts charging from the 1,001st. That free tier applies to service messages only and began on 1 October 2026.

Volume tiers apply only to utility and authentication messages. The page carries this as an explicit warning, and it matters because people assume sending more marketing messages earns a discount. It does not.

Rates can only change on the 1st of a quarter, which is to say 1 January, 1 April, 1 July or 1 October, with a month's notice for a rate card change. So your bill cannot be surprised mid-quarter, and you have a predictable date to re-check.

On the rates themselves I am going to be careful. Meta keeps the India figures in a rate card linked from that page rather than in the page text, so I cannot stand behind a number I have not read off it today. The figures widely reported from the India rate card are about Rs 0.8631 per delivered marketing message and about Rs 0.115 for utility, authentication and service. Use those to sketch a budget, then read the live rate card before you commit to anything, because that is the only authoritative copy.

## Layer two: the markup nobody writes about

Here is the layer that makes most estimates wrong.

You do not buy from Meta. You buy through a business solution provider, and that provider sits on top of the per-message rate with a fee of its own. Sometimes a monthly platform charge, sometimes a per-message markup, frequently both, and the structure differs by who you signed with.

The effect is that providers quoting roughly Rs 1.09 a marketing message when Meta's reported rate is about Rs 0.8631 are not contradicting Meta. They are quoting their own number with the markup folded in, and usually not saying so.

**Which means a pricing article built from Meta's documentation alone will understate your bill, and so will a provider's pricing page that does not separate the two.** Ask your provider to break its invoice into pass-through message cost and platform fee. A provider that will not is answering the question.

## The bill, worked through

One realistic mid-size operation. Say 40,000 utility messages a month, which is order confirmations, delivery updates and appointment reminders, plus 8,000 marketing messages, plus service replies well inside the free tier.

**Meta message cost.** 40,000 utility at roughly Rs 0.115 is about Rs 4,600. 8,000 marketing at roughly Rs 0.8631 is about Rs 6,905. Service, under 1,000, is nil. That is roughly Rs 11,500 before anybody's markup.

**Provider layer.** A platform fee in the Rs 3,000 to Rs 12,000 a month range is common depending on seats, automation and support, and some providers add a per-message margin on top of that rather than instead of it. Take Rs 6,000 as a middle case.

**Subtotal, roughly Rs 17,500.** Then GST applies to the whole thing.

Two things to notice in that arithmetic. The marketing messages are 17% of the volume and about 60% of Meta's cost. And the provider fee is roughly a third of the bill while being the layer people never budget for.

Run it with your own volumes. The ratio between utility and marketing volume is what determines your bill, far more than the total count does.

## Layer three: GST, which is a real cost or not depending on you

GST applies on top. If you are registered and claiming properly it is recoverable as input credit, which makes it a cash flow matter rather than an expense. If you are not, it is money gone.

The treatment is the same as it is for your ad spend, and I have written that up in [GST input credit on Google and Meta ads](/blog/gst-input-credit-on-google-and-meta-ads/) rather than repeat it here. The one thing to confirm is that your provider invoices your registered entity with the correct GSTIN on it, because an invoice in a founder's name is not claimable.

## Before lunch, check one line on your invoice

Open last month's invoice and find whether you are being billed per message or per conversation.

Meta moved to per-message in July 2025 and a surprising number of provider pricing pages and invoice templates still describe conversations. If yours does, you are either reading a stale document or being billed on a model that no longer matches what the platform charges, and both are worth a query to your account manager this morning.

While you are in there, confirm the billing currency. If it is still not rupees, that is the first call you make this morning, because messages are no longer being delivered on non-INR accounts.
