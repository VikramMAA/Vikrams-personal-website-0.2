# Keyword strategy — Vikram M A A, vikramhere.com

_Research run 12 August 2026. Market: tier 1 India, home market Bengaluru._

---

## What we found

There are two completely different opportunities on this site and they need to
be run as two separate programmes.

**The first is small, valuable and nearly finished.** The home market terms
[`digital marketing consultant bengaluru`, `seo consultant bengaluru`,
`freelance digital marketer bangalore`] have a SERP made almost entirely of
other solo consultants' personal sites plus "top 10 freelancers in Bangalore"
listicles. No national brand owns it, no directory owns it. A well built
personal site with real case studies and proper schema can rank here, and this
is where the money actually is because these searchers are looking to hire
someone this week. There are maybe fifteen pages of work here in total.

**The second is large, slower and is what the daily publishing engine feeds.**
253 non-parked informational and BOFU clusters where Indian buyers ask the
question before they shortlist anyone: what does this cost, how long does it
take, is my agency ripping me off, why did my traffic drop, how do I show up
in ChatGPT. These SERPs are wall-to-wall agency blog posts that hedge on every
number and say nothing specific. That is the gap. A post that states a real
range and explains the reasoning wins the citation, both in Google and in the
assistants.

The single biggest opportunity on this site is **AI search visibility**, and it
is a timing thing. The `ai search optimisation`, `how to rank in chatgpt` and
`ai overviews traffic drop` SERPs are wide open, every result is an agency post
published this year with near-identical advice, and there is no established
authority yet. The site already has one strong post on this. It should have
fifteen. This is also the topic where being cited by an assistant is itself the
proof of the service being sold, which is a rare piece of luck.

The second biggest is **pricing and agency-evaluation content**. Every page
ranking for `digital marketing consultant cost india` refuses to name a number.
Naming numbers is uncomfortable and it is exactly why it will get quoted.

---

## Confidence and what is missing

**Data sources:** live SERP checks on 20 head terms and cluster primaries
(August 2026), competitor structure from five Bengaluru solo-consultant sites
ranking on the home-market terms, site inventory read directly from the Astro
repo, and pricing and category language pulled from ranking Indian agency pages.

**Confidence:** medium-high on intent and winnability, which are SERP-backed.
Low on demand size, which is not measured at all.

Limitations you should know about:

- **No Google Search Console access.** This is the big one. Nothing here is
  ground truth about what the site already ranks for, which is why the quick-win
  band has exactly one entry in it. Positions 8 to 25 are the fastest wins on
  any site and right now they are invisible. Connect GSC, export the query
  report to `seo/work/gsc.json`, and rescore. Expect the priority order to
  change materially.
- **No paid keyword tool.** Demand tiers are inferred from phrasing and SERP
  shape. There is deliberately not a single search volume number in this plan,
  because a made-up one is worse than none.
- **SERP checks ran against a US-located index.** Indian SERPs will differ,
  especially on map pack composition and which local agencies rank. Treat
  city-level winnability as directional rather than measured.
- **The 83 parked clusters are a judgment call**, not a difficulty measurement.
  They are parked because one consultant cannot credibly write 400 words of
  genuinely city-specific content about meta ads in Ahmedabad.

---

## The numbers

| | |
|---|---|
| Keywords harvested | 3,218 |
| Clusters | 359 |
| Quick win | 1 |
| Core | 63 |
| Growth | 212 |
| Parked | 83 |
| SERPs manually checked | 20 |

---

## The local decision, which is the one that matters most

Vikram is one person in Bengaluru with no office in Mumbai, Chennai or Pune.
The service × city matrix generates 2,928 keyword combinations. Building pages
for them would produce a doorway-page site that ranks for none of them and
risks the whole domain.

The rule applied here: **a service × city cell earns a URL only when there is
something genuinely city-specific to say.** A client there, a case study, a
market condition that differs.

That gives:

- **Bengaluru — dedicated pages for every service.** Real proximity signal, a
  Google Business Profile that can legitimately rank in the map pack, and real
  local work to point at. This is the only city where the map pack is in play.
- **One hub page per secondary tier 1 city** — Mumbai, Delhi NCR, Hyderabad,
  Chennai, Pune, Kolkata, Ahmedabad. Organic only. These will rank on the
  strength of the content and the domain, not on proximity, and they should be
  written honestly as "I work with companies in this city remotely" rather than
  pretending to a local address.
- **92 service × city cells held back** as service-area mentions. Their
  keywords belong in the parent service page copy and in `areaServed` schema,
  not on their own URLs.

**Do not create Google Business Profile listings for cities without a real
address.** It is the single most common way local SEO for consultants gets
torched, and a suspension takes weeks to reverse.

### One correction to make in the page plan

The scaffolded plan lists `bengaluru` and `bangalore` clusters separately, so
you will see `google ads expert bengaluru` and `google ads expert bangalore` as
two pages. **They are one page.** The same searcher is satisfied by the same
content, and both spellings should appear naturally in the copy of a single
URL. Consolidate before building. Same for `digital marketing consultant
bengaluru` / `bangalore`, and every other pair.

---

## First 30 days

1. **`/digital-marketing-consultant-bengaluru/`** — the one quick win, score 73.
   Home market, transactional intent, SERP full of beatable personal sites.
   This page should carry the case studies, the areas covered, and
   `ProfessionalService` schema.
2. **Consolidate the Bengaluru service × city pages** into six URLs, one per
   service, each covering both spellings.
3. **Connect Search Console and rescore.** Everything above is inference until
   this happens.
4. **Start the daily publishing engine** on the editorial clusters. See
   `content-ops/`.

## The core set

The 63 core clusters split into two groups.

**Money pages (build once, maintain):** the six Bengaluru service pages, the
seven secondary-city hub pages, and the pricing page. Roughly fifteen URLs.

**Editorial (published continuously):** everything else. The highest-scoring
non-geo clusters are `google business profile optimisation`, `digital marketing
agency not delivering results`, `social media marketing for small business
india`, and `whatsapp business api cost india`. These are all questions asked by
someone who is weeks away from hiring somebody.

## What we are deliberately not chasing

- **`b2b lead generation india`** and its variants. The SERP is the Semrush
  agency directory and "top 10 agencies" listicles. A consultant's site does not
  displace a directory on a term like this. Go at the long tail underneath it
  instead, where the actual buying questions live.
- **The 83 parked city × service cells.** Covered above.
- **`google business profile optimisation` as a head term** is winnable only on
  India-specific angles, because Google's own help documentation and Shopify
  hold the top of that SERP. Every post on this topic should be explicitly about
  the Indian market.
- **Generic head terms like `digital marketing`.** No intent, no chance, no
  revenue.

---

## How this plan gets consumed

`seo/output/keyword-plan.json` is the machine-readable contract. The daily
publishing engine in `content-ops/` reads it through
`content-ops/scripts/refill_queue.py` when the editorial queue runs low.

The scaffolded page titles and outlines in the plan are **placeholders**. Every
page marked `needs_review` has an auto-generated title that a builder would take
literally, and it reads like it was assembled by a script because it was.
Rewrite them before building anything.

---

# Extension pass — December 2026

_31 clusters appended to the original 359. Nothing rewritten. The 83 parked
clusters, the 267 page entries and the local coverage grid are untouched; the
published set is still mapped against the original `c-NNN` ids. New clusters
carry `in-g-NNN`._

## Why India got a small pass and not a large one

India had 216 unused non-parked clusters going into this, which is healthy
supply. `content-ops/README.md` is right that the count is an upper bound
rather than a runway figure — 23 of them are `dedicated_page` service targets
rather than articles, and a number are covered under a slug that does not match
the keyword — but the India corpus is not the one that ran dry. The US did, and
that is where the volume went.

So this pass adds one thing: the positioning term that appears nowhere in the
3,218-term corpus, nowhere in any of the three plans, and in none of the 245
published posts. **business growth consultant.** Plus the Indian problem
language that sits underneath it, which is the part with the buyer in it.

## What the SERP says about business growth consultant in India

Checked directly in December 2026, three terms.

`business growth consultant bangalore` returns Clutch across several paginated
category pages, then GoodFirms, Upwork, Toptal and jobbers.io. GoodFirms states
it reviewed 73 management consulting firms in Bangalore as of November 2026,
which describes the competition exactly: a reviewed directory, not a peer. The
individual consultants who do appear appear *inside* directory profiles, not on
their own sites. `business growth consultant india` is the same set.

This is the identical pattern the original plan recorded for `b2b lead
generation india` — "the SERP is the Semrush agency directory and top 10
agencies listicles, a consultant's site does not displace a directory on a term
like this" — and the right response is the one that brief already prescribed:
go at the long tail underneath it instead.

**There is also a complication specific to India, and it is the more important
finding.** The business-adviser slot in an Indian SME is already occupied, and
not by a consultant. It is the chartered accountant. The CA sees the financials
every month, has the longest relationship in the business, and is the first
person asked when revenue stops moving. A growth consultant is not competing
with other consultants for that question. He is competing with the CA's
existing standing, and arriving with less information.

That produces the strongest cluster in this pass:
`business growth consultant vs chartered accountant advice`, scored at
winnability 7 against the head term's 3. A page that says plainly what a CA can
and cannot answer about demand is useful to the owner, respectful of the CA, and
unoccupied.

## The problem language underneath, and where its honesty limit is

`revenue stuck at 5 crore` and its siblings were checked too. The MSME-scaling
SERP is NITI Aayog reports, Invest India, Business Today, Entrepreneur India,
Deccan Herald, The Week, SAP, and lender content from Shriram Finance. Every
result is either policy analysis of the "missing middle" or a lender explaining
that scale improves creditworthiness. Not one page is written for a single owner
deciding what to do next quarter. That is as open a SERP as any in these three
plans.

It is also the place where this plan has to be careful. Fit for the
`india_growth_problems` theme is capped at **6**, lower than anything else added
this month, and that is deliberate. Receivables at 90 days, cost to serve by
customer, and working capital locked in growth are real reasons Indian
businesses stall, and they are not marketing problems. A marketer who answers
them as if they were is doing the thing this whole research set exists to
prevent. Those pages have to say where the marketing answer stops, and the
scoring says so rather than leaving it to the writer.

MSME credit and scheme terms are parked outright for the same reason: the page
would have to be written by someone else.

## The one genuinely Indian pricing question

`why is digital marketing so cheap in india` scores highest in the pass at
winnability 8 and fit 10. It is the question Indian buyers ask looking down at
the five-thousand-rupee packages and foreign buyers ask looking at an Indian
quote that is a third of a European one, and it is the question no Indian agency
can answer in public. Vikram prices above the floor domestically and below it
abroad, which makes him the only kind of person who can describe both sides of
the same gap honestly. The Europe plan carries the mirror of this page from the
buyer's side.

## Is the three-month goal realistic for India?

This is the one market where part of it genuinely is. "Best digital marketing
expert in Bangalore" is not a ranking Google awards, but the home-market
transactional terms — `digital marketing consultant bengaluru` and its siblings —
have a SERP of other solo consultants and "top 10 freelancer" listicles, no
national brand and no directory owning it, and the original plan scored the
quick win there at 73. Three months is a realistic timeframe for a well-built
page with real case studies to get into that conversation, and it is the only
place on this site where that sentence is true.

"Business growth consultant in Bangalore" is not realistic in three months and
probably not in twelve: Clutch and GoodFirms hold it, and displacing a reviewed
directory is not a content problem. Treat it as an entity-building exercise —
one canonical page, consistent naming, citations — and spend the effort on the
problem states and the CA question, where the buyer is and where nothing ranks.
