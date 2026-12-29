---
title: What makes a document assistant worth trusting
topic: AI engineering
summary: Getting a model to answer from your documents is the easy part. Getting people to rely on it takes four more things.
date: 2026-12-29
draft: true
---

Connecting a language model to a folder of documents takes an afternoon. You split the files into pieces, store them so they can be searched by meaning, and hand the best matches to the model with the question. The first demo usually looks great.

Then real people start using it, and the question changes from "can it answer?" to "can I believe the answer?". Four things make the difference.

## Show where the answer came from

An answer without a source asks the reader for faith. An answer with a link to the exact passage lets them check it in a few seconds. Sources also help the team that runs the assistant: when an answer is wrong, you can see whether the search found the wrong text or the model misread the right one. Those are different problems with different fixes.

## Let it say "I don't know"

A model will fill a gap with something that sounds right. If the search finds nothing relevant, the assistant should say so and point to a person who can help. People forgive a missing answer. They don't forgive a confident wrong one.

## Test it like software

Write down real questions with the answers you expect, and run them after every change to the prompt, the model or the documents. Keep two scores apart:

- **Search:** was the right passage among the results?
- **Answer:** did the reply match what the passage says?

Without this, every improvement is a guess.

## Respect who is asking

If a person can't open a document, the assistant shouldn't quote it to them. Apply the permission check during the search, before the model sees any text. Asking the model to keep a secret is not access control.

## Where to start

Pick one team and one set of documents that is well looked after. Collect thirty questions people really ask. Get those right, with sources, before adding anything else.
