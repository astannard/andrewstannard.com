---
title: What is an MVP in the age of AI?
titleLines: ["What is an MVP", "in the age of AI?"]
date: 2026-12-11
category: Product
summary: Building got cheap. Learning didn't. The M in MVP was never about the code.
---

I've lost count of the "MVPs" I've been shown this year that had sign-in, billing, dark mode, an onboarding tour, a settings page with eleven toggles, and no users.

Nobody built those on purpose. They built them because they could. You describe a screen, an agent writes it, it works first time, so you describe another one. A weekend later you've got something that looks like a Series A product and has the evidence base of a horoscope.

That's not an MVP. That's a very fast way to avoid finding out whether you're wrong.

## The M was never about code

Go back to the original idea. A minimum viable product is the smallest thing that lets you learn something real from real people with the least effort. The point was the learning. The product was just the experiment you had to run to get it.

For fifteen years, "minimum" had a handy enforcer: building was expensive. You kept the scope small because engineers cost money and every feature took weeks. Discipline came free with the budget.

AI fired the enforcer. Code is close to free now, so the scope creeps until something else stops it, and usually nothing does.

> The constraint used to be "can we build it?" Now it's "should we?" Only one of those had a natural brake.

## What got cheap, and what didn't

| Got cheap | Still expensive |
|---|---|
| Writing code | Knowing which question you're asking |
| Screens and polish | A stranger's attention |
| Prototypes and clones | Trust |
| A second and third version | Distribution |
| Reading the docs | Living with what you shipped |

Everything on the left is building. Everything on the right is learning, selling, and owning. The bottleneck didn't disappear, it moved across the table.

So when someone tells me AI means you don't need an MVP any more, I half agree. You don't need to *minimise build effort* any more. You absolutely still need to minimise the size of the question.

## The V went up

Here's the bit people miss. When anyone can produce a slick, working app in an afternoon, slick and working stop being signals. They're table stakes. Your users have seen a hundred polished things this month, and most of them were rubbish underneath.

That doesn't contradict [shipping the ugly version first](/writing/ship-the-ugly-version-first/). If anything it strengthens it. Polish used to say "someone cared about this". Now it says "someone had a subscription". The ugly version is more honest, and honest is what gets you real reactions.

What "viable" means now is mostly about trust:

- Does it do the one thing it claims, every time?
- Does it fail in a way a person can see and recover from?
- Would I be comfortable if it touched my data?

If the answer to any of those is no, it isn't viable, however good it looks.

## If the product *is* AI, the MVP is the failure cases

This is where I've changed my mind the most. For an AI feature, the demo is the happy path. Every demo works. The MVP is everything else.

The smallest useful version of an AI product isn't a chat box with a clever prompt. It's that chat box plus fifty of the ugliest, weirdest, most hostile real inputs you can find, and an honest record of what it did with them. That list of inputs, your evals, is the most valuable thing you'll build in month one. It's the bit that tells you whether you have a product or a party trick.

So the question I ask now isn't "does it work?" It's "how does it behave when it's wrong, and does the user find out before it hurts them?"

<p class="note">If you can't describe your product's worst plausible answer, you haven't tested it yet. You've demoed it.</p>

## Build three, kill two

The genuinely good news is that throwing work away got cheap too. That changes the shape of an MVP more than anything else.

You used to pick one bet because you could only afford one. Now you can build three rough versions of the same idea, put each in front of a handful of people, and keep the one that gets a real reaction. The other two cost you a couple of evenings, not a quarter.

The catch is you have to actually kill them. Cheap code still turns into expensive code the moment someone depends on it. Every feature you keep is support, security and attention you'll be paying for long after the prompt that wrote it is forgotten.

> AI made it cheap to build things. It did nothing to make it cheap to own them.

## My working definition

An MVP in the age of AI is **the smallest experiment that answers your riskiest question with real people, built to be thrown away.**

Not the smallest product. The smallest *question*. The build is now the easy part, so all the discipline has to go into what you're trying to find out and how you'll know.

## The checklist I use now

```
[ ] Can I write the riskiest assumption in one sentence?
[ ] Will this put it in front of real people this week?
[ ] Do I know what result would make me stop?
[ ] Is anything here only because it was easy to generate?
[ ] If it's AI: have I seen it be wrong, on purpose?
[ ] Am I ready to delete this if the answer is no?
```

If you can't tick the third box, you're not running an experiment. You're just building, and building was never the hard part.
