---
title: Kai
tag: Internal platform
description: A local assistant that finds leads, drafts outreach and keeps follow-ups on track. Nothing is sent until a person approves it.
problem: In a small agency one person finds prospects, writes the emails, sends them without damaging the domain, reads the replies and remembers who to chase. Each job is small. Together they take the week.
built: One assistant with one dashboard, on a PC and a phone. It finds people and companies worth contacting, drafts the message, and lists what needs a decision today. A person approves every email.
result: The day starts with a short list instead of an inbox, drafts are quick to review, and open prospects carry a next step and a date. I have not measured reply rates, so I make no claim about them.
stack: Python, SQLite, SMTP and IMAP, Slack
hero: /work/kai/home.webp
heroAlt: The Kai home screen with the list of things that need a decision today, shown with sample data
order: 1
---

Every screen and the recording on this page use sample data. The names, companies, email addresses and numbers are invented.

## The whole flow in 90 seconds

<figure>
  <video controls muted playsinline preload="metadata" poster="/work/kai/poster.webp">
    <source src="/work/kai/walkthrough.mp4" type="video/mp4" />
  </video>
  <figcaption>From the morning list to an approved email and the weekly review. No sound.</figcaption>
</figure>

## Find who to talk to

Kai looks in two places. The first is people already asking for help in public posts and keyword alerts. It rates each post and drafts a reply, which I post myself.

<figure>
  <img src="/work/kai/find-people.webp" alt="Posts from people asking for help, each with a rating and a drafted reply" loading="lazy" />
  <figcaption>People asking. Kai never posts anything.</figcaption>
</figure>

The second is companies that fit the offer, found in public sources. Each one comes with the reason it was picked. Nothing happens to it until I accept it.

<figure>
  <img src="/work/kai/find-companies.webp" alt="Companies found by Kai, each with a fit rating and the reason it was picked" loading="lazy" />
  <figcaption>Companies. Accept or skip, one at a time.</figcaption>
</figure>

## Write and send

Accepted leads join one pipeline, from new to won.

<figure>
  <img src="/work/kai/pipeline.webp" alt="Outreach numbers and the pipeline from new to won" loading="lazy" />
  <figcaption>The pipeline for one offer.</figcaption>
</figure>

Kai drafts the emails and follow-ups. I read each one, edit it if needed, and approve it.

<figure>
  <img src="/work/kai/drafts.webp" alt="Drafted emails waiting for approval, with approve, save and reject buttons" loading="lazy" />
  <figcaption>Drafts wait here until a person presses Approve.</figcaption>
</figure>

Replies from every connected mailbox arrive as conversations.

<figure>
  <img src="/work/kai/inbox.webp" alt="An inbox of replies with one conversation open and a reply box" loading="lazy" />
  <figcaption>The inbox, sorted by what needs a reply.</figcaption>
</figure>

## Follow through

Every open prospect has a next step and a date. If either is missing or late, it shows up on the morning list.

<figure>
  <img src="/work/kai/follow-through.webp" alt="Cards for open prospects, each with a next step and a date" loading="lazy" />
  <figcaption>Next steps.</figcaption>
</figure>

A weekly review compares what was sent with what got a reply, and suggests what to change.

<figure>
  <img src="/work/kai/weekly.webp" alt="A weekly review with counts, suggestions and one change for next week" loading="lazy" />
  <figcaption>The weekly review.</figcaption>
</figure>

## On a phone

<div class="phones">
  <figure><img src="/work/kai/phone-home.webp" alt="The Kai home screen on a phone" loading="lazy" /><figcaption>Today</figcaption></figure>
  <figure><img src="/work/kai/phone-find.webp" alt="People asking for help, on a phone" loading="lazy" /><figcaption>Find leads</figcaption></figure>
  <figure><img src="/work/kai/phone-follow.webp" alt="Next steps on a phone" loading="lazy" /><figcaption>Follow through</figcaption></figure>
</div>

## How you stay in control

- Every email needs approval. Edit the text and it needs approving again.
- The chat can write and queue work. It cannot approve, send or delete.
- Sending has a daily limit per mailbox, a random gap between emails, and stops itself if too many bounce.
- Public posts are answered by hand. Kai only drafts.
- One button pauses everything.
- The database stays on your own computer and passwords are kept encrypted. Writing and rating use a cloud AI model, so that text does leave the machine.

Kai is written in Python with SQLite and no web framework.
