---
title: Why Blackbox marks landing page checks as unconfirmed
date: 2026-12-07
number: 6
excerpt: >-
  A landing page audit should show what it could not verify. Blackbox marks uncertain checks instead of treating missing evidence as a failure.
tags:
  - Blackbox
  - landing page audit
  - product design
cover: /uploads/lab-note-blackbox-unknown.svg
coverAlt: Graphic showing checked, unconfirmed, and partial landing page results
draft: false
---
A landing page checker reads what the page gives it. Sometimes that is enough to verify a condition. Sometimes a script blocks access, a detail lives outside the page code, or the check has too little evidence.

I did not want Blackbox to turn those unknowns into failures. It marks an uncertain item “not confirmed.” If too little of the page is available, it labels the report as partial. The score covers the checks it can actually run.

## Why the label matters

A false failure sends someone to fix a problem the tool never proved exists. A confident score on a partial page creates the opposite problem: it makes the audit look complete. Both outcomes cost the reader time.

Blackbox uses 29 fixed checks across five areas. The same page gets the same score under the same conditions. Each finding shows what the tool observed and ranks the available fixes by points. I explained the scoring choice in [my note on fixed checks](/lab-notes/why-blackbox-uses-fixed-checks).

![A sample Blackbox report with its score and ranked fixes.](/work/blackbox/report-top.webp)

*The image shows a sample website. A report should distinguish a confirmed finding from an unknown.*

The limit goes beyond missing code. Blackbox does not know whether a visual design feels right for a brand or whether the offer fits its market. I describe those limits in the [Blackbox case study](/work/blackbox) because a visitor should know what a check means before acting on it.

I want the next version to make uncertainty even easier to spot: which checks ran, which did not, and why. The useful output is a fix someone trusts enough to inspect, not a score that hides its blind spots.
