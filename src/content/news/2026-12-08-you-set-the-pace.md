---
title: "You set the pace: who can message you, what photos arrive, and leading with words"
description: "How Swoovr puts the person receiving a message in charge: chats that start with a request, an optional limit on unanswered messages, explicit photos that are off by default, and profiles that work without a photo."
date: 2026-12-08
draft: false
category: "Trust & design"
author: Swoovr team
---

Ask people what wears them down about connection apps and the answers are rarely about the technology. Strangers message without being asked. Someone keeps sending messages when you haven't replied. A photo arrives that you never wanted. And a profile without a photo is treated as if it isn't really there.

The numbers back this up. In a survey of 1,000 US single adults by [Tawkify](https://tawkify.com/blog/uncategorized/matchmaking-answer-to-wasted-dating-app-hours), a matchmaking company, 39% of dating app users said app chats go nowhere most of the time.

Our answer is one idea applied everywhere: **the person on the receiving end sets the pace.** This post explains what that means in practice, using what's working in our test build today.

A note on status first. **Everything here is running in a closed test environment. None of it is open to the public yet.** A small group of friends is testing it with us, and invitations for the [Adelaide beta](/news/why-adelaide-first/) haven't gone out. Details may still change before they do.

## Chats start with a request

On Swoovr, nobody can message you out of the blue. Every chat begins with a request, one mode at a time. If you accept, you're connected in that mode and a conversation can start. If you decline, nothing opens.

A few rules sit behind that:

- **A decline is respected.** If you decline someone's request, they can't ask again in that mode for 30 days.
- **Requests are limited.** Each person can send a limited number of requests a day, so nobody can work through a whole city in an afternoon.
- **A block covers everything.** If you block someone, you won't see each other in Explore, on profiles, in requests or in connections, in any mode. Any requests between you are cancelled.

Modes matter here too. Dating, Friends, Activities and Business are separate. Being connected as friends doesn't open a dating conversation, and you can turn Dating off completely. We wrote about why in [intentions and boundaries](/news/intentions-and-boundaries/).

## A limit on unanswered messages

Once you're talking, you can still choose how much someone can send before you reply.

<figure class="article-figure">
 <img src="/news/you-set-the-pace/message-settings.webp" width="1080" height="1080" alt="A card headed You said, we built number 1, quoting the complaint: They keep messaging when I don't reply. It reads: Cap unanswered messages at 3, 5 or 10. It's off unless you set it, and they aren't told your number. Beside it, a phone shows Messages settings with the unanswered-message limit set to 5, Accept photos in chat switched on, and Receive explicit media switched off." loading="lazy" decoding="async" />
 <figcaption>Message settings, redrawn from our test build. The profiles shown are illustrative.</figcaption>
</figure>

In your chat settings, you can limit unanswered messages to 3, 5 or 10 in a row. It's off unless you turn it on, and it applies to all of your one-to-one conversations. Only a reply resets it. Waiting, reading or opening the chat doesn't.

When someone reaches your limit, they see a short note saying they can send more once you reply. They aren't told your number, and you aren't notified. We described this when it was first built, in our [November update](/news/meet-up-in-the-chat/).

## Didn't ask for that photo? It won't arrive.

Unsolicited explicit images are one of the most common harms people report from dating apps. The [Australian Institute of Criminology](https://www.aic.gov.au/sites/default/files/2022-10/rr25_sexual_harassment_aggression_and_violence_victimisation.pdf) found that 72% of the Australian dating-app users it surveyed had experienced dating-app facilitated sexual violence, which includes being sent sexual images they didn't ask for. That figure is about dating apps in general, not any one app. Still, we designed Swoovr so that a photo you didn't agree to never reaches you.

<figure class="article-figure article-figure--narrow">
 <img src="/news/you-set-the-pace/photo-not-delivered.webp" width="540" height="960" alt="A black frame reading: Didn't ask for that photo? It won't arrive. Below it, a phone shows the sender's side of a chat with Kate. Their photo appears as a blurred grey placeholder with the note: Recipient does not allow adult content." loading="lazy" decoding="async" />
 <figcaption>What the sender sees when the other person hasn't agreed to explicit photos, redrawn from our test build. No photo content is shown, and the people are illustrative.</figcaption>
</figure>

Here's how it works in the test build:

- **Off by default.** Receiving explicit media is a setting you have to turn on yourself.
- **ID Verified members only.** Both people have to be [ID Verified](/news/verification-with-clear-meaning/), and the person receiving the photo must have turned the setting on.
- **Still blurred.** Even when you've agreed, an explicit photo opens blurred, and you choose whether to show it.
- **Otherwise, never delivered.** If any of those conditions isn't met, you get nothing: no message, no notification, no unread count. The sender sees their own photo blurred, with the note "Recipient does not allow adult content". The note doesn't say which condition failed, so it reveals nothing about you.

Every chat photo is screened before the other person can see it. If you change your mind later, turn the setting off. Explicit photos you've already received then stop loading. And if you'd rather not get photos in a chat at all, switch off **Accept photos in chat** and nobody can send you one.

No automated check is perfect, and we won't claim ours is. What we can say is that the default is no, and only you can say yes.

## No photo? Lead with your words.

Photos are optional on Swoovr. Some people don't want their face on a connection app. Others would rather be judged first on what they have to say. Either way, a profile without a photo shouldn't look like a gap.

<figure class="article-figure">
 <img src="/news/you-set-the-pace/lead-with-your-words.webp" width="1280" height="720" alt="A black panel reading: No photo? Lead with your words. Photos are optional on Swoovr. A profile without one leads with a quote in your own words, and up to three prompts. Beside it, a phone shows Ros, 52, from Unley. In place of a photo, her profile shows her quote: Sunday markets, long lunches and a good argument about footy. Below it are a Connect button and a favourite star." loading="lazy" decoding="async" />
 <figcaption>A photo-free profile, redrawn from our test build. Ros is an illustrative profile.</figcaption>
</figure>

If you don't add a photo, you can write a short line in your own words instead. It goes where your photo would be, on your Explore tile and at the top of your profile.

Profiles now also have **prompts**. You can answer up to three from a short list, such as "A perfect weekend looks like…", "Ask me about…" or "Right now I'm learning…". Which prompts you see depends on the mode. Answers are screened like the rest of your profile, and they're never used to rank people or work out a score. They're there to give someone something real to reply to.

## What's next

These are the next pieces of the same idea:

- **Making the plan:** how a conversation becomes a [meet-up](/news/meet-up-in-the-chat/), including an optional "I'm meeting someone" check-in with people you trust. We'll show more of it soon.
- **The phone apps:** bringing these settings to iOS and Android with the same rules as the web.
- **The Adelaide beta:** getting the first test wave ready, with clear information about what's being tested, how to get support and how to leave.

When the first Adelaide test wave is ready, people who have registered interest will hear from us first.

[Register beta interest](/beta/), [see how safety is designed in](/safety/), or [tell us what you think](/contact/?topic=feedback). If a connection app has ever made you feel rushed, we'd like to hear what would have helped.
