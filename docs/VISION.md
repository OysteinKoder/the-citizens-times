# The Citizen Times — Vision & Algorithm

## What this is

The Citizen Times is a news platform that aims to **democratise news**. Think of it as
"YouTube for written news": anyone — an independent journalist or a news organisation —
can publish, and readers subscribe to the sources they care about. No gatekeepers,
no gatekeeping: the people who decide what you read are you, not an editorial board
and not an engagement-optimising black box.

## The core idea: the algorithm belongs to the user

Most news and social platforms run algorithms whose only goal is to maximise time on
the platform. That optimises for clicks while quietly shaping what society reads.
Citizen Times takes the opposite stance:

1. **The algorithm is transparent.** How your feed is built is simple enough to explain
   and understand, and it is documented — not hidden behind a black box.
2. **The algorithm is yours.** You can see what topics your feed is weighted towards
   and change that weighting yourself, in a simple UI. If you want more local news,
   less politics, more science — you turn the dials.
3. **We never track read time.** No dwell-time optimisation, no engagement metrics
   driving your feed. The goal is to deliver what you _consciously_ want, not to
   exploit your unconsciousness for retention.

The test for any future feature: does it give the user more control or more clarity?
If not, it doesn't belong.

## The algorithm (v1: point-based)

The current, deliberately simple design:

- Every article has **keywords**.
- When you click an article, its keywords add **points** to your profile.
- Reading a lot on one topic means the same keywords keep adding points, so stories
  on that topic rank higher in your feed.
- The user gets a UI to view and adjust how each topic is weighted.

This is the starting point. Known open questions (to be figured out later, not solved
here): keyword gaming, echo chambers, how points decay over time. The point is that a
simple system exists first, and it is always the user's to inspect and adjust.

## News categories

The platform has news categories, including **humor/satire**, which is a permanent,
real category of the site. (The humor articles currently in the app are the founder's
playful placeholders — the category stays; Citizen Times itself will be a real news
site.)

## Current status

Plainly: this is an early-stage prototype.

- The frontend works (Preact + Vite, deployed on Netlify), with Supabase wired in for
  posts and user settings.
- The news and ads shown in the app are **mock data**. A real backend for news feed,
  subscriptions and the algorithm is planned, not built yet.

## For contributors

Non-negotiables that any code must respect:

- No read-time tracking or engagement-optimisation hooks, ever.
- Any ranking change must stay explainable to a user and remain adjustable by them.
- Prefer the simplest algorithm change; transparency beats sophistication here.
