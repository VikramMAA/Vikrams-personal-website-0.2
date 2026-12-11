---
title: "What are people typing into your website's search box?"
seoTitle: "How to See What Customers Search on Your Website"
description: "There is a list of things customers asked you for and did not get. It is free, it is first-party, and most sites are not recording it at all. How to check."
publishedAt: 2026-12-11
published: true
tags: ["Analytics", "SEO", "Conversion"]
---

Somewhere on your website there is a list of things customers asked you for and did not get.

Not a complaint log. Your internal search queries, specifically the ones that returned nothing. Every line on that list is a person who was on your site, wanted something, typed the name of it, and left with a blank page.

Nobody reads it. On most of the catalogue and listing sites I open, nobody is even recording it.

That is the first thing to fix this morning, and it starts with something smaller than you expect. Go to your own site on your phone, search for a product, and look at the address bar.

If the thing you typed is not visible in the URL, you have no data and you have never had any, regardless of what your analytics setup looks like.

## Whether you are recording anything at all

Here is the mechanism, from Google's own documentation rather than from the folklore, because the folklore on this is confidently wrong.

Site search in GA4 is part of enhanced measurement, where it fires an event called `view_search_results`. Google describes the trigger as happening "each time a user is presented with a search results page, as indicated by the presence of a URL query parameter". That phrase is the whole ballgame.

By default Google watches for exactly five query parameters: `q`, `s`, `search`, `query` and `keyword`. If your search results page puts the term in the URL as one of those, you are probably collecting it.

If your search is built so the page never changes its URL, which is extremely common on a catalogue site where search happens live as you type, then on the documented trigger there is nothing for Google to detect. I should be precise: Google does not spell out the JavaScript case, it only describes the trigger as the presence of a URL parameter. So read that as a straightforward reading of the rule rather than a quotation.

Two things follow. If your parameter is something else, say `kw` or `term`, Google says you "can optionally configure this event to look for other URL query parameters", which is a two minute change under the advanced settings for the stream. And if your search never touches the URL, this is a conversation with whoever built the site, not a setting.

Also worth checking that enhanced measurement is actually switched on for your web stream. Google's page describes turning it on as a step you take, and says that once you do, the tag "starts sending events right away". I would not assume.

One genuine oddity in the documentation that nobody mentions: Google notes the event "only sends the unique_search_term parameter when it has a value of 1", meaning when the string is unique to that session. So repeat searching inside one visit is not counted the way you would guess. Keep that in mind before drawing conclusions about search volume from small numbers.

## Whether you can see the actual words

Collecting the event and reading the words are two different things.

Google says the `search_term` parameter "populates the Search term dimension". What its documentation does not clearly state anywhere I could find is whether that dimension is available in a standard property with no further setup. So check your own property rather than trusting any blog on this, including this one.

If the words are not showing up, the route is an event-scoped custom dimension on `search_term`, set up under Admin, then Data display, then Custom definitions. Two things to know before you do it. Google says you can report on it "after 24-48 hours from when the custom data was sent and the custom dimension was created", and nothing in the documentation suggests it reaches back over data collected before you created it. So the sooner you set this up the sooner you have a year of it. There is also a cap of 50 event-scoped custom dimensions on a standard property, which is plenty unless somebody has been creating them casually.

## What this list tells you that no tool can

Keyword tools estimate what strangers might type. [Doing keyword research without paid tools](/blog/keyword-research-for-indian-businesses/) covers how to work that external demand out, and it is genuinely useful. This is a different and better thing. These are people already on your site who already want something specific, and nobody was guessing.

Three findings come out of it reliably.

**Their words are not your words.** Your category says "ethnic wear" and six hundred people typed "kurta set". Your product is a "smart LED panel" and the searches say "false ceiling light". Whoever named your categories was in a meeting. Whoever typed into your search box was trying to buy something.

**Products they think you stock and you do not.** This is a demand list, delivered free, with intent attached. Some of it you will stock. Some of it tells you the customer has misunderstood what you sell, which is a positioning problem showing up as a search query.

**The zero-results list, which is revenue.** Each line is a near-miss. Some are spelling, some are a term you have never used in your copy, some are genuinely absent stock.

And the India specific one, which I would look at before any of the above. Your search log will be a mix of English, transliterated Hindi or Tamil or Bengali, and the two blended inside single queries. That mixing is not noise to be cleaned up. It is the finding. It tells you which words your customers actually reach for under pressure on a phone, and it will not match the tidy English in your navigation or in your product titles. The question of whether that means publishing in another language is a separate decision, and a bigger one.

## The three fixes, in order of value

**One. Fix the no-results searches.** Highest return, lowest glamour. Sort by frequency. For each, either add the product, add the synonym to your search index, or point the term at the nearest real page. A search box that returns nothing for a word six hundred people typed is not a search problem, it is a shop with a locked door.

**Two. Rename categories to match what people type.** Not for SEO, although it helps there too, and [why your own site does not rank for your own products](/blog/ecommerce-seo-india/) covers that half. Rename them because a visitor scanning a menu on a phone is matching words against the ones in their head.

**Three. Promote the top five searched terms into actual navigation.** If hundreds of people search for the same thing every month, that is not a search term, that is a missing link. Put it in the menu or on the home page and watch how many people stop needing the search box.

Then look at what happens after the search. A high-volume query landing on a page that nobody buys from is a conversion problem rather than a discovery one, and [why a landing page is not converting](/blog/landing-page-optimisation/) is the right place to take that.

## Before lunch

Search your own site. Look at the address bar. That single check tells you whether the next hour is useful or whether you need to talk to a developer first.

If the term is in the URL, open GA4, find your search terms, sort by frequency, and read the zero-results rows out loud. They are uncomfortable and they are the most honest market research you will get this quarter, because it is first-party, it is free, and nobody was estimating anything.

My [notes on SEO](/expertise/seo/) go into how I would use the list across the rest of the site. If you have a catalogue site and no idea whether any of this is being recorded, [get in touch](/contact/) by email, WhatsApp, phone or LinkedIn. I am taking a small number of contracts at the moment, so I will tell you plainly whether it is something I could help with.
