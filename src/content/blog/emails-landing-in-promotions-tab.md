---
title: "Why do my emails land in the Promotions tab?"
seoTitle: "Why Emails Land in Gmail's Promotions Tab"
description: "Google documents what Promotions is for and nothing about how it decides. The remedies you have read are not in the documentation. What is, and what to check."
publishedAt: 2026-12-09
published: true
tags: ["Email Marketing", "Measurement", "Conversion"]
---

Google publishes two short definitions that are worth reading before you change anything.

Primary is "Emails from people you know and messages that don't appear in other tabs."

Promotions is "Deals, offers, and other promotional emails."

So if you sent a deal or an offer, Gmail filed it correctly. That is not a punishment, it is the feature working, and the uncomfortable version of your question is whether the email should have been promotional in the first place.

Now the part that will save you a week. I went through Google's own documentation looking for how it decides which tab an email goes into, and it is not there. Google defines what the categories are for. It does not document the mechanism. Nothing in the sender guidelines mentions images, the word free, templates, or any of the things you have been told to fix.

What Google does document is a set of obligations about your list, and a set of controls that belong to the recipient rather than to you.

## What Google actually documents

The controls it describes are all on the other side of the inbox.

The recipient can move your message: "Drag and drop the email to the correct category tab." Google then says this is how the sorting improves, because over time it "helps Gmail learn your preferences and sort your email more accurately". Your preferences, note. Theirs, not yours.

They can also set a rule. Google documents that a recipient can create a filter that directs a specific sender's email to a specific category, which is the closest thing to a guaranteed route to Primary that exists, and it is a thing only they can do.

They can switch the whole system off: "To turn off categories, change your inbox type." Plenty of people have.

And there is one more that almost nobody knows, straight from Google's page on categories: "After you star an email, it appears in the 'Primary' category and the category it's already in." A starred message shows up in Primary regardless. That is worth knowing because it tells you something about the architecture: the tabs are a view, not a destination, and the same message can sit in two of them.

## The remedies you have read are not in the documentation

I checked each of the popular ones against what Google publishes. Here is the honest state of it.

Number of images: Google is silent. Image-to-text ratio: silent. Trigger words like free: silent. Using a template: silent. Number of links: silent. Promotional language and tab placement: silent.

There are exactly three content rules in Google's sender guidelines, and none of them is about tabs. Do not mix different types of content in the same message. Web links in the body "should be visible and easy to understand". And do not use HTML and CSS to hide content.

That is it. Every article telling you to strip your images down to one and remove the word "free" is describing a mechanism that Google has never published. It might even work. Nobody writing it knows, and neither do I, which is why I am not going to tell you to spend your morning on it.

Note also that Google does not say senders cannot influence tab placement. It says nothing either way. I would treat confident claims in both directions as invention.

## What is documented is about your list

Here is where the real obligations sit, and they are specific enough to act on.

Google defines a bulk sender as "any email sender that sends close to 5,000 messages or more to personal Gmail accounts within a 24-hour period". The word "close" is doing some ambiguous work there. More striking is the next line, which almost nobody quotes: "Senders who meet the above criteria at least once are permanently considered bulk senders." One big send and you are in that category for good.

On complaints, Google asks you to "keep your user-reported spam rate below 0.1% and prevent it from reaching 0.3% or higher", and says spam rate is calculated daily. Worth flagging that Google's own pages are slightly inconsistent here: one requirements list says below 0.30%, while the detail and the FAQ give 0.1% as the target and 0.3% as the line never to touch. Aim at the stricter one.

One-click unsubscribe is required for marketing and promotional mail, with transactional messages excluded. It needs the proper headers rather than a mailto or a link to a landing page, which Google says do not comply with the relevant standard. And unsubscribe requests should be processed within 48 hours, though Google describes that as a requirement on one page and a recommendation on another.

The consequence of failing these is milder and more interesting than people assume. Google says it does not automatically reject messages or mark them as spam for failing the one-click unsubscribe requirement. What you lose is access to delivery support and mitigation. You do not get blocked, you get left alone with the problem.

Two things I am deliberately not covering, because they are separate and already written up. The authentication and DNS side is the first thing to get right and [cold email deliverability is a DNS problem before it is a copywriting problem](/blog/cold-email-deliverability-setup/) covers it properly. And if you are judging any of this by open rates, read the measurement warning in [what to put in a business newsletter](/blog/what-to-put-in-a-business-newsletter/) first, because that number means less than it used to.

## The check to run this morning

One diagnostic separates a content problem from a personalization effect, and it takes twenty minutes.

Set up seeded accounts. A fresh Gmail address, an old Gmail address you actually use and have interacted with your own mail from, plus an Outlook and a Yahoo address. Send your next campaign to all of them.

Then ask the question that matters: did placement differ by recipient, or by campaign?

If the same send lands in Primary for the engaged old address and Promotions for the fresh one, you are looking at per-recipient sorting and your HTML is not the variable. Changing the email will not move it, and the lever is engagement with that recipient.

If every address puts it in Promotions including the engaged one, then something about the message is being read as promotional, and the content rules above are worth a look.

Keep the seeds for the next send so you are comparing like with like. And do not interact with your own seeded mail beyond checking placement, or you will teach Gmail that you love your own newsletter and lose the test.

## Before lunch

Do the seeded send and write down which tab each address got.

Then check the one thing on the documented list you can fix today, which is whether your marketing mail carries a real one-click unsubscribe header rather than a link in the footer.

And sit with the honest question for a minute. If your email is a deal, it belongs in Promotions, and a buyer who wants deals looks there on purpose. The emails that reach Primary tend to be the ones that read like a person wrote them to one person, which is a positioning decision rather than a technical fix. [Ecommerce flows that actually make money](/blog/klaviyo-email-flows-that-make-money/) are a different case again, because triggered mail behaves nothing like a broadcast.

My [notes on content marketing](/expertise/content-marketing/) go into how I would structure the list. If your campaigns are landing somewhere nobody opens and you want a second opinion on why, [get in touch](/contact/) by email, phone or LinkedIn. I am taking a small number of contracts at the moment, so I will tell you plainly whether it is something I could help with.
