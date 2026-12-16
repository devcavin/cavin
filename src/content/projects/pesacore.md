---
title: Pesacore
summary: A transaction backend with double-entry ledger accounting for deposits, withdrawals and peer-to-peer transfers.
highlights:
  - ACID transfers; failed attempts kept in the audit trail on purpose, for reconciliation
  - One error format across every endpoint
stack: [Kotlin, Spring Boot, PostgreSQL, Docker]
status: stable
featured: true
order: 1
links:
  code: https://github.com/devcavin/pesa-core
caseStudy: false
---

## The problem

Moving money has two hard rules: balances must never end up inconsistent, and every attempt, including the ones that fail, needs a record someone can reconcile later.

[Your words: what made you want to build this.]

## What I built

- Deposits, withdrawals and peer-to-peer transfers recorded as double-entry ledger postings
- Each transfer runs as one ACID transaction
- Failed transactions are deliberately not rolled out of history: they are kept in the audit trail for reconciliation and review
- One consistent JSON error format, with controller, service and repository layers kept separate

## A decision worth explaining

[Your words: why failed transactions are persisted instead of disappearing with a rollback, and what that choice cost you.]

## What I'd do differently

[Your words: one or two honest changes you would make now, and why.]
