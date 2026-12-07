---
title: I removed the revenue leak calculator from Kaivex
date: 2026-12-07
number: 5
excerpt: >-
  The first calculator produced a large, alarming estimate. I replaced it with a profit simulator built around a store owner's own numbers.
tags:
  - Kaivex
  - websites
  - product decisions
cover: /uploads/lab-note-kaivex-simulator.svg
coverAlt: Cover graphic reading I removed the scary number.
draft: false
---
The first version of the Kaivex site had a revenue leak calculator. It produced a large number meant to show how much money a store might be losing.

I removed it because the number looked more certain than it was. A store owner would see a dramatic estimate, but the page had not learned enough about the business to make the figure useful. I did not want an alarming number to do the work of an explanation.

The replacement is a profit simulator. The owner enters ad spend, cost per click, conversion rate, order value, and margin. The tool shows whether the current numbers point to profit, break-even, or a loss. It also shows where each $100 in sales goes and which input change would have the largest effect on profit under those numbers.

The arithmetic is visible in the questions it asks. The page says the result is an illustration based on the numbers entered. It does not forecast sales or promise an outcome. A person can change one input and see why the answer moves.

![The Kaivex profit simulator showing its break-even gauge and suggested input to test.](/work/kaivex/simulator.webp)

*The simulator gives the owner a way to test assumptions, rather than a claim about future revenue.*

This changed the role of the page. The old calculator tried to create urgency. The new one helps someone inspect a decision. If the numbers show that higher ad spend would deepen a loss, the honest answer is to fix the economics first.

I also removed unsourced headline figures elsewhere on the site. There are no client results in the Kaivex case study yet, so I do not fill the space with invented proof.

The next test needs real visitors. I want to see where people stop in the simulator and whether the result helps them ask a better question about their store. Until then, the useful result is a tool whose limits are plain on the page.
