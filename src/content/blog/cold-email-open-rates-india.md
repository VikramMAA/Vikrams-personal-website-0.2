---
title: "What is a good cold email open rate, and why the number is lying to you"
seoTitle: "Cold Email Open Rates In India: What The Number Hides"
description: "Benchmarks put cold email open rates near 28%. Apple loads your pixel before anyone reads anything. Four numbers to report instead."
publishedAt: 2026-12-24
published: true
tags: ["Cold Email", "B2B", "Measurement"]
---

Open your outbound tool and find the share of last month's opens that came from Apple Mail.

That figure is the size of the problem, and in most accounts I have looked at it is close to half.

You asked what a good open rate is, so here is the honest version of the answer first. Vendor benchmark reports put the average cold email open rate somewhere around 28%, with [Martal quoting 27.7%](https://www.martal.ca/cold-emailing-statistics) and most of the others landing in a 25% to 45% band depending on whose data it is. Reply rates sit far lower and far steadier, around 3.4% in Instantly's 2026 benchmark report, across a very large sample.

Use the first number if somebody forces you to. But know what you are holding, because every open-rate benchmark published since 2021 includes opens that no human performed.

## What Apple does to your pixel before anyone reads anything

An open is inferred, never observed. You put a 1x1 image in the email, and if something requests that image, the tool records an open.

Apple broke that chain on purpose. [Apple's own privacy documentation](https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/) says Mail Privacy Protection downloads remote content in the background by default, regardless of whether the recipient engages with the email. The [Mac user guide puts it even more plainly](https://support.apple.com/guide/mail/mlhlae4a4fe6/): remote content is downloaded privately when the message is received, instead of when it is viewed.

So the pixel fires in a data centre. The message may still be sitting unread, or already deleted on the lock screen.

Here is the part that should bother you more than the inaccuracy. The metric does not fail in a random direction. It fails upward.

Machine opens only ever add. The more Apple Mail users on your list, and the more senior the buyer the more likely they are on an iPhone, the better your number looks for reasons that have nothing to do with your subject line. **The most broken metric in the report is also the one that flatters you most, which is exactly why it leads the report.**

## The fair case for keeping it

I am not going to pretend the number is pure noise, because that version of this argument is easy to knock down.

Inside one campaign, on one list, over a short window, open rate still works as a relative signal. The machine inflation is roughly constant across your variants, so if subject line A reports 44% and subject line B reports 31% on the same audience in the same week, B probably is worse.

And a collapse still means something. If opens fall off a cliff from one week to the next, something broke. Usually not your copy. Usually your sending setup, which is a different conversation covered in the [cold email deliverability setup](/blog/cold-email-deliverability-setup/) piece and in [why your emails land in the Promotions tab](/blog/emails-landing-in-promotions-tab/).

What it cannot do is carry a benchmark. It cannot tell you whether 32% is good, because the figure you are comparing against was built from a different mix of mail clients than yours. An Indian SaaS team selling into US mid-market gets a different machine-open floor than one selling to manufacturing buyers in Pune on Outlook and company webmail. Same effort, different inflation, and the benchmark table has no column for it.

Comparing your open rate to an industry average is comparing two numbers that measure image loading in two different populations.

## The four numbers that go in its place

Here is the replacement report. It fits on one screen and takes an afternoon to build.

**1. Reply rate.** Replies divided by contacts reached, not by emails sent. Sequence of four emails to 500 people is 500 contacts, not 2,000. Getting this denominator wrong is the most common way an outbound report quietly doubles itself.

**2. Positive reply rate.** You need a written definition before this means anything, and the definition has to be harsh. Mine: the reply either asks a question about the product, asks about price, or asks for time. Everything else is negative, including "interesting, send me a deck", which is the politest no in Indian B2B and gets logged as a win by every team that does not define this in advance.

**3. Meetings booked, and meetings held.** Track both, as two numbers. The gap between them is a measurement of how qualified your list was, and on bad lists it runs 30% or worse. A team reporting bookings alone is reporting a number that no-shows cannot touch.

**4. Domains burned per meeting booked.** This is the one nobody tracks and it is the real cost of outbound. Count every sending domain you had to retire because its reputation was finished, over a quarter, and divide by meetings booked in that quarter.

That fourth number is invisible in every tool's default dashboard, because the tool sells you the next domain. You are paying for it anyway, in rupees for the domains and inboxes, in GST on top, and in the hours somebody spends warming them. A team burning three domains a quarter to book eleven meetings is running a business model, and not a good one.

Put those four on one line each, with last month beside this month. That is the whole report.

## Why the swap takes an afternoon and still does not happen

The work is small. Pull replies, define positive once and write it down, count meetings held, count retired domains. Done before evening.

What makes it hard is that the new numbers are small. A deck that said 44% now says 3.1%, and both describe the same month of work.

Nobody wants to be the person who brought that slide to a Monday review. SO THE OLD NUMBER STAYS, not because anyone believes it, but because it is the only figure in the report that cannot embarrass the team producing it. I have watched this happen at companies that were otherwise rigorous about every rupee of paid spend [the same founders who interrogate a cost per lead to two decimal places will nod along at an open rate and move on].

A team that reports open rates is not hiding anything from you. It is usually hiding something from itself.

If your outbound report leads with opens, change the first line of it this week and keep the old number in a footnote for a quarter. You will know by the second month which one was telling you anything. I take a small number of contracts, so if you want someone to look at what your outbound is actually producing, get in touch and I will say plainly whether it is something I can help with.

Cheers!
