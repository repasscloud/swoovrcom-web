---
title: "What you don’t want matters too"
description: "Why required and excluded intentions belong in the same conversation."
date: 2026-10-26
updatedDate: "2026-11-28"
draft: false
category: "Product thinking"
author: Swoovr team
---

Suppose you turn on Friends mode because you want to make new friends. You’re looking for people who also selected **New friendships**, and you’d prefer to skip profiles that list **Expanding my social circle**. In the closed-test version of Explore, you can express both choices in the same filter panel.

## How the two settings work

Put **New friendships** under **Must have**. That tells Explore to look for people who selected that intention. Put **Expanding my social circle** under **Not for me**. That rules out people who selected that intention, even if they also selected New friendships.

<figure class="article-figure">
 <img src="/news/meet-up-in-the-chat/explore-filters.webp" width="1280" height="900" alt="The Friends filters panel in Swoovr with New friendships selected under Must have and Expanding my social circle selected under Not for me." loading="lazy" decoding="async" />
 <figcaption>Friends filters in the November closed test, with the same requirement and exclusion as the example here.</figcaption>
</figure>

Say Morgan picked both intentions. The shared interest in New friendships meets your requirement, but Morgan’s other selection triggers your exclusion. **Not for me** works both ways in the test build: Morgan won’t appear in your Explore results, and you won’t appear in Morgan’s. Someone who picked New friendships without the excluded intention can still appear if your other settings align.

The same situation can come up in Dating. Two people can both want a long-term relationship and have different views on casual connections. Making exclusions explicit lets each person decide what to do with that difference before sending or receiving a request.

## Decide what belongs in each field

Think about the kind of interaction you want to have. A **Must have** is a condition you need someone to meet before you’d consider connecting. A **Not for me** is something you want to rule out even when the rest of the profile looks relevant. There’s also room to leave a setting alone when you’re open to either outcome.

The example above illustrates how specific those decisions can be. Suppose Priya picks **New friendships** and leaves **Expanding my social circle** unselected. Priya passes the two intentions checks in your example. Whether you actually see each other still depends on your other preferences and hers. Suppose Alex picks only **Expanding my social circle**. Alex doesn’t meet your requirement. Morgan, who picked both, meets one condition and hits the exclusion. Seeing the three side by side gives you a way to predict what Explore will do before you change a setting.

The wording matters because two members can use the same phrase differently. To one person, “expanding my social circle” might mean joining larger social gatherings. To someone else, it could mean making one or two friends. If a phrase feels unclear, that’s worth raising in the beta. The feature can follow the rule exactly and still produce a result that seems surprising if the label meant something else to you.

## Use the mode that fits the connection

You might want to make friends and go on dates at different times. Separate modes give you a way to express those intentions in the relevant context, with choices about what you share in each. If you’ve blocked someone, changing modes does not give them another way to reach you.

The labels matter as much as the filter logic. If you try Explore in a future beta wave and someone appears or disappears in a way you didn’t expect, tell us which setting you changed and what you thought it would do. That’s enough for us to look into it.

## If Explore feels too narrow

Start with the mode you’re in, then look at the requirements you selected. Ask which conditions are essential for the connection you want. If one was more of a preference, try leaving it open and see what changes. Keep any boundary that’s important to you. An exclusion is reciprocal, so it affects who can see you as well as who you see. When giving feedback, name the mode and the filter you changed. That gives us a concrete starting point for checking what happened.


[See the Explore filters in the November progress update](/news/meet-up-in-the-chat/) or [share product feedback](/contact/?topic=feedback).
