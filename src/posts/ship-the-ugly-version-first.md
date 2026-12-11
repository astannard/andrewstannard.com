---
title: Ship the ugly version first
titleLines: ["Ship the ugly", "version first"]
date: 2026-11-28
category: Approach
summary: Polish is a tax you pay before you know what's worth taxing.
placeholder: true
---

Every product I've been proud of started life looking embarrassing. Every product I've regretted started with a Figma file so beautiful nobody dared question it.

That isn't a coincidence. When something looks finished, people react to the finish. When it looks rough, they react to the idea, and the idea is the only thing you actually need feedback on in week one.

## Polish is a tax

Every hour of polish is a bet that you're building the right thing. Early on, you don't know that yet, so you're paying tax on income you haven't earned.

<figure class="full wrap">
<canvas data-art="chart" data-cell="110" role="img" aria-label="Chart: what you learn rises fast early on, while how shiny it is rises late."></canvas>
<figcaption>Learning comes early, shine comes late. Ship at the dashed line.</figcaption>
</figure>

So I've got a rule for the first release: if it works, and it's honest about what it doesn't do yet, it goes out.

> If nobody is embarrassed, you shipped too late.

## What "ugly" is allowed to mean

- Default fonts, no illustrations, copy written in ten minutes.
- Manual steps behind the scenes that look automatic from the front.
- One happy path. Everything else says "not yet" and asks for an email.

What it's not allowed to mean: broken, slow, or losing someone's data. Ugly is fine. Untrustworthy isn't.

<p class="note">Margin note: the manual step for Ledgerline was me, at 11pm, copying rows into a spreadsheet. It lasted four months.</p>

## A checklist I actually use

```
[ ] Does the main thing work end to end?
[ ] Can a user tell what's missing?
[ ] Can they tell me what's missing?
[ ] Would losing their data be possible? (must be no)
[ ] Am I delaying because of a real risk or because it's ugly?
```

If the last box is the only one stopping you, ship it.
