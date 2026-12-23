---
title: "The SEO audit checklist for a site you did not build"
seoTitle: "SEO Audit Checklist For An Inherited Website"
description: "One step in this process becomes impossible if you skip it, and it is the first one. Auditing an inherited site is a different job from auditing your own."
publishedAt: 2026-12-23
published: true
tags: ["SEO", "Technical SEO", "Process"]
---

You have been handed a website. You bought the business, or the agency went quiet, or the person who built it left in September and nobody has opened Search Console since.

Your instinct is to go and find what's wrong with it. That's the wrong first move and it's the expensive one, because right now you cannot tell the difference between a page that looks neglected and a page that is quietly earning a third of the traffic.

Auditing a site you built is triage. You already know what everything is for. Auditing a site somebody handed you is a different job with a different first step, and the first step is to capture what is true today, before you change anything, because one part of it becomes permanently impossible if you leave it.

If what you want is the general audit, the two-hour version is already written: [run your own SEO audit before paying four figures for one](/blog/how-to-do-an-seo-audit-yourself/) covers indexing, Core Web Vitals, titles and the rest. Do that second. This is what comes first.

## The export that becomes impossible

Search Console keeps roughly 16 months of performance data. Once a day's data passes that age it is deleted from Google's databases and you cannot get it back, by any method, ever.

Think about what that means for an inherited site. If nobody has exported anything, you are already losing the record of how this site performed before you arrived, a day at a time, silently. In six months you will want to know whether a page was always like this or whether something broke, and the answer will have expired.

So today, before anything else:

**Export the Performance report.** Queries and pages, 16 months, both as separate exports. Note the limit while you're there: the web interface caps an export at 1,000 rows. For a site of any size that is a sample, not a record, and it is easy to mistake one for the other.

**If 1,000 rows isn't enough, use one of the two routes that aren't capped that way.** Google's own documentation puts the Search Console API at 50,000 rows a day per type, which is plenty for most sites. The bulk export to BigQuery has no row cap at all and retains its tables indefinitely by default, subject to whatever expiration you configure. The catch is that only a property owner can set it up, which brings us to the thing that actually strands people.

**Confirm who controls what.** The domain registrar, the host, the analytics property, and the Search Console property itself. Not an SEO check, and the single most common reason an inherited site project stalls for three weeks. Find out now, while the previous owner is still answering emails.

Nothing else on this list expires. That one does.

## The rest of the baseline, which takes an afternoon

**Crawl the site and keep the file.** Any crawler. The point is not the findings, it is having a dated snapshot of what the site looked like on the day you took it over, so that a question in March has an answer.

**Write down the redirects that already exist.** Not the ones you plan to add. The ones in place, wherever they live, whether that's the host, the CMS or a plugin nobody remembers installing.

**Find out whether there was a migration or a redesign in the last year.** Ask the question out loud, because it changes everything about how you read the traffic. If the answer is yes, check it against the [redesign checklist](/blog/website-redesign-seo-checklist/) rather than assuming it was done properly, since the most common inherited problem is a migration that was half-finished and then declared complete.

**Note what the analytics says the top pages were,** so you have the business's own view of its site next to Google's. They disagree more often than people expect, and the disagreement is informative.

There's a close precedent for all of this on the ad side. [Auditing an inherited Google Ads account](/blog/inherited-google-ads-account-audit/) follows the same logic for the same reason: establish what you were given before you start improving it.

## Then audit in order of what can hurt you

Not in order of what's easy to find. Four passes, in this sequence.

**One: what is earning the traffic now.** From the export you just took, the pages carrying the most clicks. Write them down and treat them as load-bearing. Nobody touches these until you understand why they work, and "the content looks thin" is not a reason. Thin pages that rank have usually earned something you can't see from the page.

**Two: what is indexed that should not be.** Staging copies, tag archives, internal search results, a parallel version of the site on a subdomain somebody forgot. This is where inherited sites hide their worst problems, and it's cheap to fix once seen.

**Three: what is blocked that should not be.** The reverse, and more dangerous. A stray rule in robots.txt or a noindex left over from a staging environment that was never removed on launch. I have seen a site spend fourteen months wondering why it had no traffic.

**Four: now the on-page work.** Titles, headings, internal links. Follow the general audit post for this rather than reading it twice here, and do it after the three passes above, not before.

## Two findings that mean stop and ask

Both of these mean put the keyboard down and go and have a conversation before you change anything.

**A migration in the last year with redirects you cannot account for.** If pages moved and you cannot reconstruct the mapping, any change you make now is being layered on top of a problem you haven't identified, and you will not be able to tell your effect from theirs.

**A manual action or security notice sitting unread in Search Console.** People inherit these. Nobody mentions them, usually because nobody logged in. Everything else on the checklist is irrelevant until that's resolved, and it changes who needs to be involved.

## Before lunch

Open Search Console and export the Performance report. Queries and pages, the full 16 months, saved somewhere with today's date in the filename.

That's it. That's the whole morning's requirement. Everything else on this page can be done next week at no cost, and this one thing cannot be done next year at any price, because the data will not exist.

The site you were handed is already telling you what it is good at. You just have to write it down before Google stops saying it.

If you'd like to talk through how your own [SEO problem](/expertise/seo/) could be solved, [get in touch](/contact/) by email, WhatsApp, phone or LinkedIn. I'm taking on a small number of contracts right now, so I'll tell you plainly whether it's something I could help with.
