---
title: "How long should I run a test before I believe the result?"
seoTitle: "How Long to Run an A/B Test"
description: "To tell 2.4% from 2% you need about 21,500 visitors on each version. The arithmetic is public, it takes two minutes, and it will talk you out of most tests."
publishedAt: 2026-12-01
published: true
tags: ["Conversion", "Measurement", "Analytics"]
---

To find out whether your new landing page converts at 2.4 percent instead of 2 percent, you need roughly 21,500 visitors on each version.

Not 21,500 between them. Each.

At a thousand visits a month split two ways, that is about forty-three months. The page will have been redesigned twice and the product renamed before the test finishes.

So this post is mostly going to talk you out of the test rather than help you run it better. The good news is that the arithmetic is public, it takes two minutes, and once you have done it for your own site you will stop being sold things.

## Where that number comes from

There is a published shortcut for this and it is worth knowing, because it means you never have to take a vendor's word for a sample size again.

Robert Lehr set it out in [Statistics in Medicine in 1992](https://jhanley.biostat.mcgill.ca/c607/ch07/16_s_sq_over_d_sq.pdf), in a paper whose title is the formula. For a two-sample, two-tailed test at alpha 0.05, he writes, "the following relation yields an approximate power of 0.80: n = 16s²/d²", where "n is the size of each sample" and d is the difference you want to detect.

For conversion rates, which are proportions rather than measurements, he gives the substitution directly: use s² = pq, "where p = (p1 + p2)/2 and q = 1 − p", and d is the gap between the two rates. He says this "results in a reasonably good sample size approximation for Fisher's exact test or a chi-square test."

In plain terms, for each variant:

**n = 16 × p̄ × (1 − p̄) ÷ (difference)²**, where p̄ is the average of the two conversion rates you are comparing.

That is the whole thing. Here is what it produces.

| What you want to detect | Visitors needed per variant | Conversions per variant |
|---|---|---|
| 2% to 2.4% (a 20% lift) | 21,516 | 430 |
| 2% to 3% (a 50% lift) | 3,900 | 78 |
| 2% to 4% (doubling it) | 1,164 | 23 |
| 5% to 6% (a 20% lift) | 8,316 | 416 |

I checked the rule against a published exact calculation for a 10 percent versus 5 percent comparison: the exact method gives 433 per group and the shortcut gives 444. Lehr notes it overestimates slightly, which is the right direction for a decision like this, because it errs toward telling you the test is too big rather than too small.

## The sentence in that paper that explains everything

Buried in Lehr's discussion is the line that should be on the wall of every agency that sells testing:

> "Certain catch phrases such as 'to detect half as big a difference you need four times the sample size' are easily illustrated using equation (1)."

That is the whole problem in one sentence. The cost of precision is quadratic. Halve the size of the effect you are hunting, and you need roughly four times the traffic to find it.

Which is why nobody with a small site can test a button, and why everybody with a small site is being sold button tests. The changes that are cheap to make are exactly the changes that are expensive to measure.

In my worked numbers above the ratio comes out closer to 3.7 than to a clean 4, because the average rate moves as well. The direction is what matters.

## The one number to work out about your own site

Forget visitors for a second. Count conversions.

Take your actual conversions last month, whatever a conversion genuinely is for you: form submissions that reached a human, calls that got answered, orders. Divide by the number of variants you were planning to run.

If that number is in single figures, you are not running a test. You are watching a coin.

There is a rule of thumb circulating that you want a hundred conversions per variant before you believe anything. It is not wrong, and now you can see what it actually buys you: at a 2 percent baseline, a hundred conversions per variant is roughly the point where you can detect a 50 percent improvement. Not a 5 percent improvement. A 50 percent one. The heuristic is silent about that, which is how it ends up justifying tests it cannot support.

## So what do you do instead

Three things, and none of them is a worse version of testing.

**Make changes that are obviously right rather than marginal.** If the form has eleven fields, cutting it to four is not a hypothesis, it is maintenance. Do it and move on. Which changes actually qualify is a separate question and I went through the ones worth your morning in [why your landing page is not converting](/blog/landing-page-optimisation/).

**Judge changes on a longer window, against the same period last year.** Not against last month, because last month had a holiday in it and a week where your best referrer was on leave. On why a month is a bad unit of measurement for a small business, I set out the argument in [why your monthly marketing report never tells you anything](/blog/monthly-marketing-report/).

**Write down what you expected, before you change it.** One sentence, dated, in a file. This is the only real defense against deciding afterwards that whatever happened is what you predicted, and it costs nothing. If you are going to reason rather than measure, at least leave a record that can be wrong.

And if you have one page with genuine volume, by all means test on that one. The arithmetic above tells you which page that is.

## Why an underpowered test is worse than no test

This is the part I would push back on hardest if somebody disagreed with me.

A test that cannot work does not return "insufficient data". It returns a winner, with a percentage attached, usually to two decimal places. Somebody puts that in a deck. Then the next three decisions get built on top of it, and the conclusion is now load-bearing, which a guess never is. Nobody argues with a number.

It gets worse if you watch it while it runs. Checking a test repeatedly and stopping when it finally looks good makes a false positive dramatically more likely, which is the entire reason the duration is supposed to be fixed before you start. Most small business testing is somebody refreshing a dashboard until it agrees with them.

A guess clearly labelled as a guess is a better input to a decision than a measurement that was never possible.

## Before lunch

Two minutes with a calculator. Conversions last month, divided by the number of variants you were going to run.

If it is in single figures, cancel the test, and spend the hour you saved making one change that is obviously right.

If it is in the hundreds, run the formula above and find out what size of improvement you could actually detect. Then decide whether an improvement that large is plausible, because if it is not, the test cannot succeed even in principle and you have just saved yourself a quarter.

If you want somebody to tell you whether a test you have been pitched can work at your traffic, [drop me a line](/contact/) on email, WhatsApp, phone or LinkedIn and we can have a quick chat, and my [notes on how I work](/expertise/) cover the rest. I'm taking on a small number of contracts at the moment, so I'll tell you straight whether it's something I could help with.
