---
title: "How do I find the pages on my site nobody visits?"
seoTitle: "How to Find Zero Traffic Pages on Your Website"
description: "The report cannot show you what you are looking for. Build the list by subtraction, then run the two checks that stop you deleting something useful."
publishedAt: 2026-12-07
published: true
tags: ["SEO", "Content Marketing", "Measurement"]
---

You cannot find these pages by looking at a report, and that is the first thing to understand.

Search Console's performance report only contains URLs that got at least one impression. A page nobody has ever seen does not appear in it as a row with a zero next to it. It simply is not there.

So the thing you are hunting is defined by its absence from the report you were planning to use. The list has to be built by subtraction: every URL on your site, minus every URL Search Console has heard of.

That takes about twenty minutes. The triage afterwards is the part worth getting right, and the standard advice on it is wrong for most small business sites. Pruning aggressively is the fashionable answer, and a page with no traffic is not automatically waste. Some of them are doing a job that never shows up in analytics at all.

## Build the list by subtraction

Three exports, one comparison.

**Your full URL list.** Open your sitemap, usually at `/sitemap.xml` or `/sitemap_index.xml`, and pull every URL out of it. If the sitemap is unreliable, which it often is on a site that has been through a redesign, use Search Console's Page indexing report instead and export the indexed pages. That gives you what Google actually holds rather than what your CMS claims.

**Search Console performance, by page, last twelve months.** Not three. A page that gets two clicks a year from somebody important still has a pulse, and a three month window will tell you it is dead.

**Analytics, pages and screens, same twelve months.** One caveat on this half: GA4 only sees visits where its tag ran, so a page that gets traffic from somewhere unusual can be under-reported. [What actually lands in your GA4 and what does not](/blog/is-my-website-traffic-real-or-bots/) covers that properly.

Now drop all three into a spreadsheet and match on URL. The rows that appear in the first list and in neither of the others are your dead set.

A URL missing from Search Console entirely is the strongest signal on the list. It means Google has indexed the page and nobody searches for anything it ranks for. Not that it ranks badly. That there is no query it is close to winning.

## Before you delete anything, two checks

This is where most audits go wrong, and both checks are free.

**Does the page have links pointing at it from other sites?** A page with no traffic and three inbound links is not a dead page, it is an asset with a distribution problem. Deleting it throws away the links. If you have no backlink tool, Search Console's Links report will give you enough to spot the obvious cases.

**Does any human being send this page to anyone?** Ask your team, in one message: is there a page on our site you send to customers or prospects? You will get two or three answers you did not expect, and at least one of them will be a page with almost no sessions that gets forwarded in sales conversations every month.

That second check has no analytics equivalent and nobody runs it. A page that one salesperson sends to one prospect a quarter, where the prospect reads it and signs, is among the most valuable pages on the site and looks identical to junk in every report you own.

## The three outcomes

Every dead page gets one of these, and each has a test.

**Delete, with a 301 to the nearest genuinely relevant page.** The test: no traffic, no inbound links, nobody on your team sends it, and no legal or trust reason for it to exist. Redirect rather than letting it 404, and redirect to something actually related rather than dumping everything on the homepage, which Google tends to treat as a soft 404 anyway.

**Improve and link.** The test: the page targets something a real person would search for, and no other page on your site links to it. This is more common than it sounds on sites that grew by addition. A page nobody links to is a page Google has little reason to take seriously, and the fix is upstream of the page itself. [How to build internal links properly](/blog/internal-linking-strategy/) covers the mechanics, including the anchor text part that most people skip.

**Keep it and accept that it earns nothing.** The test: somebody needs it to exist. Terms, privacy, accessibility statements, a page that answers a question your support team gets weekly, the page a salesperson sends. These are not SEO pages and judging them on sessions is a category error. Leave them alone and stop counting them.

Notice that only one of the three outcomes is deletion, and it is the one with the most conditions attached.

## The case worth separating out

While you are in the performance report, one group of pages deserves different treatment, and it is not a dead-page problem at all.

Pages that get impressions, rank in the top ten, and still get almost no clicks.

That is not an absence of demand. The demand is there and arriving, and the listing is what is failing: the title does not match what the searcher asked, or the description is truncated, or your snippet reads worse than the four around it. The fix is the title and the meta description, and it is a twenty minute job with a result you can see in two weeks.

Keep that separate from the bigger and better known version of this play, which is pages sitting on page two that would earn several times the traffic from a small improvement in position. That one is already written up in [getting more customers from pages you already own](/blog/how-to-get-more-customers-online/), including the arithmetic, and it is a better use of a morning than pruning is. I am pointing you at it rather than repeating it because it genuinely is the higher-return exercise.

## Two timing rules

Do not do this in the middle of an algorithm update. If your traffic has just moved sharply you cannot read any of these reports cleanly, and [most traffic drops are not what people assume they are](/blog/google-algorithm-update-recovery/). Wait for a stable baseline.

And do not do it in the eight weeks before your busiest season. Deleting and redirecting pages is safe enough, but it is work with a settling period, and you want that period to happen in a quiet month.

## Before lunch

Export the three lists and build the subtraction. That is the whole morning's work and it is genuinely worth doing once.

Then send the one message to your team asking which pages they send to customers, because it takes thirty seconds and it is the only part of this exercise that no tool can do for you.

My honest opinion on the rest: content pruning became popular because it is satisfying rather than because it is usually the best available hour. Deleting things feels like progress in a way that rewriting a title does not. Most small sites do not have a bloat problem, they have an attention problem, and the pages that deserve your next hour are the ones already getting impressions rather than the ones getting none.

My [notes on SEO](/expertise/seo/) go into how I would sequence that. If you have a few hundred pages and no idea which of them are earning anything, [get in touch](/contact/) by email, phone or LinkedIn. I am taking a small number of contracts at the moment, so I will tell you plainly whether it is something I could help with.
