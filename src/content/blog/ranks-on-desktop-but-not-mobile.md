---
title: "Why does my page rank on desktop but not on mobile?"
seoTitle: "Page Ranks on Desktop But Not Mobile: What to Check"
description: "Before you change anything, check whether your site serves different HTML to phones. On a responsive site this is usually not an indexing problem at all."
publishedAt: 2026-12-03
published: true
tags: ["Technical SEO", "SEO", "Measurement"]
---

First question, and it decides everything that follows.

Does your site have a mobile version?

Most owners say yes. For a lot of them the technically correct answer is no, and that is not a criticism. A responsive site does not have a mobile version. It has one version, one set of HTML, one URL, and some CSS that reflows it when the screen gets narrow. Your phone and your laptop are being served the same page.

That matters because the famous explanation for this problem cannot apply to you if it is true.

Here is the mechanism, from Google's own documentation on mobile-first indexing: "Only the content shown on the mobile site is used for indexing." So content that exists on your desktop layout and is absent from your mobile one is content Google does not have. Real cause, well documented, fixes a lot of sites.

But Google scopes that guide explicitly. It says the contents of the guide "only apply to dynamic serving and separate URL configurations," because with responsive design "the content and the metadata are the same on the mobile and desktop version of the pages." If you are responsive, there is no second version to be missing anything.

Which means for most readers of this post, the honest answer is that you are not looking at an indexing problem. You are looking at two different result pages and calling them two rankings.

## Work out which of the three you are

Two minutes, and you cannot skip it.

**Separate URLs.** You have an `m.` subdomain, or something like `/mobile/`. Load your page on a phone and look at the address bar. If the domain changed, that is this.

**Dynamic serving.** Same URL, but the server sends different HTML depending on the device. Harder to spot from the outside. The tell is that your view-source output differs between devices even though the URL did not change.

**Responsive.** Same URL, same HTML, layout handled by CSS. This is most small business sites built in the last decade, and it is the default on Squarespace, Wix, Shopify and almost every modern WordPress theme.

To test it properly, open your page on your laptop, view source, and save it. Then open the same URL on your phone, request the desktop site, and compare. Or just ask whoever built the site. They will know in one word.

If you are responsive, skip the next section. It is not your problem and working through it anyway is how people spend a week on nothing.

## If the HTML is identical, your phone is a bad instrument

Here is the part that trips up careful people, because the instinct is to go and check.

Searching on your own phone tells you very little. Mobile results are weighted more heavily by location than desktop results are, so your phone, sitting on a different network with a tighter location signal, is often being shown a genuinely different and genuinely correct set of results. Add personalization and your own search history, and you have two samples of one.

So a page that "ranks on desktop and not mobile" frequently means it ranks in Charlotte and not in the suburb your phone thinks it is in.

**The instrument is Search Console, not your handset.** Open the Performance report, set a date range of three months, and break it down by device. You get average position for Mobile and Desktop side by side, on real impressions from real people in real places.

Then look at the shape of the gap. A page sitting at 4 on desktop and 6 on mobile is normal and not worth a project. A page at 4 on desktop with no mobile impressions at all is a different animal, and that one is worth chasing.

While you are in there, check whether mobile impressions are flat or falling over the three months. A sudden drop has a cause and a date. A permanent two-position gap usually just reflects a more competitive result page with more above it.

## If the HTML does differ, this is the parity list

For the dynamic-serving and separate-URL sites, Google's guide is unusually specific, and these are the ones that actually bite.

**Content equivalence.** Google says if the mobile site has less content, update it so the primary content is equivalent. It also warns plainly that if you intend the mobile page to have less content, "you can expect some traffic loss."

**The accordion rule, which is not what you have heard.** The documentation permits moving content into accordions or tabs on mobile, as long as the content is equivalent. What it prohibits is different: "Don't lazy-load primary content upon user interaction. Google won't load content that requires user interactions (for example, swiping, clicking, or typing) to load." So a collapsed accordion whose text is sitting in the HTML is fine. An accordion that fetches its text when tapped is invisible. The popular advice that hidden content is downranked is not in the documentation. The loading behavior is the thing to check.

**Robots meta tags.** Use the same ones on both. A `noindex` that exists only on the mobile template is the single most expensive version of this problem, and it is more common than you would think, usually left behind from a staging setup.

**Blocked resources.** Mobile resources often live at different URLs, and a `disallow` rule that was written for the desktop paths can quietly block them. Google also notes you cannot target Googlebot Smartphone or Googlebot Desktop separately in robots.txt, so there is no device-specific escape hatch.

**Images and structured data.** Same alt text on both. Same structured data on both, with the URLs inside it pointing at the mobile URLs. Do not use image or video URLs that change on every page load, which Google warns causes temporary image traffic loss.

## The check that settles it

Open Search Console's URL Inspection tool, run it on the page, and look at the rendered HTML rather than the source. Google's own phrasing is that this shows "how Google sees your page."

Now take the sentence you believe should be ranking you, and search for it in that rendered output.

If it is there, your content is not the problem and you are back to the result-page explanation above. If it is missing, you have found the fault in one step, and you did not need a crawler license or a consultant to do it.

One thing to rule out rather than pursue: speed. It is a real ranking input and it is almost never the reason a page ranks on one device and not the other, so do not start there. [I have written separately about sites that get slow again](/blog/page-speed-optimisation-indian-websites/) if that turns out to be your actual question.

## Before lunch

Three steps, in order.

Find out whether your site is responsive. Ask the person who built it.

If it is, open Search Console, break Performance down by device, and write down the two average positions. That number, not your phone, is your evidence.

If it is not, run URL Inspection and search the rendered HTML for the content you expect to be there.

The commonest real cause, once you get to a site that genuinely serves two versions, is not exotic. It is a paragraph or a block of specifications that a designer removed to make the mobile layout tidier, and the fix is putting it back. That is less interesting than an algorithm theory and it is usually the answer.

If you want the wider version of this exercise, [running your own SEO audit](/blog/how-to-do-an-seo-audit-yourself/) covers the checks worth doing around it, and my [notes on SEO](/expertise/seo/) go into how I would prioritize what you find. If you would like a second opinion on what your own device split is telling you, [get in touch](/contact/) by email, phone or LinkedIn. I am taking a small number of contracts at the moment, so I will tell you plainly whether it is something I could help with.
