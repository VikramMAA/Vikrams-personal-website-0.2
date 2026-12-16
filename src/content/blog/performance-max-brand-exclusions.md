---
title: "How do I stop Performance Max from eating my brand searches?"
seoTitle: "Performance Max Brand Exclusions: How To Set Them Up"
description: "Brand exclusions are built at account level and applied per campaign, and skipping the second step is why most of them never work. Here's the full setup."
publishedAt: 2026-12-16
published: true
tags: ["Google Ads", "Performance Max", "Measurement"]
---

Performance Max is not stealing your brand traffic.

It was told to go and find conversions at a target cost, and the cheapest conversions available anywhere on the internet are the people already typing your company name into Google. So that is where it went. It did exactly what you asked, and it sent you an invoice for customers who were coming anyway.

The fix is a brand exclusion, and it's two steps rather than one. You build a brand list at the account level, then you apply it to each campaign separately. Creating the list does nothing on its own, and that second step is the one almost everybody misses.

I've written separately about [what Performance Max is actually doing with your budget](/blog/performance-max-explained/), so this is the narrow version: how to shut the brand leak and how to prove you shut it.

## The two steps, in the order the interface wants them

First the list, which lives at account level. Google's own wording is that you "create brand lists at the account level and apply them to individual campaigns".

Click the **Tools** icon, open the **Shared library** drop down, click **Brand lists**, then **Create a brand list**. Name it, add your brands, save.

Now the part people skip. The list you just made is applying to nothing.

For an existing campaign: click the **Campaigns** icon, open the **Campaigns** drop down, click **Campaigns**, then the **Settings** tab under the page heading. Pick the campaign. Scroll to **Additional settings**, click **Brand exclusions**, select your list in the text box, save.

If you're doing several campaigns at once, stay on that **Settings** tab, tick the campaigns, click **Edit**, then **Change brands**, then **Brand exclusions**. Tick "Add brand exclusions", pick your lists, apply.

One checkbox to decide on the way past: **"Allow Shopping ads on searches that mention excluded brands"**. If you sell your own products, leaving Shopping on for brand terms is usually right, because a shopping result on your own brand name is a product page, not a wasted click. Turn it off if the ads are going to a lead form.

**Go and check a campaign's Additional settings right now rather than trusting that a list you made in March is doing anything.** This is the single most common version of the failure.

## What it actually blocks, and where Google contradicts itself

Here the documentation is a mess, and you should know before you plan around it.

The help page on applying brand exclusions says that for Performance Max they "apply to only Search, Shopping, and YouTube search inventory". The help page on brand settings says they "apply to Search and Shopping inventory", leaving YouTube search out entirely. Those are both current Google pages and they disagree, and neither carries a last-updated date.

Plan for the narrower one. Assume Search and Shopping are covered and treat anything else as a bonus.

What this means in practice: brand exclusions are not a general-purpose "stop showing my brand" switch. Performance Max also serves on Display, Discover, Gmail, Maps and YouTube proper, and an exclusion built for search queries has nothing to say about a Display placement. The channel performance report will show you where your ads actually ran, broken out by Search, YouTube, Display, Discover, Gmail, Maps and search partners, and it's worth opening before you decide brand exclusions are the tool you need.

Also worth knowing: Google positions brand exclusions as the better instrument than negative keywords for this specific job, and its own help text calls negative keywords a highly restrictive control that can harm performance. For brand terms I agree with that. For everything else, read it as a vendor telling you not to use the brakes.

## The leak that reopens quietly

Brand lists do handle spelling and language better than a keyword list would. Google's example is that the brand "Youtube" will match the same name written in Korean, Thai, Persian and Hebrew script, so you aren't maintaining a transliteration list by hand.

What they do not do is guess your other names. Google is explicit about this: where variants share a common word, the simplest variant usually captures the rest, but "when multiple variants of a brand don't have common words, such as 'Google', 'YouTube', and 'Alphabet', you'll need to create a list that includes all of the variants". Parent and child brand names each have to be in there too.

That's the leak. Not the misspellings, the other names. Write these out before you save the list:

- The legal entity name, if it differs from the trading name.
- The old name, if you rebranded. People search the old one for years.
- The product name, when customers use it instead of the company name.
- The founder's name, if the founder is the reason anyone has heard of you.
- The domain said as a word, because plenty of people type it that way.

That list takes four minutes and it's the difference between a brand exclusion and a brand exclusion with a hole in it.

If somebody else is bidding on your name, that's a separate problem with separate remedies, and I've covered [what you can actually do about a competitor on your brand](/blog/competitor-bidding-on-my-brand-name/).

## Now prove it worked

Without a before and after, this is faith. The measurement is genuinely easy now, because the Performance Max search terms report carries impressions, clicks and cost rather than just terms.

Before you change anything, pull the search terms report for a clean 28 days. Clean meaning no promotion, no budget change, no seasonal spike. Filter to the terms containing your brand and write down two numbers: what they cost, and how many conversions they produced.

Apply the exclusion. Wait the same 28 days. Pull it again.

What success looks like is specific, and it's not "spend went down":

- Brand conversions roughly flat, in total, across the account.
- The brand volume reappearing in your brand Search campaign, at a much lower cost per click than Performance Max was paying.
- The Performance Max budget now showing up against non-brand terms.

Say brand terms were $1,400 of last month's Performance Max spend, and the same conversions now come through Search for $300. That $1,100 is the whole exercise, and it's $1,100 that goes looking for customers who hadn't heard of you yet.

The result to watch for is total conversions dropping, not just shifting. That means some of what looked like brand traffic was genuinely finding you for the first time, and the honest response is to put the exclusion back. Two caveats on the data: the report only goes back to March 2023, and store visits and store sales conversions don't appear in it at all, so a business with real footfall is measuring with one eye shut.

## When to leave it alone

Google's own guidance is that brand settings limit a campaign's reach and performance may decrease, and that you should only use them on campaigns that really need them. Applying a list costs nothing extra. Narrowing the funnel does.

The case for leaving it alone is simpler than people expect: if you have no brand Search campaign running, excluding brand terms from Performance Max doesn't redirect that traffic anywhere. It just stops you appearing. Build the catcher first, then dig the channel.

And if you inherited this account from someone else, check whether an exclusion is already applied and quietly doing damage before you add another, which is part of the wider [handover audit](/blog/inherited-google-ads-account-audit/) worth running on day one.

Before lunch: open one Performance Max campaign, click Additional settings, and find out whether a brand exclusion is applied at all. Most of the accounts I open have a brand list sitting in the shared library that was never attached to anything. That's a five-minute fix and it's usually the highest-return five minutes in the account.

If you'd like to talk through how your own [performance marketing](/expertise/performance-marketing/) problem could be solved, [get in touch](/contact/) by email, WhatsApp, phone or LinkedIn. I'm taking on a small number of contracts right now, so I'll tell you plainly whether it's something I could help with.
