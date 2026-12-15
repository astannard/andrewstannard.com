---
title: What is an MVP in the age of AI?
titleLines: ["What is an MVP", "in the age of AI?"]
date: 2026-12-11
category: Product
summary: Features are cheap now. So what does "minimal" mean, and how do you know when to stop building and ship?
---

For fifteen years the M in MVP had a handy enforcer: building was expensive. You kept the feature list short because every feature cost an engineer a fortnight. Discipline came free with the budget.

AI fired the enforcer. You can describe a feature in a sentence and have it working before your coffee's cold. Sign-in, billing, export, dark mode, an admin panel. All of it, by Friday.

So here's the question I keep getting asked, and keep asking myself: if features are cheap, does "minimal" still mean anything? Should we ship more? Or is the spare, slightly embarrassing first release still the right call?

My answer: still spare. But for a different reason than before, and with a few exceptions that matter.

## Minimal was never about cost

Go back to the original idea. An MVP is the smallest thing that lets you learn something real from real people. The point was always the learning. Cost was just the thing that happened to keep it small.

Take cost away and you find out who understood that. Most of the "MVPs" I've seen this year have eleven settings toggles and no users. Nobody planned that. They built features because they could, and each one felt free.

> The constraint used to be "can we build it?" Now it's "should we?" Only one of those had a natural brake.

## Features aren't cheap. Writing them is.

Writing the code was always the smallest part of what a feature costs. It's just the part that showed up on the invoice.

| Got cheap | Still expensive |
|---|---|
| Writing the feature | Explaining it to a new user |
| Building the screen | The noise it adds to your results |
| A second version | Supporting it, securing it, keeping it working |
| Generating ten ideas | Removing one once someone depends on it |

Look at the right-hand column. None of that went down. Some of it went up, because now there's more of everything.

## Why spare still wins: signal

This is the bit that changed my thinking. A first release isn't a product. It's an experiment. And every feature you add is another variable in that experiment.

Ship one feature and someone leaves, you know roughly why. Ship twelve and someone leaves, you know nothing. Was it the core idea? The onboarding? The setting they couldn't find? The thing you added on Tuesday because it only took ten minutes?

Every extra feature makes your results harder to read. When building was slow, you only paid that price in time. Now you pay it in confusion, and confusion is worse, because it feels like data.

> Minimal doesn't mean small. It means you can still tell what's working.

## When more features *are* the right call

I don't think "fewer is always better" survives contact with cheap features. There are two places I'll now happily add more than I used to.

**The boring stuff users expect.** Password reset. Export. A working mobile layout. Leaving these out used to be a sensible trade. Now it just adds noise in the other direction: people bounce for reasons that have nothing to do with your idea. If it's table stakes and it's cheap, include it. You're not testing whether people like password reset.

**Variants, not depth.** Cheap features are brilliant for building three rough versions of the core idea instead of one polished one. Put each in front of a handful of people. Keep the one that gets a real reaction. Kill the other two, and actually kill them.

So the rule I use now: **spend cheap features on breadth across experiments, not depth inside one.** One sharp core, the boring essentials, nothing clever on top.

## How to know when to stop building

This is the hard bit, because nothing stops you any more. There's always one more feature that would only take an hour. The pull to keep going is stronger than ever, and it feels productive.

The best warning sign I've found is simple: **if you're building faster than you're learning, stop.** If you've shipped five features this week and spoken to nobody, you're not making progress. You're hiding.

Other signs it's time to ship:

- Someone could use the core thing from start to finish without you there.
- You're adding features to answer questions you haven't asked a user yet.
- You catch yourself saying "it'll be ready once…" for the third time.
- The newest feature was added because it was easy, not because someone asked for it.

## Testing for market fit, not just usage

Shipping is only half of it. You need to know what "working" looks like before you look at the numbers, or you'll talk yourself into whatever they say.

Before it goes out, I write down three things:

1. **The one behaviour that would prove it.** Not sign-ups. Something like "comes back without being reminded" or "uses it for the real job, not a test".
2. **The bar.** How many people, doing that, in what time. A common benchmark is Sean Ellis's: if at least 40% of real users would be "very disappointed" to lose it, you're onto something.
3. **The deadline.** How long I'll run it before I call it. Usually a few weeks, not a few months.

Then the signals I actually trust: people come back on their own, they complain when it breaks, they ask what it'll cost, and they tell someone else about it without being asked. Compliments don't count. Neither do people who signed up because you asked nicely.

If it doesn't hit the bar, that's the useful result. You change the core idea, not the feature count. Adding features to a product nobody needs just gives you a bigger product nobody needs.

## My working definition

An MVP in the age of AI is **the fewest features that let real people judge your core idea fairly, shipped the moment you can tell what's working.**

The building is the easy bit now. All the discipline has to go into what you leave out, and when you stop.

## The checklist I use

```
[ ] Can I write the core idea in one sentence?
[ ] Does every feature help someone judge that idea?
[ ] Are the boring essentials in, so nobody leaves for the wrong reason?
[ ] Is anything here only because it was easy to build?
[ ] Have I written down what "working" looks like, and by when?
[ ] Am I building faster than I'm learning?
```

If the last box is ticked, close the editor and go and talk to someone.
