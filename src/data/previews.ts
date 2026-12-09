/**
 * Private concept preview pages, one per creator, rendered by
 * src/pages/preview/[slug].astro at /preview/<slug>/.
 *
 * Rules every entry holds to (see the route file for how they are enforced):
 *  - labelled as a concept, not a product
 *  - no working checkout: the buy button is an inert, disabled control
 *  - not indexed, not in the sitemap, not linked from anywhere
 *  - no invented proof: no reviews, sales figures, testimonials or press claims
 *
 * /preview/mabelinthehouse/ predates this file and is its own page
 * (src/pages/preview/mabelinthehouse.astro). Do not add it here.
 */

export interface PreviewPage {
  slug: string;
  handle: string;
  /** Used in the <title>: "Concept preview: <titleSuffix>". */
  titleSuffix: string;
  notice: string;
  introHeading: string;
  intro: string;
  mockHeading: string;
  product: {
    name: string;
    subtitle: string;
    description: string;
    /** Line addressed to the creator under the description. Optional. */
    yoursLine?: string;
    price: string;
  };
  chaptersHeading: string;
  chapters: string[];
  /** Commentary paragraphs after the chapter list. */
  notes: string[];
  proposalHeading: string;
  /** Each item renders with its first sentence as the lead. */
  proposal: string[];
}

const YOURS = 'Written and designed for you. Yours to sell.';

export const previews: PreviewPage[] = [
  {
    slug: 'thedailyammie',
    handle: '@thedailyammie',
    titleSuffix: 'The Restock Method',
    notice:
      'Nothing on this page is for sale. There is no checkout and no payment link. This is a mock-up built to show one idea of what a guide in your name could look like, so you can react to something real instead of a pitch. If you do not like it, nothing happens.',
    introHeading: 'Ammie, in one paragraph',
    intro:
      'Your grid does something unusual. The restock reels and the organising content pull the big numbers, the recipes keep people coming back, and 1,660 posts means none of it rests on one lucky video. What struck us most is the monetising. Every link on your bio.site goes somewhere else: the Amazon storefront, LTK, ShopMy, tracked Walmart links. You have already proved your audience will buy what you put in front of them. They just buy it from other people. That is the gap this is about.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Restock Method',
      subtitle: 'A 42-page guide to a home that is easy to put back.',
      description:
        'Your pantry does not fall apart because you are disorganised. It falls apart because it was organised once, for a photograph, and then real life ran through it. This is the system underneath the satisfying shelf: container sizes that actually fit a family shop, a labelling approach that survives a toddler, and a weekly rhythm short enough that you will keep doing it in February.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Why your pantry keeps falling apart, and the one decision that fixes it',
      'The container audit: what to buy once, what to stop buying',
      'Zone by zone: the pantry',
      'Zone by zone: fridge and freezer',
      'Zone by zone: bathroom, linen and the under-sink drawer',
      'The labelling system that survives a three-year-old',
      'The twenty-minute weekly restock',
      'Ten dinners built from a restocked pantry',
    ],
    notes: [
      'Sections three to five lean on the rooms you already film. Section eight pulls your recipe content into the same product, so the guide works for the people who follow you for dinners as well as the ones who follow you for shelves.',
    ],
    proposalHeading: 'Ammie, here is the actual proposal',
    proposal: [
      'We build this. My team handles the research, the writing, the design, the payment processing and the delivery. You look at it, tell us what is wrong, and we fix it until it sounds like you.',
      'You get 50% of every sale. Not a flat fee, not a one-off payment. Half, on everything, for as long as it sells.',
      'You approve everything before a single page goes out with your name on it. If a chapter does not sound like you, it does not ship.',
      'No exclusivity. Keep your storefront, keep the brand work, keep every affiliate code you have. This sits alongside all of it.',
      'No call needed. If you want to talk it through, reply to the email. If you want to see the first section written before you decide anything, say so and we will write it.',
    ],
  },
  {
    slug: 'casa-karis',
    handle: '@casa.karis',
    titleSuffix: 'The Scandinavian Reset',
    notice:
      'Nothing here is for sale. No checkout, no payment link. This is a mock-up of one idea for a guide in your name, built so you can react to something real rather than a description. If it is not for you, nothing happens.',
    introHeading: 'Karis, in one paragraph',
    intro:
      'Thirty-eight posts and 78,000 people. That ratio is the whole story: almost nobody builds an audience that size on that few posts, which means your styling shots are doing something most home accounts cannot do. Your STYLING highlight is the proof, and the PR highlight says brands worked it out before we did. What you do not appear to have anywhere is something of your own with a price on it.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Scandinavian Reset',
      subtitle: 'A 40-page guide to restyling a room with what you already own.',
      description:
        'Not a renovation book. No walls come down and nothing gets ordered from a builder. This is the method behind a room that reads as calm instead of bare, which is the line almost everyone gets wrong when they try to copy a Scandinavian interior. It is about subtraction, light, and the three or four decisions that do the real work.',
      yoursLine: YOURS,
      price: '€27',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'The first rule: subtract before you buy anything',
      'Light, and the mistake that makes a bright room feel cold',
      'The three-height rule for any surface',
      'Texture carries a neutral room, not colour',
      'The open shelf, solved',
      'Seasonal swaps: two boxes, four changes a year',
      'The buy-once list',
      'One room, no renovation: before and after',
    ],
    notes: [
      'Section eight is the one that sells the guide, and it is built from the kind of transformation your grid already shows. Section six exists because autumn and Christmas content is where your reach spikes, and a seasonal system is something people will come back to four times a year.',
    ],
    proposalHeading: 'Karis, here is the actual proposal',
    proposal: [
      'We build it. My team handles research, writing, design, payments and delivery. You review it and tell us what is wrong until it sounds like you rather than like us.',
      'You get 50% of every sale. Half of everything, for as long as it sells. No flat fee.',
      'You approve everything before anything goes out under your name.',
      'No exclusivity. Keep the PR work, keep every brand relationship. This sits alongside it.',
      'No call needed. Reply to the email if you want to go further. If you would rather see one section written properly before deciding, we will write it first.',
    ],
  },
  {
    slug: 'laurengracewils',
    handle: '@laurengracewils',
    titleSuffix: 'From Shell to Snug',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link, no sign-up. It is a mock-up of one idea for a guide in your name, so you can look at something real instead of reading a pitch. If you are not interested, nothing happens.',
    introHeading: 'Lauren, in one paragraph',
    intro:
      'Most interiors accounts show you a finished room. You showed the extension going up and the snug being built, which is a much harder thing to film and a much more useful thing to watch. People who are about to spend serious money on their own extension are watching you to find out what the decisions actually feel like. That audience is unusually valuable, because they are mid-project and looking for answers rather than inspiration.',
    mockHeading: 'What it could look like',
    product: {
      name: 'From Shell to Snug',
      subtitle: 'A 44-page handbook for an extension that comes out calm.',
      description:
        'The decisions that decide whether an extension feels finished or merely new are made months before anyone picks a cushion, and most of them are about light, floor level and joinery. This is the running order, written for someone standing in a shell wondering what to settle first.',
      yoursLine: YOURS,
      price: '£24',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Decide what the room is for before you build it',
      'The calm palette, picked once and held',
      'Lighting an extension, which is what people retrofit and regret',
      'Flooring across old and new, and the threshold problem',
      'Soft structure: joinery, window seats and built-ins',
      'The snug: a small room that earns its keep',
      'What it costs, in honest ranges',
      'The order of operations, start to finish',
    ],
    notes: [
      'Sections five and six come straight from the builds on your grid. Section seven is the part nobody publishes and everybody searches for, and ranges are enough, no one needs your invoices.',
    ],
    proposalHeading: 'Lauren, here is the actual proposal',
    proposal: [
      'We build it. My team does the research, the writing, the design, the payment handling and the delivery. You read it and tell us what is wrong until it sounds like you.',
      'You get 50% of every sale. Half, on everything, for as long as it sells.',
      'You approve everything before anything is published in your name.',
      'No exclusivity. Keep your affiliate collection, keep the brand work, keep everything.',
      'No call needed. Reply to the email if you want to take it further, or ask us to write the first section so you can judge it properly before committing to anything.',
    ],
  },
  {
    slug: 'potterandbyrnehome',
    handle: '@potterandbyrnehome',
    titleSuffix: 'The Irish Vintage Handbook',
    notice:
      'Nothing here is for sale. There is no checkout and no payment link. This is a mock-up of one idea for a guide in your names, built so you can react to something real. If it is not for you, nothing happens.',
    introHeading: 'Aoife and Niall, in one paragraph',
    intro:
      'You two are the clearest case we have looked at, and the reason is your own highlights. You already run Vintage Guides and The Circular Guide as free story content, which means you worked out years ago that your audience wants to be taught how to buy, not just shown what you bought. The press coverage says the same thing from the outside. The guides are the right instinct sitting in the wrong format: stories expire, and a handbook does not.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Irish Vintage Handbook',
      subtitle: 'A 48-page guide to buying old things well.',
      description:
        'Where to go, what to look for, what it is worth and when to walk away. Written for the person who loves the look but has no idea whether the dresser in front of them is a bargain, a wreck or a reproduction.',
      yoursLine: YOURS,
      price: '€27',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'What to buy, and what to leave on the floor',
      'Reading a piece: joints, veneer, old repairs, woodworm',
      'Where to buy in Ireland: markets, auctions, fairs, online',
      'How an auction actually works: reserves, commission, collection',
      'What things are worth, in ranges, by category',
      'Restore it or leave it alone',
      'Mixing vintage into a house built in 2015',
      'The circular house: repair, rehome, resell',
    ],
    notes: [
      'Sections three and four are the ones only you two can write, because they need somebody who has stood in those rooms. Section eight is your Circular Guide, properly built out, and it is the part that makes this a handbook rather than a shopping list.',
      'A note on length: eight chapters is a real book, and we would want your eyes on the valuation ranges in section five before anything goes out. That is your expertise, not ours.',
    ],
    proposalHeading: 'Aoife and Niall, here is the actual proposal',
    proposal: [
      'We build it. My team handles the research, the writing, the design, the payments and the delivery. You review it and correct it until it reads like you.',
      'You get 50% of every sale. Half of everything, for as long as it sells.',
      'You approve everything before a page goes out with your names on it. On this one that matters more than usual, because the valuations carry your reputation.',
      'No exclusivity. Keep the press work, keep the fairs, keep everything.',
      'No call needed. Reply to the email, or ask us to write section two first so you can see whether we can handle the technical detail before you commit to anything.',
    ],
  },
  {
    slug: 'christaisatthegym',
    handle: '@christaisatthegym',
    titleSuffix: 'Your First Hyrox',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea for a guide in your name, so you can react to something real instead of a description. If you are not interested, nothing happens.',
    introHeading: 'Christa, in one paragraph',
    intro:
      'Your coaching runs through an application form, which tells us you are deliberately filtering for people who are ready to commit. That is the right call and we are not proposing you change it. But an application form turns away everyone who is curious and not yet ready, and from your Boston and World Champs content there are a lot of those people watching you. They are not going to apply for coaching. They would buy a plan.',
    mockHeading: 'What it could look like',
    product: {
      name: 'Your First Hyrox',
      subtitle: 'A 44-page, 12-week plan for people who already train.',
      description:
        'Written for the person who lifts three or four times a week, has signed up or is thinking about it, and has no idea how to prepare for eight stations with a kilometre of running between each one. Not a beginner fitness book. A specific plan for a specific race.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'What the race actually asks of you',
      'Where to start if you already lift',
      'The twelve-week plan, week by week',
      'The eight stations, one at a time',
      'Running under fatigue, which is the part that breaks people',
      'Race week and race day',
      'Eating around the plan',
      'What to do after your first one',
    ],
    notes: [
      'Section five is the chapter that would sell this, and it is the thing you have lived rather than read. Section eight is where the guide hands people back to you: it is the natural place for someone who finished their first race to decide they want actual coaching.',
      'That is the point worth noticing. This does not compete with your 1:1. It catches the people who were never going to apply and sends the serious ones to your form.',
    ],
    proposalHeading: 'Christa, here is the actual proposal',
    proposal: [
      'We build it. My team handles research, writing, design, payments and delivery. You review it and correct it until the training actually matches what you would tell someone.',
      'You get 50% of every sale. Half, on everything, for as long as it sells.',
      'You approve everything, and on a training plan that is not a formality. Nothing goes out until you are happy that the programming is sound.',
      'No exclusivity. Keep the coaching, keep the ambassador work, keep your storefront.',
      'No call needed. Reply to the email, or tell us to write section three and you can judge the programming before agreeing to anything.',
    ],
  },
  {
    slug: 'our-broadisland-home',
    handle: '@our_broadisland_home',
    titleSuffix: 'The Neutral Home Handbook',
    notice:
      'Nothing here is for sale. No checkout, no payment link, no sign-up. This is a mock-up of one idea for a guide in your name, built so you can look at something real rather than read a pitch. If it is not for you, nothing happens.',
    introHeading: 'In one paragraph',
    intro:
      'Your highlights are a run of real brand partnerships, and three of them are window dressing and wall finishes. That is worth pointing out, because blinds and wallpaper are the two things people get wrong first and regret longest, and you have been paid repeatedly to talk about exactly that. The neutral palette your whole grid runs on is the other half of it. Between those two things there is a guide that nobody in your niche has written properly.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Neutral Home Handbook',
      subtitle: 'A 42-page guide to getting the basics right before you decorate.',
      description:
        'Most neutral rooms go flat, and the reason is almost always one of three things: the windows, the wall finish, or a palette built from paint chips rather than materials. This is the order to do it in, with the measuring and ordering mistakes written down before anyone makes them.',
      yoursLine: YOURS,
      price: '£24',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Why neutral rooms go flat, and the three fixes',
      'Windows: blinds, curtains, and the measuring mistakes that cost money',
      'Walls: paint, panelling, paper, and when each one is right',
      'Building a neutral palette with depth in it',
      'The DIY jobs genuinely worth doing yourself',
      'The haul, edited: what to keep and what goes back',
      'Room by room: hall, living room, bedroom',
      'Costs and suppliers, in ranges',
    ],
    notes: [
      'Section two is the chapter your partnerships have been rehearsing. Section six is the honest one, and it is the sort of thing that makes people trust a guide: you have bought a lot of homeware on camera, and telling people which of it was worth keeping is more useful than another haul.',
    ],
    proposalHeading: 'Here is the actual proposal',
    proposal: [
      'We build it. My team handles the research, writing, design, payments and delivery. You review it and tell us what is wrong until it sounds like you.',
      'You get 50% of every sale. Half, on everything, for as long as it sells.',
      'You approve everything before anything is published in your name.',
      'No exclusivity. Every brand partnership you have stays exactly as it is. This sits alongside them, and it does not compete with any of them.',
      'No call needed. Reply to the email if you want to go further, or ask us to write the first section so you can judge it properly.',
    ],
  },
  {
    slug: 'neal-cleans',
    handle: '@neal_cleans',
    titleSuffix: 'The Home Reset',
    notice:
      'Nothing here is for sale. No checkout, no payment link. This is a mock-up of one idea for a guide in your name, built so you can react to something real rather than another email. If it is not for you, nothing happens.',
    introHeading: 'Neal, in one paragraph',
    intro:
      'Every link on your Linktree goes to Amazon. That is a perfectly good way to earn, but it means the thing you are actually good at is the thing you give away free. People do not follow you to find out which spray to buy, they follow you because your resets have an order to them. The order is the product. A bottle of cleaner is available to everyone and your routine is not.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Home Reset',
      subtitle: 'A 40-page guide to cleaning routines that actually hold.',
      description:
        'Most cleaning plans die in week three, and not because people are lazy. They die because the plan was built for a perfect week. This is the version built for a normal one, with a daily that takes ten minutes and a weekly you can do badly and still stay on top of the house.',
      yoursLine: YOURS,
      price: '£24',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Why cleaning routines collapse in week three',
      'The daily ten minutes, in order',
      'The weekly reset, room by room',
      'The monthly jobs everyone forgets',
      'Two big seasonal resets a year',
      'The actual product shortlist, and what not to bother buying',
      'Cleaning a house you share with other people',
      'Printable checklists, daily to seasonal',
    ],
    notes: [
      'Section six is where your affiliate links belong, inside a product you own, which earns you twice on the same recommendation. Section seven is the one nobody writes and everybody needs.',
    ],
    proposalHeading: 'Neal, here is the actual proposal',
    proposal: [
      'We build it. My team handles research, writing, design, payments and delivery. You review it and correct it until the routines are the ones you would actually give someone.',
      'You get 50% of every sale. Half, on everything, for as long as it sells.',
      'You approve everything before anything goes out in your name.',
      'No exclusivity. Keep the storefront and every affiliate link in it. This does not replace that, it sits on top of it.',
      'No call needed. Reply to the email, or tell us to write section three first and judge it from that.',
    ],
  },
  {
    slug: 'rachels-allotment',
    handle: '@rachels.allotment',
    titleSuffix: 'The First-Year Kitchen Garden',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. This is a mock-up of one idea for a guide in your name, built so you can react to something real instead of another email. If it is not for you, nothing happens.',
    introHeading: 'Rachel, in one paragraph',
    intro:
      "You have a credential almost nobody in gardening content has: you are a plant scientist, and you are growing on a bare new-build plot rather than an established allotment. Those two things together are the guide. Most gardening advice online is somebody repeating what worked in their soil, and most people reading it are standing on builder's rubble with no idea why nothing grows. You can explain the why, and you are living the exact starting conditions your readers are.",
    mockHeading: 'What it could look like',
    product: {
      name: 'The First-Year Kitchen Garden',
      subtitle: 'A 46-page sowing plan for a plot that is currently nothing.',
      description:
        'Written for year one on bare ground, by someone who can explain what the soil is actually doing. Month-by-month sowing, honest advice about what to skip, and diagnosis that goes further than spray it and hope.',
      yoursLine: YOURS,
      price: '£24',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Starting from a bare new-build plot',
      'Soil first: what to test, what to add, what to ignore',
      'What to grow in year one, and what to leave until year two',
      'The sowing calendar, month by month',
      'Beds, containers, and the no-dig question answered properly',
      'Watering, feeding and composting',
      'Pests and problems, diagnosed rather than guessed',
      'Harvest, and what to do with a glut',
    ],
    notes: [
      'Section seven is the chapter that justifies the price, because it is the one where your background shows and nobody else in the niche can write it the same way. Section three is the kindest chapter: telling people what not to attempt in year one is why they will finish the guide still gardening.',
    ],
    proposalHeading: 'Rachel, here is the actual proposal',
    proposal: [
      'We build it. My team handles the research, the writing, the design, the payments and the delivery. You review it and correct it, and on the science you overrule us without argument.',
      'You get 50% of every sale. Half of everything, for as long as it sells.',
      'You approve everything before anything goes out in your name. Your name carries a scientific claim, which means the accuracy is not negotiable.',
      'No exclusivity. Keep the tip jar, keep the storefront, keep every code.',
      'No call needed. Reply to the email, or ask us to write section two so you can check whether we can handle the technical material before committing.',
    ],
  },
  {
    slug: 'mvp-quis',
    handle: '@mvp.quis',
    titleSuffix: 'High Protein, Low Effort',
    notice:
      'Nothing here is for sale. No checkout, no payment link. This is a mock-up of one idea for a guide in your name, built so you can react to something real rather than another email. If it is not for you, nothing happens.',
    introHeading: 'Marquis, in one paragraph',
    intro:
      'You sell training and meal plans through your DMs. That works, and it also means your income is capped by your own hours, and every plan you write is written once for one person. Your typical reel clears 100,000 views. The number of people seeing your food content every week is far larger than the number you could ever write plans for, and most of them will never DM you. A guide reaches those people while you sleep.',
    mockHeading: 'What it could look like',
    product: {
      name: 'High Protein, Low Effort',
      subtitle: 'A 42-page plan for people not ready to hire a coach.',
      description:
        'Twenty meals, a shopping list, and training that matches the food. Written for someone who wants to eat properly and has no interest in weighing a chicken breast on a kitchen scale for the rest of their life.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'The protein number, settled in two pages',
      'Twenty meals, five ingredients or fewer',
      'The shopping list',
      'Two hours of prep, a week of food',
      'Eating high protein without spending a fortune',
      'Training that matches the food',
      'The macro tracker',
      'Eating out, travelling, and the days it all goes wrong',
    ],
    notes: [
      'Section eight is the one that keeps people. Every plan works until a wedding or a work trip, and most guides say nothing about it.',
      'The part worth noticing: this does not take anything from your 1:1. It serves the people who were never going to pay for bespoke, and the ones who finish it and want more have an obvious next step, which is you.',
    ],
    proposalHeading: 'Marquis, here is the actual proposal',
    proposal: [
      'We build it. My team handles research, writing, design, payments and delivery. You review it and correct it until the training and the macros are what you would actually prescribe.',
      'You get 50% of every sale. Half, on everything, for as long as it sells.',
      'You approve everything, and on programming and macros that is a real review, not a rubber stamp.',
      'No exclusivity. Keep the 1:1, keep the bespoke plans, keep every partnership.',
      // Not in the source draft for this page; added so the "no call required"
      // term appears on every page, as the build file says it should.
      'No call needed. Reply to the email if you want to go further.',
    ],
  },
  {
    slug: 'botanicallyinsane',
    handle: '@botanicallyinsane',
    titleSuffix: 'The Semi-Hydro Switch',
    notice:
      'Nothing on this page is for sale. There is no checkout and no payment link. I said in my last email that I could show you something real rather than describe it, so this is that. If you are not interested, nothing happens.',
    introHeading: 'Catherine, in one paragraph',
    intro:
      'You are one of a very small number of people teaching LECA, Pon and semi-hydroponics properly, and every one of those tutorials on your site is free. The only thing on your site with a price attached is a sweatshirt. Meanwhile your reels average around 73,000 views against 19,500 followers, which means you reach nearly four times your own following. The knowledge is the asset and it is the part you give away.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Semi-Hydro Switch',
      subtitle: 'A 42-page guide to moving houseplants out of soil without killing them.',
      description:
        'The transition is where people fail, and they fail in predictable ways: the wrong plants, the wrong moment, root rot mistaken for transplant shock, nutrients guessed at. This is the process written down properly, by someone who has actually done it at scale.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Soil, LECA, Pon: what each one actually does for the plant',
      'Which plants transition well, and which to leave alone',
      'The rooting stage, where most people lose the plant',
      'Nutrients without the chemistry degree',
      'Setting up: reservoirs, wicking, containers',
      'Diagnosing a plant that is sulking',
      'Converting an existing collection, one shelf at a time',
      'Seasonal care and the long game',
    ],
    notes: [
      'Section 6 is the chapter that earns the price. Everyone can follow a setup guide; almost nobody can tell you why the plant has stalled three weeks in.',
    ],
    proposalHeading: 'Catherine, here is the actual proposal',
    proposal: [
      'We build it. My team handles the research, the writing, the design, the payments and delivery to every buyer. You review it and correct it.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform rather than through our account.',
      'You approve everything. On plant science that is a real review, not a formality. Nothing goes out until you are satisfied it is accurate.',
      'No exclusivity. Keep the storefronts, the discount codes, the brand partnerships and the sweatshirts.',
      'No call needed. Tell me what is wrong with it, or tell me to write section 3 so you can judge the quality first.',
    ],
  },
  {
    slug: 'crochetwithannah',
    handle: '@crochetwithannah',
    titleSuffix: 'Your First Five Garments',
    notice:
      'Nothing here is for sale. No checkout, no payment link. I said in my last email I could show you something real instead of describing it, so here it is. If it is not for you, nothing happens.',
    introHeading: 'Hannah, in one paragraph',
    intro:
      'Your highlights are already a collection. The mohair sweater, the sweater blouse, the buttercup bag, the ruffle cami top, the bobble bag. Each one is a finished garment with its own highlight, which is how a pattern book is structured. The difference is that a pattern book can be bought and a highlight cannot. There is no link in your bio at all, so there is currently nothing for anyone to buy even if they wanted to.',
    mockHeading: 'What it could look like',
    product: {
      name: 'Your First Five Garments',
      subtitle: 'A 44-page guide to the pieces you are already known for.',
      description:
        'Written for the people your bio is aimed at: the ones who want to make a cami or a mohair sweater, not a doily. Full patterns, the yarn decisions, sizing that actually works on different bodies, and the specific places each project goes wrong the first time.',
      yoursLine: YOURS,
      price: '€27',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Reading a pattern without panicking',
      'Yarn: what to substitute and what never to',
      'Sizing and gauge, explained once properly',
      'The mohair sweater',
      'The sweater blouse',
      'The ruffle cami',
      'The buttercup bag',
      'Finishing: seams, blocking, and the details that date a piece',
    ],
    notes: [
      'Sections 4 to 7 are your own garments. We would not invent patterns for you; you would supply them and we would write and lay them out.',
    ],
    proposalHeading: 'Hannah, here is the actual proposal',
    proposal: [
      'We build it. My team handles the writing, the design, the sales page, payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything. The patterns are your work, so nothing goes out until you say it is right.',
      'No exclusivity. Nothing you are doing now changes.',
      'No call needed. Tell me what is wrong with it, or send one pattern and we will lay it out so you can judge the quality before deciding anything.',
    ],
  },
  {
    slug: 'thekentedit',
    handle: '@thekentedit',
    titleSuffix: 'The Kent Guide',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea, built so you can react to something real rather than an email. If it is not for you, nothing happens.',
    introHeading: 'Beth, in one paragraph',
    intro:
      'Your highlights are already a Kent guide. Walks, vineyards, castles, spas, cafés and brunch, then split again by town: Rochester, Faversham, Maidstone, Ashford, Tunbridge, Margate. People save that content because the information is genuinely hard to assemble and it goes out of date fast. Stories expire. A guide does not.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Kent Guide',
      subtitle: 'A 46-page guide to the county, by season and by town.',
      description:
        'Not a list of places. A guide written the way you would actually plan a day: where to walk and where to stop after, which vineyards are worth the detour, what is open in February, and the practical detail nobody writes down.',
      yoursLine: YOURS,
      price: '£24',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Kent by season, which is the question everyone actually has',
      'Walks, with the stop at the end',
      'The vineyards, honestly ranked',
      'Castles and houses worth the entry fee',
      'Coffee, brunch and the long lunch',
      'The coast: Margate, Whitstable, Broadstairs',
      'Town by town: Rochester, Faversham, Maidstone, Ashford, Tunbridge',
      'Three weekends, planned end to end',
    ],
    notes: [
      'Section 8 is the one that sells it. Everything else is reference; that chapter is the thing someone buys on a Thursday night.',
    ],
    proposalHeading: 'Beth, here is the actual proposal',
    proposal: [
      'We build it. My team handles the writing, the design, the sales page, payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything before it goes out in your name. These are your recommendations and your reputation locally.',
      'No exclusivity. If you already have something like this in progress, tell me and I will either leave it alone or help you finish it instead.',
      'No call needed. Tell me what is wrong with it.',
    ],
  },
  {
    slug: 'laurencrowehome',
    handle: '@laurencrowehome',
    titleSuffix: 'The Listed Building Handbook',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea for a guide in your name, built so you can look at something real. If it is not for you, nothing happens.',
    introHeading: 'Lauren, in one paragraph',
    intro:
      'Renovating a Grade II listed cottage is a genuinely different problem from renovating a house, and almost nobody documents it. Consent, what you may and may not change, which materials are acceptable, how to work with a conservation officer rather than against one. Your reels on the stairs and the floor have done 661,000 and 218,000 views, which tells you how many people are looking for exactly this and not finding it.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Listed Building Handbook',
      subtitle: 'A 44-page guide to renovating a listed home without falling foul of it.',
      description:
        'Written for the person who has just bought something beautiful and old, and has realised they cannot simply rip the floor up.',
      yoursLine: YOURS,
      price: '£24',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'What listing actually restricts, and what it does not',
      'Consent: when you need it, how long it takes, what gets refused',
      'Working with a conservation officer',
      'Floors, windows and stairs, the three fights everyone has',
      'Heating and insulating an old building properly',
      'Materials: what is acceptable and what will be made to come out',
      'Costs, in honest ranges',
      'The order to do it in',
    ],
    notes: [
      'Sections 1 to 3 are the chapters nobody else writes, because they require having actually been through it. Section 4 maps onto the reels that are already your most watched.',
    ],
    proposalHeading: 'Lauren, here is the actual proposal',
    proposal: [
      'We build it. My team handles the research, the writing, the design, the payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything before it goes out in your name. On consent and conservation rules the accuracy matters, so that review is a real one.',
      'No exclusivity. Keep your storefront and every brand relationship.',
      'No call needed. Tell me what is wrong with it, or ask me to write section 2 so you can judge it first.',
    ],
  },
  {
    slug: 'thebungalow-reno',
    handle: '@thebungalow_reno',
    titleSuffix: 'The Third Renovation',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea for a guide in your name. If it is not for you, nothing happens.',
    introHeading: 'Kate, in one paragraph',
    intro:
      'This is your third bungalow renovation, and that is the whole pitch. Almost everyone documenting a renovation is doing their first one and learning in public. You have done it twice already and are doing it again, which means you know what you would not repeat. That is the most valuable thing in the category and the hardest for anyone else to fake.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Third Renovation',
      subtitle: 'A 42-page guide to doing it properly the first time.',
      description:
        'Everything learned across three bungalows, written for someone starting their first: the order of works, where the money actually goes, the decisions that look small and are not, and the things worth paying someone else to do.',
      yoursLine: YOURS,
      price: '£24',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Before you start: survey, budget and the realistic timeline',
      'The order of works, and why getting it wrong costs twice',
      'What to do yourself and what to pay for',
      'Where the money actually goes, in ranges',
      'Bungalow-specific: roofs, loft conversions, single-storey layouts',
      'Choosing finishes once, not three times',
      'Living in it while it happens',
      'What I would do differently, three renovations in',
    ],
    notes: ['Section 8 is the chapter. It is also the one only you can write.'],
    proposalHeading: 'Kate, here is the actual proposal',
    proposal: [
      'We build it. My team handles the writing, the design, the sales page, payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything before anything goes out in your name.',
      'No exclusivity. Nothing you are doing now changes.',
      'No call needed. Tell me what is wrong with it.',
    ],
  },
  {
    slug: 'jamielouiseyoung',
    handle: '@jamielouiseyoung',
    titleSuffix: 'The First Year of Homeschooling',
    notice:
      'Nothing on this page is for sale. There is no checkout and no payment link. It is a mock-up of one idea for a guide in your name, built so you can react to something real rather than an email. If it is not for you, nothing happens.',
    introHeading: 'Jamie, in one paragraph',
    intro:
      'Deciding to homeschool is the single highest-stakes decision your audience makes, and almost everything written about it is either a curriculum company selling something or a blog post from 2014. You are doing it now, in public, with 54,800 people watching. Your links are all affiliate, which means your audience already buys what you point at. They just buy it from the companies, not from you.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The First Year of Homeschooling',
      subtitle: 'A 46-page guide for the family that has decided, and now has to actually do it.',
      description:
        'Not a case for homeschooling. The people buying this have already made that call. This is the part nobody hands you: what the law actually requires where you live, how to pick curriculum without spending a fortune on the wrong thing, and what a normal Tuesday looks like.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'The legal part, state by state, in plain language',
      'Choosing curriculum without buying four of them',
      'What a normal day actually looks like, by age',
      'Setting up the space you have, not the one on Pinterest',
      'The socialisation question, answered properly',
      'Record keeping, and what you will wish you had kept',
      'The first-year wobble, and what to do in it',
      'Costs, in honest ranges',
    ],
    notes: [
      'Section 7 is the one that earns the price. Every homeschooling family hits a month where they think they have ruined their children, and nobody writes about it.',
    ],
    proposalHeading: 'Jamie, here is the actual proposal',
    proposal: [
      'We build it. My team handles the research, the writing, the design, the payments and delivery to every buyer. You review it and correct it.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform rather than through our account.',
      'You approve everything. On the legal chapter that review is a real one. Nothing goes out until you are satisfied it is accurate.',
      'No exclusivity. Keep every affiliate link and brand relationship exactly as it is.',
      'No call needed. Tell me what is wrong with it, or tell me to write section 1 so you can judge the quality first.',
    ],
  },
  {
    slug: 'drea-mareee',
    handle: '@drea_mareee',
    titleSuffix: 'The Year of Small Traditions',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea for a guide in your name, built so you can look at something real. If it is not for you, nothing happens.',
    introHeading: 'Drea, in one paragraph',
    intro:
      'You already give away a Christmas bucket list template, and it is the most interesting thing on your whole links page. Everything else there points at Amazon, LTK or ShopMy, which pays you a slice of someone else\'s margin. The template is the one thing that is actually yours, and you are giving it away. That is usually a sign there is a paid version of the same idea that people would happily buy.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Year of Small Traditions',
      subtitle: 'A 42-page planner for families who want the year to feel like something.',
      description:
        'Twelve months of small, cheap, repeatable traditions, with the printables to run them. Not a scrapbook and not a chore chart. The thing your Christmas bucket list is, extended across the whole year.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Why traditions fail, and the one rule that fixes it',
      'Winter: the Christmas list, properly built out',
      'Spring: outdoors, gardens, the first warm weekend',
      'Summer: the long empty weeks, solved',
      'Autumn: back to school and the cosy turn',
      'Birthdays and the ones that are not Christmas',
      'Traditions that cost nothing',
      'The printables: lists, cards and trackers for all twelve months',
    ],
    notes: [
      'Section 2 is your existing free template, finished. Section 8 is the reason people keep it rather than read it once.',
    ],
    proposalHeading: 'Drea, here is the actual proposal',
    proposal: [
      'We build it. My team handles the writing, the design, the sales page, payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything before anything goes out in your name.',
      'No exclusivity. Keep the storefronts and every brand relationship. If you would rather keep the Christmas list free as a taster, that works fine and is probably smart.',
      'No call needed. Tell me what is wrong with it, or tell me to build the winter section so you can judge the quality first.',
    ],
  },
  {
    slug: 'ashnicholel',
    handle: '@ashnicholel',
    titleSuffix: 'The Zone 8b Year',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea for a guide in your name. If it is not for you, nothing happens.',
    introHeading: 'Ashton, in one paragraph',
    intro:
      'You put your zone in your bio, which almost nobody does, and it is the most commercially interesting thing about your account. Nearly all gardening content is written for a temperate climate and quietly fails in a Texas summer. People in zone 8b read advice that tells them to plant in June and then watch everything die. Your reels average nearly 37,000 views against 17,000 followers, which means the reach is coming from outside your following too.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Zone 8b Year',
      subtitle: 'A 44-page sowing and harvest calendar for hot southern gardens.',
      description:
        'Written for the climate you actually garden in, where the problem is not frost but a July that kills everything. What to plant when, what to stop trying, and how to get a second season out of autumn.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Why northern gardening advice fails here',
      'The real calendar: month by month for 8b',
      'Spring, which is shorter than you think',
      'Surviving July and August',
      'The autumn second season, the best-kept secret',
      'Soil and water in a hot climate',
      'What to grow that actually likes it here',
      'From the garden to the kitchen',
    ],
    notes: [
      'Section 5 is the chapter that would sell this. Most gardeners in your climate give up in August and never learn that autumn is the good part. Section 8 ties in the cooking side of your account rather than leaving it out.',
    ],
    proposalHeading: 'Ashton, here is the actual proposal',
    proposal: [
      'We build it. My team handles the research, the writing, the design, the payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything before anything goes out in your name. On planting dates the accuracy matters, so that review is a real one.',
      'No exclusivity. Keep the Amazon and Lowe\'s storefronts and every affiliate link.',
      'No call needed. Tell me what is wrong with it, or tell me to write the August chapter so you can judge it first.',
    ],
  },
  {
    slug: 'rooted-in-feathers',
    handle: '@rooted_in_feathers',
    titleSuffix: 'The First Flock',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea for a guide in your name. If it is not for you, nothing happens.',
    introHeading: 'Maria, in one paragraph',
    intro:
      'Backyard chickens is one of the few niches where people reliably pay for guides, and the proof is that several accounts your size already sell coop plans and keeping ebooks. You are not one of them. Your links are affiliate, which means your audience buys what you recommend and the margin goes to the retailer. The demand in this niche is already proven; the only question is whose name is on the thing being bought.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The First Flock',
      subtitle: 'A 44-page guide to the first year of keeping chickens.',
      description:
        'Written for the person who has decided to get hens and has no idea what they are doing. Not a coop blueprint, which plenty of people sell. The year around it: choosing birds, what actually goes wrong, and the winter nobody prepares for.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'Before the birds: space, local rules, and the honest time cost',
      'Choosing breeds for what you actually want',
      'Chicks to point of lay, week by week',
      'The coop: what matters and what is decoration',
      'Feed, water and the things people overspend on',
      'When something is wrong: a diagnosis chapter',
      'Winter, moulting, and the egg drought',
      'Year two, and whether to expand',
    ],
    notes: [
      'Section 6 is the one people would pay for on its own. Section 7 is the one that stops them quitting in November.',
    ],
    proposalHeading: 'Maria, here is the actual proposal',
    proposal: [
      'We build it. My team handles the research, the writing, the design, the payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything. On anything to do with bird health that review is a real one, not a formality.',
      'No exclusivity. Keep every affiliate link exactly as it is.',
      'No call needed. Tell me what is wrong with it, or tell me to write the diagnosis chapter so you can judge it first.',
    ],
  },
  {
    slug: 'theobworld',
    handle: '@theobworld',
    titleSuffix: 'A Year of Home Education',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea for a guide in your names, built so you can react to something real. If it is not for you, nothing happens.',
    introHeading: 'Ozayr and Beenish, in one paragraph',
    intro:
      'You have been publishing a monthly record of your home education for well over a year. December, November, October, the STEM and art sessions, Ramadan and Eid, the move abroad. That is already a curriculum, documented month by month in public. It is just in a format that disappears and cannot be bought. Your reach is also unusually steady, which matters more than a viral spike: your typical reel does roughly what your average reel does.',
    mockHeading: 'What it could look like',
    product: {
      name: 'A Year of Home Education',
      subtitle: 'A 48-page planner built from a real year, not a theoretical one.',
      description:
        'Twelve months of a family actually doing this, with the sessions, the rhythms and the things that did not work. Written for families who have started and want to see how someone else structures a year.',
      yoursLine: YOURS,
      price: '£24',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'How we structure a week, and why',
      'Month by month: what we covered and when',
      'STEM and art sessions you can actually run at home',
      'Learning outside the house',
      'Marking the year: Ramadan, Eid and the seasons',
      'Home educating while moving country',
      'What we tried that did not work',
      'Planning templates for your own year',
    ],
    notes: [
      'Section 6 is yours alone. Very few home educating families have done it across an international move, and the ones about to do it have nowhere to look. Section 7 is the one that makes the whole thing trustworthy.',
    ],
    proposalHeading: 'Ozayr and Beenish, here is the actual proposal',
    proposal: [
      'We build it. My team handles the writing, the design, the sales page, payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything before anything is published in your names.',
      'No exclusivity. Nothing you are doing now changes.',
      'No call needed. Tell me what is wrong with it, or tell me to build one month so you can see the quality first.',
    ],
  },
  {
    slug: 'brooklynttaggart',
    handle: '@brooklynttaggart',
    titleSuffix: 'The Honest Wedding Budget',
    notice:
      'Nothing on this page is for sale. No checkout, no payment link. It is a mock-up of one idea for a guide in your name. If it is not for you, nothing happens.',
    introHeading: 'Brooklyn, in one paragraph',
    intro:
      'Most of what you post is everyday life, which is lovely to follow and hard to sell. The exception is the wedding. People planning one read everything they can find, spend more than they planned, and have a fixed date they are working towards. That combination is unusual, and you have just been through the whole thing with an audience of nearly seventy thousand watching.',
    mockHeading: 'What it could look like',
    product: {
      name: 'The Honest Wedding Budget',
      subtitle: 'A 40-page guide to what it actually cost, and what we would do differently.',
      description:
        'Not inspiration. Numbers. What every part of it came to, which bits were worth it, which were not, and where the money quietly goes when nobody tells you.',
      yoursLine: YOURS,
      price: '$29',
    },
    chaptersHeading: 'What is inside',
    chapters: [
      'What ours cost, line by line',
      'The order to book things in',
      'Where the money goes that nobody warns you about',
      'Worth it, and not worth it',
      'Doing it yourself: what worked and what we regret',
      'The guest list conversation',
      'The month before',
      'Templates: budget tracker, timeline, supplier checklist',
    ],
    notes: [
      'Section 1 is the whole product. Almost nobody publishes real numbers, which is exactly why people search for them.',
    ],
    proposalHeading: 'Brooklyn, here is the actual proposal',
    proposal: [
      'We build it. My team handles the writing, the design, the sales page, payments and delivery.',
      'You get 50% of every sale. For as long as it sells, paid to you directly by the payment platform.',
      'You approve everything. You decide how much of your own spending you are comfortable publishing. If line-by-line numbers feel too personal, ranges work almost as well.',
      'No exclusivity. Keep the storefronts and every brand code.',
      'No call needed. Tell me what is wrong with it.',
    ],
  },
];
