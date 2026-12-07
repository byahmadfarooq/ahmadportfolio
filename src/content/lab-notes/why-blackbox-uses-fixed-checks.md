---
title: Why I kept AI out of Blackbox's score
date: 2026-12-07
number: 4
excerpt: >-
  Blackbox uses 29 fixed checks across five areas. The score repeats for the same page, and uncertain checks do not count as failures.
tags:
  - Blackbox
  - product design
  - websites
cover: /uploads/lab-note-blackbox-score.svg
coverAlt: Cover graphic reading 29 fixed checks. One repeatable score.
draft: false
---
I built [Blackbox](/work/blackbox) to answer a practical question: what should someone fix on a landing page first?

A score is useful only if a person understands where it came from. I did not want the number to change because an AI model phrased an opinion differently on a second run. So Blackbox scores a page with 29 fixed checks across five areas. Each check explains what it found. The report ranks the fixes by the points each one would add.

That constraint forced another decision. When the page code does not confirm a detail, Blackbox marks the check “not confirmed.” It does not call uncertainty a failure. If too little of a page is available to inspect, the report says the check was partial.

The same rule applies to the limits of the product. Blackbox reads page code. It does not judge whether the visual design suits a brand or whether an offer fits a market. I would rather show the boundary than let a clean number imply more knowledge than the tool has.

![A Blackbox report with a score and ranked fixes for a sample website.](/work/blackbox/report-top.webp)

*The report image uses a sample website. The fixes point to specific checks.*

AI still has a place in explaining a finding or helping someone think through a change. It does not decide the score. The score comes from rules a developer can inspect and repeat.

This makes the report less theatrical. It also makes the next step clearer. A visitor sees the issue, the reason it matters, and the change to make. They can share the report or hand the fix list to the person editing the site.

Blackbox is live and free. I have not added usage results to its case study because I do not have figures to show there yet. For now, the product claim is narrower: a repeatable check with an honest account of what it did and did not inspect. Read [why I mark some checks as unconfirmed](/lab-notes/blackbox-unconfirmed-checks) for the rule behind those cases.
