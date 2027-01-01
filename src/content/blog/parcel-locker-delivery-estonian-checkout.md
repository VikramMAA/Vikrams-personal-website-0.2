---
title: "How should an Estonian shop set up parcel locker delivery at checkout?"
seoTitle: "Parcel Locker Delivery At An Estonian Checkout"
description: "Lockers are the default here, not an upsell. Which networks to offer, why the picker cannot be a text field, and the size mismatch that costs refunds."
publishedAt: 2027-01-01
published: true
tags: ["Ecommerce", "Estonia", "Conversion"]
---

Your checkout offers courier delivery to the door, with a parcel locker option underneath it if the customer scrolls.

In Estonia that ordering is backwards, and it is costing you orders from people who did not think of themselves as abandoning anything. They looked for the thing they always use, did not find it at the top, and left.

The locker network here is the assumed default. Not a cheaper alternative, not an upsell, not a convenience to be offered as a secondary option. It is how parcels arrive, and a checkout built on the courier-first pattern that works elsewhere in Europe is asking Estonian buyers to accept something less convenient than what they expect.

So: offer lockers first, with a real picker rather than a text field, and make sure the sizes you offer match what your products physically fit into. The payments half of this problem, bank links against card-only setups, is a separate argument in [Estonian ecommerce payment methods](/blog/estonian-ecommerce-payment-methods/), which establishes that delivery matters and then stops one level above the configuration. This post is the configuration.

## The size mismatch, which fails silently and costs you twice

Start here, because it is the failure nobody catches until a customer is already angry.

If your checkout offers a locker for an item that will not physically fit in one, the order completes. The payment is taken. Then somebody in the warehouse looks at the parcel, looks at the label, and the whole thing turns into an apology, a refund and a customer who will not return. No error was ever shown, because the shop never checked the product against the compartment.

The networks publish size tiers, and they differ. Omniva's machines run small, medium and large compartments and take parcels up to 30 kg. DPD's Estonian lockers run a different set of tiers, XS, S and M, with their own maximum dimensions, and their lockers here are outdoor units.

I am not going to print the centimetre figures, and here is why. Checking this morning, DPD's own pages disagree with each other about how many lockers they have in Estonia, one saying 300 and another 358. If a carrier's own site is inconsistent on something that simple, a dimension quoted in a blog post from a year ago is worthless to you. Read the current maximum dimensions table on the carrier's own page, today, and put those numbers into your product data rather than trusting any secondary source including this one.

What you do with them is the part that matters. Every product needs its packed dimensions recorded, not its bare dimensions, and your checkout needs to hide locker options for anything that exceeds the largest compartment you can actually use. That is a rule in your shipping configuration, not a note in somebody's head.

## The picker cannot be a text field

This one is quick and it is surprisingly common on shops built by a generalist developer.

If the customer types the name of their locker into a free-text address field, you have an order you cannot fulfil cleanly. Locker names repeat across towns, people abbreviate them, and the carrier's system needs a specific machine identifier rather than a description of one.

Use the integration that presents the actual list, with locations, so the selection that reaches your order is a machine the carrier can route to. Montonio and Maksekeskus both handle this alongside the payment side, which is the practical reason most Estonian shops end up there rather than assembling it themselves.

Two details worth getting right while you are in there. Show the locker's address and opening context, not just its name, because people choose by what is on their route rather than by what it is called. And remember the selection for returning customers, since most people use the same machine every time.

## Returns, which decide whether they buy again

Here is the part that gets left for later and should not be.

A customer who can return something by dropping it into the same machine they collected it from behaves differently from one who has to print a label, find a courier and wait in. The second one hesitates before ordering in the first place, especially on clothing and anything where fit is uncertain.

Set up return through the locker network and say so on the product page, not only in the terms. It is one of the cheapest conversion improvements available to an Estonian shop and it costs you nothing until somebody uses it.

## When the parcel leaves the country

The locker habit is not uniquely Estonian, which is the good news, but the networks and the expectations shift as you cross borders, and a configuration that works at home does not simply extend.

Omniva operates across the Baltics and has been expanding its locker network, including into smaller villages and settlements here. What carries into Latvia and Lithuania and what has to be rebuilt is worked through in [selling to Latvia and Lithuania](/blog/selling-to-latvia-and-lithuania/), so I will leave it there rather than summarising it badly.

For Finland, check the carrier coverage before you promise anything on the product page. The assumption that a Baltic setup reaches across the gulf unchanged is the most common way an Estonian shop's first export orders go wrong.

## Before lunch

Place a test order for your largest product.

Go to checkout, choose a parcel locker, and see whether the shop lets you do it. If it does, you have just found the bug that is generating refunds, and you found it for free rather than through a customer.

Then do it again for your smallest product and check that the cheapest sensible option appears first. Two test orders, fifteen minutes, and you will know more about your own checkout than any analytics report will tell you this quarter.
