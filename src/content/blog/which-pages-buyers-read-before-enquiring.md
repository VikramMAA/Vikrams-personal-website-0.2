---
title: "Which pages do buyers read before they contact you?"
seoTitle: "Which Pages Do Buyers Read Before Enquiring?"
description: "Your page report credits the page the form sits on and nothing else. Here is what GA4 can actually tell you, and the one question that works better."
publishedAt: 2026-12-18
published: true
tags: ["Analytics", "Conversion", "Measurement"]
---

Your pricing page: 2,000 views, zero conversions.

Your contact page: 40 views, every single enquiry you got last month.

One of those pages is doing the convincing. The other is just where the form happens to live. And if you judge your site on that report, you'll spend the next quarter improving the room where people sign and ignoring the room where they decided.

The honest answer up front: GA4 will not hand you a list of pages that assisted an enquiry. That report existed in Universal Analytics and it does not have a direct replacement. What you can get is a backwards path, with real limits. And at the volume most Indian small businesses run at, the better evidence costs nothing and comes from asking the people who wrote to you.

This is a different problem from [the pages nobody visits at all](/blog/find-pages-nobody-visits/), which is a subtraction exercise. These pages are busy. They're just uncredited.

## Why the page report misleads you

Conversions get credited where the conversion event fires. The form sat on the contact page, so the contact page gets the enquiry.

Everything the person read on the way there is invisible to that number. The case study that made them believe you could do it. The about page where they worked out whether you were a real company or three people and a logo. The pricing page where they decided they could afford it before they asked.

None of that shows up as a conversion against those pages, so by the only metric most owners look at, they do nothing.

**The pages that convince are rarely the pages that convert, and they are usually the ones the owner considers decorative.**

## What GA4 actually gives you, and what it doesn't

Path exploration is the tool, and it's in Explore rather than in the standard reports. Google's documentation is clear on the useful part: "Backwards pathing lets you select a desired event or page and explore how your users got to it."

To build it: create a new exploration, choose Path exploration, click **Start over**, then click in the **ENDING POINT** box and select your enquiry event. Set the node type to page path or page title and you'll see what people were looking at immediately before they converted.

Now the limits, because they're the reason this is a starting point rather than an answer.

- **It shows what came immediately before.** Google describes backward path exploration as examining the event stream "to find the screens viewed or events triggered immediately before your selected ending point." That's the previous step, not the full set of pages somebody read across three visits last week.
- **It shows the top five nodes per step by default**, extendable to twenty. Everything past that gets bundled into an "Others" node. If your site has sixty pages and a long tail, the long tail disappears into that bucket.
- **You get a starting point or an ending point, not both.** So you cannot ask "who landed on the blog and later enquired" in one view.
- **It uses the first instance** of the dimension value you pick, which matters for anyone who visits repeatedly before buying.
- **Two metrics only**, event count and total users. No revenue, no value.

So you can learn which page people tend to sit on just before they write to you, which is genuinely useful and usually mildly surprising. You cannot learn which pages did the persuading. Nobody can, from this data.

## The method that beats the report at your volume

If you get twenty or fifty enquiries a month, you have something better than a path report. You have twenty or fifty people you can ask.

Add one optional line to the enquiry form:

> What made you get in touch? (optional)

Or, better at this scale, put it in the first reply, where it reads as interest rather than a survey:

> Before we get into it, quick one out of genuine curiosity: did you come across anything on the site that was useful, or anything that was missing?

Three reasons this outperforms the analytics at small volume. It captures intent rather than sequence, so you learn *why* not just *when*. It catches the off-site stuff your analytics will never see, like a WhatsApp forward or a friend's recommendation. And the people who answer it tell you about the page they almost bounced from, which is information no report produces.

Keep the answers in a sheet with one column for the page or thing they named. Thirty rows is enough to see the pattern. That's a month.

The honest caveat: people misremember, and some will say "Google" because that's the last thing they recall. Answers skew toward whatever is memorable. It's still better evidence than a top-five node graph at this volume, and it costs one sentence.

## The India part: the path ends off-site

Here's the complication specific to this market. A large share of enquiries don't arrive through a form at all. They arrive on WhatsApp, which means the journey leaves your site mid-sentence and your analytics stops at the door.

The prefilled message is the only place you get to carry the page across. If the link on each page prefills a message that identifies that page, the enquiry arrives already labelled with where it came from. If every page uses the same generic link, every WhatsApp lead looks identical forever and no amount of GA4 work will fix it.

I've covered [how to actually track WhatsApp leads from your website](/blog/track-whatsapp-leads-from-website/) properly, including why the prefilled link is a hint rather than a record. Set that up first. Without it, this entire question is unanswerable for most of your enquiries.

## What to do once you know

Do not delete the uncredited pages. That is the trap this whole exercise exists to prevent.

In practice the two pages doing the quiet work are almost always the same two. The about page, because buyers here are checking whether you are a real operation with a real address before they commit, and the pricing page, because somebody who has seen a range of Rs 40,000 to Rs 1.5 lakh and written to you anyway has pre-qualified themselves. Neither will ever be credited with a single enquiry.

So when you find them, the move is the opposite of cutting. Make them easier to reach from wherever people land, put the proof on the about page rather than the company history, and if pricing is the page doing the convincing, [consider whether it should say more](/blog/should-i-put-pricing-on-my-website/).

Before lunch: open your enquiry form and add the optional question, then send the curiosity line in your next three replies. In a month you'll know more about which pages do the work than the path report will ever tell you, and you'll have it in the customers' own words.

The pages getting credit are the ones with the form on them. That has never been the same list as the pages earning the business.

If you'd like to talk through how your own measurement or [SEO problem](/expertise/seo/) could be solved, [get in touch](/contact/) by email, WhatsApp, phone or LinkedIn. I'm taking on a small number of contracts right now, so I'll tell you plainly whether it's something I could help with.
