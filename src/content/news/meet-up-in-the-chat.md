---
title: "From a first message to a meet-up: what we built in November"
description: "A progress update on Swoovr: private meet-up plans in chat, calmer messaging controls, clearer profiles and Explore, and the safety and support work underneath."
date: 2026-11-28
draft: false
category: "Progress update"
author: Swoovr team
---

Our [last update](/news/close-enough-to-meet/) was about one hard question: how much location Swoovr needs, and how to make sure it never shares more than that. Since then the work has spread across the whole product. In the past three weeks we’ve merged 136 changes, closed 179 tracked issues and shipped 19 test releases to our acceptance environment.

Most of that work is about what happens after "hello". Two people are talking. How do they turn that into a plan, while either of them can still slow down, step back or ask for help? This post covers what we’ve built, what we’ve deliberately left out, and what comes next.

As always, a note on status first. **Everything here is running in a closed test environment. None of it is open to the public yet.** A small group of friends is testing it directly with us, and we clear the test data often, so nothing there is meant to last. Invitations for the [Adelaide beta](/news/why-adelaide-first/) haven’t gone out yet. That beta is where we’ll find out whether this works for people beyond our own circle.

## Plan a meet-up, from inside the chat

Most conversations on connection apps end with "we should catch up sometime". Then nothing happens, or the conversation moves to another app where none of the safety tools follow.

You can now plan a meet-up without leaving the chat. In an open conversation, **+ → Plan a meet-up** opens one short form:

- **What:** options that fit the mode you’re chatting in. Dating offers coffee, drinks or dinner. Business offers coffee, lunch, a meeting or networking.
- **Where:** a place, in your own words.
- **When:** anywhere from 15 minutes to 90 days ahead, shown in each person’s own time zone.
- An optional length and an optional short note.

<figure class="article-figure article-figure--narrow">
 <img src="/news/meet-up-in-the-chat/plan-a-meet-up-concept.webp" width="540" height="960" alt="A phone screen titled Plan a date, with a private invitation to Erin. Coffee is selected from six options, the place is Harbour Lane Coffee, the date is Saturday 24 October at 2 pm, and the personal message reads: Coffee’s on me? A button at the bottom says Send invitation." loading="lazy" decoding="async" />
 <figcaption>An early design concept for planning a meet-up, with illustrative names. The version we’ve built works the same way, but you type the place for now. Searching for venues comes later.</figcaption>
</figure>

A plan is private between the two of you. It’s sent as part of the conversation, so it follows every rule a message follows. You have to be connected. Blocks, limits and restrictions still apply. The plan can be reported or hidden like any other message, and it stays in the evidence if a report is made.

The note and the place are also checked for harmful text, just like messages. If our safety team has to remove a place, the plan is called off rather than left pointing at a blank. Nobody should arrive at a meet-up whose details were changed behind them.

We haven’t added public events, group plans or booking. This first version is just two people agreeing on what, where and when.

## Messaging you control

Two smaller changes make conversations calmer.

**An optional limit on unanswered messages.** In your chat settings you can choose how many messages someone can send you in a row before you reply: 3, 5 or 10. It’s off by default. When someone reaches your limit, they see a short note that they can send more once you reply. They aren’t told what your limit is, it doesn’t suggest another way to reach you, and you’re not notified. It’s a quiet boundary, not a confrontation.

**A rebuilt Chats and Connections area.** Connections now has four clear sections: *Requests for you*, *Requests you sent*, *Connected* and *Blocked*. A count shows how many requests are waiting for you. The Blocked list shows only the name of the person you blocked: no photo, profile link or badges. You chose not to see them, so we don’t show them again.

## Profiles and Explore that say what they mean

We’ve redesigned member profiles and the Explore grid around one idea: every label should mean exactly one thing.

- **Badges have explanations.** Explore cards show badges in a fixed order: ID Verified, Photo Verified, Founding member and Staff. Tap or hover over one and it explains itself, right on the card. As we wrote in [verification with a clear meaning](/news/verification-with-clear-meaning/), a badge describes one check. It isn’t a general endorsement.
- **"New member" ends on its own.** New accounts are labelled for their first 14 days, then the label disappears without anyone doing anything.
- **Online status is a dot, never a time.** You can see that someone is around right now. You can’t see when they were last active or work out their routine.
- **Every photo can be reported on its own.** A new full-screen photo viewer puts *Report photo* beside each image, so a report points at the exact photo that concerns you.

<figure class="article-figure">
 <img src="/news/meet-up-in-the-chat/explore-filters.webp" width="1280" height="900" alt="The Friends filters dialog in Swoovr on the web. It has an age range, an ID Verified only switch, a Must have section with New friendships selected, a Not for me section with Expanding my social circle ruled out, and a Distance and Travel section." loading="lazy" decoding="async" />
 <figcaption>The rebuilt Explore filters, from our test environment. "Not for me" works both ways: people you rule out won’t see you either.</figcaption>
</figure>

The Explore filters have been rebuilt too. **Must have** and **Not for me** sit side by side, and the dialog says plainly that "Not for me" works both ways. That’s the reciprocal rule from [intentions and boundaries](/news/intentions-and-boundaries/): if you rule something out, people looking for it won’t see you, and you won’t see them.

There’s also a small, private new feature: **favourites**. A star on a card or profile saves that person for later. It’s private to you. The other person is never told, nothing changes on their side, and there’s no favourite count anywhere. We didn’t want to create another popularity score.

## Near me reaches the web

The location design we described last time has moved closer to members. We’ve finished version 0.21 of our Privacy Notice, which explains Near me, distance bands, Travel check-in, the monthly Home City check and how long each is kept. It’s in place in our test environment, and Near me, the location settings and Travel are now built into the web experience there. The notice here on swoovr.com will be updated when the public beta opens, before any of these features reach members.

The browser behaves as cautiously as the rest of the design. Swoovr only reads your location when you open Near me and you’ve given permission. While Near me is open and on screen, it reads again at most every five minutes, and never in the background. A reading less accurate than 2 km is never sent. If you’d rather not share, **Use Home market** is always beside the button.

## Verification that handles real names

Real names are messy. People have middle names, accents, hyphens and apostrophes, and an ID doesn’t always match how someone writes their name day to day.

When you verify with ID, Swoovr now compares the name on your account with the name on your ID. It ignores differences in capitals, spacing, accents, hyphens and apostrophes. If the names still differ, you’re asked to make a one-time correction. Your ID Verified badge stays while you do. Middle names alone are never accepted automatically, so a person checks those. We’ve also tightened the rules for when our team may view an ID image and what they must have seen before approving a date of birth. The updated Privacy Notice explains this.

## A smoother first sign-in

On the web, a new member’s first sign-in is now one guided path. You add your name, mobile number, policy acceptances and date of birth, then a short set of profile steps. If you leave halfway, you pick up where you left off. At the end you land in Explore for the first mode you turned on.

## Safety and support underneath

A lot of this month’s work is invisible to members, but it’s what makes the visible parts trustworthy.

- **Every photo is screened before anyone sees it.** We’ve rebuilt our photo screening to run behind a single secure service. Every upload is checked for malware and screened for harmful content before it can appear. Photos that are fine for adults but not for a public profile can be approved for private albums only, and they’re labelled.
- **Serious reports reach a dedicated team.** A report in a Serious Safety Incident category now also opens an item for our Trust & Safety team. That item holds only the category and a link to the case. It doesn’t include names, report text or evidence. If the support system is unavailable, the report is still saved and is handed over later.
- **Support email you can reply to.** Swoovr email now comes from our own domain through a dedicated email provider. If you contact support by email, our team’s reply comes back to you by email.
- **Staff access is tighter.** Staff sign in through our company directory with multi-factor authentication, and their roles are managed in one place. Only a single emergency account sits outside that system.
- **Announcements, used sparingly.** We can now show a short banner across the app, or send one notification to every member when something important changes, such as a policy update. A notification can’t be edited after it’s sent, only withdrawn. We’ll use this for the things you need to know.

## What’s next

Here’s what we’re working on now:

- **Profiles:** communication preferences and boundaries, travel and availability, profile prompts, an optional voice introduction, and shared interests shown as plain facts, without a match score.
- **Photo Verified:** a short live challenge, with a person reviewing anything that isn’t clear-cut.
- **Chat:** sharing photos and albums, sharing a chosen place as a map pin, and clear rules for adult content so it only reaches people who have said yes to it.
- **Safety operations:** detecting people trying to return after a ban, and the people, processes and partnerships that the [Online Dating Industry Code](https://www.infrastructure.gov.au/department/media/news/new-online-dating-industry-code-improve-safety) expects. We want these in place before launch.
- **The phone apps:** bringing Near me, Travel and meet-ups to iOS and Android with the same safeguards as the web.

When the first Adelaide test wave is ready, the people who have registered interest will hear from us first. Each invitation will say what’s being tested, how to get support and how to leave.

[Register beta interest](/beta/), [see how safety is designed in](/safety/), or [tell us what you think](/contact/?topic=feedback). If you’ve ever had a "we should catch up sometime" go nowhere, we’d especially like to hear what would have helped.
