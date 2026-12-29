---
title: "How do I set up GA4 for a small business from scratch?"
seoTitle: "GA4 Setup For A Small Business In India"
description: "Write the event plan before you place a single tag. The five events an Indian small business should define first, and the step that makes them countable."
publishedAt: 2026-12-29
published: true
tags: ["Analytics", "Measurement", "Small Business"]
---

Do not open Google Analytics yet.

The install is the easy part and it is also the part everybody does first, which is why so many businesses have six months of data and still cannot answer the only question that matters. How many people tried to contact us, and from where.

So the order is inverted from every setup guide you will read. Decide what you are counting, then install, then mark the ones that count.

For most Indian small businesses the list is five events: the call button click, the WhatsApp click, the form submit, the directions click if you have premises, and one deep-intent page view such as your pricing or fees page. Write those on paper first. Everything below is how to make them real.

## Why the plan comes before the tag

Install the base tag on its own and GA4 will dutifully record sessions, users, page views and bounce-ish engagement metrics for as long as you leave it running.

None of that tells you whether the website is working.

Six months later you go looking for the number that would justify the spend, and it was never collected, because nothing you cared about was ever defined as an event. You cannot backfill it either. Analytics only knows what it was told to watch, from the day it was told.

Fifteen minutes with a pen prevents that entirely, which is a strange sentence to write about analytics but it is the single highest-return step in the whole process.

## The five, and why each one earns its place

**The call button click.** A large share of enquiries in India never become a form submission. Somebody taps the number on a phone and the website's contribution ends there, invisibly. If you count nothing else, count this one.

**The WhatsApp click.** For most businesses here WhatsApp is the sales channel, not a convenience link in the footer. It is also the biggest hole in a default setup, because the click leaves your site and the conversation continues somewhere Analytics cannot see. Counting the click is the minimum. Connecting it properly is a bigger job, covered in [tracking WhatsApp leads from your website](/blog/track-whatsapp-leads-from-website/).

**The form submit.** Fire it on the actual submission, not on the page load of a thank-you page you may later remove, and not on the button click, because a button click includes everybody whose form failed validation.

**The directions click.** For anyone with a showroom, clinic or restaurant, this is the intent event that most closely precedes a person physically arriving.

**One deep-intent page view.** Your pricing page, fees page, or whichever page only a serious buyer reaches. This is the event that tells you whether traffic is interested or merely present.

Five is deliberate. GA4 lets a standard property mark up to 30 events as key events, so the cap is not your constraint, but attention is. A business tracking twenty things watches none of them.

## Install, in this order

Now you can open the tool. Create the property, create a web data stream for your domain, and place the tag on every page of the site, which for most small sites means through the theme header or a plugin rather than page by page.

Then verify before you go any further. Open the site on your phone, do the thing, and watch it appear in the Realtime report. If it does not show up there, nothing else in this post will work, and the list of reasons it might not is the subject of its own post: [GA4 conversions not tracking](/blog/ga4-conversions-not-tracking/) is the sequel to this one and worth bookmarking now rather than later.

Google's own documentation is genuinely good on the mechanical steps, so follow it for the clicks and spend your thinking on the plan instead.

## The step almost everybody skips

An event that is recorded is not the same as an event that is reported on. This is where most setups quietly fail.

In Admin, under Data display, open Events, and switch on the **Mark as key event** toggle for each of your five. For something you have not collected yet, go to Key events under the same Data display section and use New key event, matching the event name exactly, with no special characters in the name.

Two things to know so you do not panic. Marked events can take up to 24 hours to appear in standard reports, though Realtime updates sooner. And a key event is not automatically a Google Ads conversion: they are separate objects, and only Google Ads conversions are eligible for bidding there. Creating a Google Ads conversion from an unmarked event does mark it as a key event automatically, which confuses people in both directions. Why the two systems then report different numbers is its own argument, set out in [GA4 versus Google Ads conversions](/blog/ga4-vs-google-ads-conversions/).

If you do nothing else today, do this toggle. An unmarked event is invisible to every report you would have used to justify the work.

## Put a rupee value on them

If you sell online, send a value with the event, in rupees, from the actual order.

If you sell offline, attach a sensible figure anyway. Take the revenue from your last fifty enquiries, divide by fifty, and use that as the value of a call or WhatsApp click. It will be wrong in the way all averages are wrong, and it will still be far more useful than a count.

The reason is practical rather than analytical. A report that says 180 WhatsApp clicks invites a shrug. A report that says Rs 2.4 lakh of estimated enquiry value, from which Rs 90,000 came from one city and Rs 4,000 from the campaign you have been funding all quarter, is a conversation somebody has to answer. Counts get ignored in budget meetings. Values get argued with, and being argued with is the point.

## Before lunch

Get the paper. Write the five events, in your own words, with the name of the page or button each one sits on.

That is the whole morning's work and it is the part nobody can do for you. The tagging is an afternoon and the reports build themselves afterwards. Then come back in a week and check all five are still firing, because the most common way this breaks is a website change made by somebody who never knew the tags were there.
