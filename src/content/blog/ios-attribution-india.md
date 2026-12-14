---
title: "Is Apple's tracking change really why my ads stopped working?"
seoTitle: "iOS Attribution Problems: Does It Apply in India?"
description: "StatCounter puts iOS at about 5% of Indian mobile web traffic. The hole in your account is almost certainly somewhere else, and there is one real exception."
publishedAt: 2026-12-14
published: true
tags: ["Measurement", "Attribution", "Analytics"]
---

Somebody has told you that Apple's privacy changes broke your attribution.

In India, Apple is about five per cent of it.

StatCounter's India page has Android at roughly 94.75% of mobile web traffic and iOS at about 5.2% for November 2026. So the thing you have been told explains your measurement problem is, for most Indian advertisers, a rounding error wearing a crisis costume.

This is the single most imported piece of marketing advice in circulation. App Tracking Transparency was a genuine emergency in markets where iPhone share runs close to half, and the analysis written for those markets got copied into Indian decks, Indian agency reports and Indian LinkedIn posts without anybody checking whether the premise held here.

The cost of that is not an argument on the internet. It is an advertiser spending a year explaining a gap with a cause that is not responsible for it, while the two things that actually are go unexamined.

## The number, and what it is not

Be careful with the figure, including mine.

StatCounter measures page views rather than devices, so it tells you about browsing rather than about who owns what. The readings also move about: other snapshots of the same source across mid-2026 put Android nearer 92% to 93%. Treat five per cent as the order of magnitude rather than a constant.

More interesting, Counterpoint's sales data for the second quarter of this year puts iOS at roughly 9% of smartphone sales in India, which is meaningfully higher than its share of web traffic. Newer and more expensive phones are being bought faster than they are showing up in traffic logs, which is worth filing away for the exception below.

But the direction is not in dispute. Whatever instrument you pick, this is a market where roughly nine in ten mobile sessions are Android, and a consent prompt on the other one is not what is wrong with your reporting.

## What actually went dark

Two things, and neither has anything to do with privacy settings.

The first is that your enquiry leaves the website. A customer taps through to WhatsApp and the conversation, the negotiation and the sale all happen somewhere your analytics cannot see. That is the largest measurement hole in Indian digital marketing by a distance, and I have written about it as exactly that in [why your GA4 conversions are not tracking](/blog/ga4-conversions-not-tracking/), where it earns its own section for being bigger than every setup fault on the list. Read it there rather than here, and [how to track WhatsApp leads properly](/blog/track-whatsapp-leads-from-website/) covers the instrumentation.

The second is the phone call. In plenty of categories here nobody fills a form at all. They tap the number. If you sell anything urgent, anything local, or anything where a conversation precedes a price, a large share of your actual demand arrives as a ring on a handset and leaves no trace in any platform.

Notice the shape of both problems. They are not consent problems, where a user declined to be tracked. They are destination problems, where the conversion happened in a place that was never instrumented. No privacy regulation caused them and no privacy change will fix them.

That distinction matters because the remedies are completely different. A consent problem gets managed with modelling and better signal quality. A destination problem gets fixed by instrumenting the destination, which is work somebody has to do once.

And if your complaint is that two platforms report different numbers, that is a third thing again, and [why your GA4 and Google Ads numbers do not match](/blog/ga4-vs-google-ads-conversions/) explains why they are supposed to.

## The exception, and it is real

Here is where I would push back on my own argument, because the five per cent figure hides something.

iOS share in India is small and it is not evenly distributed. It concentrates in metros, in higher income brackets, and among exactly the people who buy premium products. The gap between 9% of sales and 5% of traffic says that concentration is growing.

So if you sell a premium D2C product, a high-ticket service, or anything bought disproportionately by the Bengaluru or Mumbai professional on a recent iPhone, your iOS users can be a minority of your sessions and a large share of your revenue. For that advertiser the imported advice is not wrong, it is just arriving with the wrong weighting.

The honest version is therefore not "ignore iOS". It is that the share of your users on iOS is close to irrelevant, and the share of your revenue on iOS is the number that decides whether any of this applies to you.

Almost nobody has looked at the second one.

## The check that tells you which advertiser you are

Twenty minutes, in your own data, and you will never need anybody's opinion about this again.

Open your analytics and your platform reporting and pull revenue, not sessions, split by device category or operating system. Then compare the two percentages side by side: iOS share of sessions against iOS share of revenue.

If they are roughly the same, and both small, stop reading about Apple. Your measurement problem is on WhatsApp and the phone, and you can go and fix it this week.

If iOS is five per cent of sessions and twenty-five per cent of revenue, you are the exception. Now the modelling, the longer attribution windows and the conversion API work are worth your attention, because a quarter of your revenue is coming through the channel where the signal is genuinely degraded.

One caution on reading that split. If you sell in rupees across a wide price range, check average order value by device too. A high iOS revenue share can mean iOS users buy more often, or it can mean they buy the expensive thing, and those two findings suggest different products to promote rather than different tracking to install.

For anything to do with what your blended acquisition cost is actually telling you, [why your CAC is rising on Meta ads](/blog/meta-cpm-india-rising-cac/) goes further than I will here, and disagrees usefully with the standard advice on measurement.

## Where I come out

Imported playbooks are the most expensive free advice available, and this is the clearest example I know.

Nothing in the ATT analysis was dishonest. It was written for markets where it was true, by people who were right about their own market, and it travelled because it was well argued and because Indian marketing imports its frameworks wholesale from American newsletters.

The cost is not the bad advice itself. It is the year of attention, spent on a problem you do not have, while the enquiry that leaves for WhatsApp and the call that arrives at your reception desk stay exactly as unmeasured as they were.

Pull the revenue-by-device split tonight. Then go and fix whichever of the two real holes is bigger for you.

My [notes on performance marketing](/expertise/performance-marketing/) cover how I would rebuild measurement around a market where the conversation happens off-site. If your reporting has a gap you cannot explain and you suspect you have been looking at the wrong cause, [get in touch](/contact/) by email, WhatsApp, phone or LinkedIn. I am taking a small number of contracts at the moment, so I will tell you plainly whether it is something I could help with.
