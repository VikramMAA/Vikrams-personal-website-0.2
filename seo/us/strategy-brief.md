# US keyword strategy — vikramhere.com

Built 21 August 2026. 45 clusters: 20 county-level across 10 counties, 25 national.

## Why this plan exists

The article engine was writing entirely for India. This plan gives the US
rotation real research behind it instead of relabelled Indian keywords.

**This plan is not derived from analytics.** The GA4 city report for the site
shows Ashburn, Boardman and Council Bluffs, which are AWS and Google data
centre locations, plus Glenview. That is crawler and datacentre traffic, not
buyers. The US push here is a business decision about who Vikram wants as
clients. Nothing in this file should be read as evidence that Americans are
currently reading the site.

## The core strategic call: skip the head terms

`digital marketing agency los angeles` and its siblings are unwinnable. The top
five is national directories (Clutch, Semrush, Yelp) and funded local agencies
with local links and a local address. A solo consultant in Bengaluru with no US
presence does not beat them, and pretending otherwise wastes a year.

So every county cluster targets a **winnable long tail query that still names
the county**:

- `how much does a digital marketing agency cost in {county}` — pricing intent,
  converts well, and the SERP is agency pages rather than directories.
- `remote marketing consultant vs local agency {metro}` — meets the actual
  objection a US buyer has about hiring outside the US, and is a question no
  local agency wants to answer honestly. This is the strongest angle Vikram has,
  because he is the remote option and can argue it from the inside.

Head terms are recorded in `parked` with the reason, so nobody relitigates this
in three months.

## The ten counties, and why these ten

Ranked on Census County Business Patterns establishment counts and marketing
employment concentration, not on guesswork.

| County | Metro | Why it is in tier 1 |
|---|---|---|
| Los Angeles, CA | Los Angeles | Largest US county by establishments (~245k) |
| Cook, IL | Chicago | 2nd by establishments, #2 metro for marketing employment |
| Harris, TX | Houston | 4th by establishments, deep trades and energy base |
| Maricopa, AZ | Phoenix | Fastest growing large county, dense home services |
| Orange, CA | Orange County | County name genuinely is the search term |
| New York, NY | Manhattan | Largest marketing employment base (~130k) |
| Miami-Dade, FL | Miami | County name searched directly, #2 fastest growing tech hub |
| Dallas, TX | Dallas | Top five marketing metro, strong B2B services |
| King, WA | Seattle | High value B2B and SaaS buyers |
| Santa Clara, CA | San Jose | Highest value B2B SaaS buyers in the country |

Tier 2 is documented in `county_tiers.tier_2_next` (Fulton, Travis, Clark,
Broward, Middlesex, San Diego, Tarrant, Wayne, Philadelphia, Hennepin).

**Expansion policy: do not build tier 2 until at least three tier 1 counties
show impressions in Search Console.** Publishing county pages at volume without
evidence they rank is the exact pattern Google's scaled content abuse policy
targets, and the March 2026 core update made it the primary enforcement
priority. Ten pages is a test. Two hundred is a liability.

## The anti-template rule

Every county cluster carries a `local_specifics` field with genuine local
material: LA's 88-city sprawl and Spanish-language market, Maricopa's summer
HVAC cost-per-click spike, Manhattan's in-house teams and price anchoring,
Santa Clara's structural scepticism about agencies.

Ten posts that differ only by place name are worse than one good post. The
`local_specifics` is what the writer builds the middle of the article around.
If a draft would still make sense with a different county pasted in, it fails
and gets rewritten.

Title shapes are also rotated per county rather than filled from one template,
for the same reason.

## The national layer

25 clusters covering the US-only material a non-US writer usually misses:
Local Services Ads, HIPAA and tracking pixels, TCPA before anyone sends an SMS,
the FTC fake review rule, Yelp versus Google Business Profile, Angi and
Thumbtack shared leads, franchise structure. These are the strongest
differentiators because most international marketing content skips US
regulation entirely.

Plus the transferable technical depth: Performance Max brand exclusions, GA4
attribution and modelled conversions, AI search citation, and the agency
accountability material that is already Vikram's positioning cornerstone.

## Confidence and gaps

**Medium.** Honest about what is missing:

- No Search Console data for this market, so no query-level ground truth. Every
  priority here is inference from SERP observation and business density data.
- No paid volume source. Demand tiers are judgement, not measurement. There are
  no invented volume numbers anywhere in the plan.
- Winnability scores on county head terms are deliberately harsh. If Vikram
  later gets US clients, testimonials and links, they should be revisited.

**First thing to fix:** get Search Console verified and filter datacentre
traffic out of GA4. Until that happens, every geographic decision on this site
is inference.

---

# Extension pass — December 2026

_538 new clusters appended. 45 existing clusters untouched. Nothing was
rewritten: the published set is mapped against the original ids._

## Why this pass happened, and the symptom that triggered it

The US plan was fully consumed. On 23 December 2026 it had **zero unused
non-parked clusters** while US carries weight 3 of 6 in the rotation, which is
half of everything the engine publishes.

What a market does when its plan runs out is visible in the output. The three
most recent US articles were "How much does a digital marketing agency cost in
Maricopa County", "...in King County" and "...in Dallas County". Nine of the
ten tier 1 counties have now been published against the same pricing template,
and six against the same remote-versus-local template. That is the county name
being swapped into a fixed shape, which is the doorway-page pattern the original
research parked as unwinnable and which the anti-template rule above exists to
prevent. It did not happen because anyone decided to do it. It happened because
the county layer was the only supply left.

**So the county layer is now closed, not because it failed, but because it is
finished.** Ten counties was a test. The test has run. Tier 2 stays blocked on
the same condition as before: three tier 1 counties showing impressions in
Search Console, which is still not verified for this market. Everything added
in this pass is national.

## What was added

723 hand-written terms across 26 themes, clustered to 538 clusters, 116 of them
with more than one keyword. Not one of them is a geo permutation.

The themes, and what they are:

| Group | Themes | Clusters |
|---|---|---|
| Problem language | `diagnostic_paid`, `diagnostic_organic`, `diagnostic_leadflow` | 78 |
| The buying decision | `agency_scope_contract`, `hiring_model`, `budget_allocation`, `thicken` | 69 |
| Verticals | home services, healthcare, legal and finance, ecommerce, B2B SaaS, industrial, local services | 135 |
| Operating questions | `measurement_attribution`, `website_conversion`, `content_operations`, `channel_economics`, `local_depth`, `retention_reputation` | 142 |
| US platform and regulation | `us_platform_regulation` | 22 |
| Positioning and growth | `pricing_positioning`, `sales_pipeline`, `growth_consulting`, `market_conditions` | 71 |
| AI search | `ai_search_visibility` | 20 |

Where the terms came from: the buying questions and objections a US owner
raises in a discovery call before they shortlist anyone, the problem states
they describe before they know which service fixes it, the operational edges of
US platforms and regulation that international marketing content skips, and the
vertical-specific unit economics that every benchmark page states differently.
Eight SERPs were read directly in December 2026 and recorded in
`work/serp.json`; the remaining winnability numbers are a theme-level read of
those SERPs, recorded per theme in `corpus/profile.json` and marked `inferred`
by the scorer rather than dressed up as a check.

Four terms were dropped before clustering because they would have cannibalised
a published post, and three more as near-duplicates of one. The corpus builder
drops anything already published or queued, so the 538 is a runway figure, not
an upper bound.

## The anti-template rule, restated for national clusters

The county rule was "a cell earns a URL only when there is something genuinely
county-specific to say". The national equivalent is in each cluster's
`local_specifics` field, which for these clusters carries **what the pages
currently ranking fail to do**, not a place name. `refill_queue.py` passes it
into the brief, so a writer opening one of these gets the gap rather than a
keyword. Examples: the lead-flow SERP is owned by CRM vendors whose answer is
always their product; the budget SERP gives percentage-of-revenue rules and
never says what a number buys; the HVAC benchmark pages disagree with each
other and none converts to cost per booked job.

If a draft against one of these clusters would still make sense with the gap
removed, it has been written as a generic agency post and fails the same test
the county posts fail.

## The two corrections this pass makes to the August 2026 plan

**AI search is no longer wide open.** The August brief called the AI-visibility
SERP "wide open, no established authority yet". Checked again in December 2026,
`how to get cited by chatgpt` returns Ahrefs, AOL and Stacker syndication,
thehoth, storychief, convert.com and a long tail of agency posts, nearly all
published this year, with near-identical advice. Winnability for the theme is
set to 6, down from the 8 the original framing implied. The twenty clusters
kept here are the parts still unoccupied: measurement, and honesty about
citations that bring no traffic.

**The strongest winnable ground is agency accountability, not AI.** The
`agency_scope_contract` theme is the only one where the ranking pages have a
structural conflict of interest: they are written by agencies, about agencies,
for clients of agencies. Nobody ranking will explain the auto-renewal clause,
who the ad account belongs to, or what to take with you on the way out. 27
clusters, winnability 8, fit 10.

## business growth consultant — read this before promising anything

Vikram wants to rank for "business growth consultant" alongside "digital
marketing expert". Three SERPs were checked directly. The finding is not
encouraging and is reported as found.

- **The head term is a directory SERP.** `business growth consultant` returns
  DesignRush, Toptal, MentorCruise, Clarity.fm, Contra, freelancermap and
  outsourceaccelerator. Every non-directory result on page one is a definitional
  "what is a business growth consultant" post. There is no consultant's own site
  in the top ten. A personal site does not displace a marketplace on a role
  title, in the same way it does not displace Clutch on `digital marketing
  agency los angeles`.
- **The comparisons lead away from buyers.** `business growth consultant vs
  business coach` and its siblings return Zippia career-comparison pages.
  Google reads consultant-versus-consultant queries as job-seeker intent.
  Chasing that branch produces traffic from people who want the job, not the
  service.
- **Only the pricing tail and the problem states have buyer intent.** The cost
  query is held by Thumbtack, Upwork, Clutch, Bark and Fiverr, but breakthrough3x,
  gofractional and growthmentor rank alongside them, so a specific page can get
  in. Every published figure is a different range from a different sample: 45 to
  150 an hour, 28 to 98 an hour, 25 to 49 an hour, 2,500 to 3,500 a month. None
  of them says what the engagement contained. That is the gap.

**The call:** the term is weaker commercially than it sounds, and it is a
positioning term rather than a traffic term. It gets **one** canonical
definitional page, scored honestly at winnability 3 and kept for entity
consistency and AI citation rather than for clicks, plus a cost page, one page
covering all four role comparisons, and the problem-state set that is where the
buyers actually are: revenue flat for two years, growth stalled after a strong
start, referrals dried up, owner is the bottleneck, doubled revenue and made
less money. 18 clusters in total. Fit is capped at 7 across the set, because a
marketer who is asked about contribution margin by service line is working
outside what he can personally deliver, and the plan should not pretend
otherwise.

`digital marketing expert` is treated the same way: no page claims the phrase as
a head term, and it is carried by `how to spot a fake marketing expert`, which
earns it instead.

## What this pass did not do

- No Search Console. Still the single biggest gap, and still the reason there
  are zero quick wins in this plan: positions 8 to 25 are invisible, and the
  scorer will not label a quick win without either GSC proximity or a strong
  checked SERP.
- No volume data. There is not a single invented number in the plan.
- No tier 2 counties, and no new geo of any kind.
- `config.json`, the market weights and `content-ops/` were not touched.

## Two pre-existing overlaps, left alone

A cross-plan check found five primary keywords appearing in two plans at once.
Three were introduced by this pass's seed list and have been repointed to the
specific question in each cluster, which is the better page target anyway:
`lead generation`, `marketing audit` and `ai search optimisation` now head
nothing, and the India plan keeps them.

Two are from the August 2026 US plan and are **not** changed here, because
unpicking them would unmap published posts: `us-n-030 google ads not
converting` overlaps India's `c-128`, and `us-n-035 how to rank in chatgpt`
overlaps India's `c-224`. Both are genuine cannibalisation risks and both are
cheap to fix — repoint the US cluster to a US-specific phrasing — but that is a
decision about two existing clusters with published history behind them, not a
research decision, and it is recorded here rather than made quietly.

## Is the three-month goal realistic for this market?

Partly, and the honest split matters. Ranking as "the best digital marketing
expert and business growth consultant" in the US inside three months is not
achievable and nothing in this plan should be read as a route to it: the head
terms are held by directories and funded agencies, and the site has no US
Search Console history, no US links and no US case studies. What is achievable
in three months is the long tail this pass is made of — specific buying
questions and problem states where the ranking pages are generic agency posts —
and being cited by assistants on those questions, which is faster than ranking
and is the one channel where a solo consultant's specificity beats an agency's
domain. Treat the positioning terms as a two-year entity-building exercise and
the diagnostic clusters as the ninety-day work.
