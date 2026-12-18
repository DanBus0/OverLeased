---
title: Mobile-only polish pass
status: done
priority: high
type: chore
tags: [mobile, checkout, get-started, homepage, footer]
created_by: agent
created_at: 2026-12-18T00:55:00Z
position: 1
---
## Notes
All changes below apply ONLY to mobile (<768px). Desktop layout must remain unchanged, except item 10 (wording change applies to both mobile and desktop) and item 7 is mobile-only font size.

## Checklist
- [x] Checkout page mobile: show Payment Information card above Order Summary; collapse Order Summary into tappable "View order details ($39.00) ▾" row that expands; Pay button visible without much scrolling
- [x] Get Started Step 1 mobile: 2-column pairs (Year|Make, Model|Trim, Current Mileage|ZIP Code); keep Vehicle Condition, What's Your Goal?, First Name, Email full width; keep field order
- [x] Hide large footer on mobile on /get-started, step 2, and /checkout; replace with one small line "© 2026 OverLeased · Privacy Policy · Terms"; keep full footer on homepage
- [x] Step 2 page mobile: make "Get My Guide - $39" button sticky at bottom of screen; keep Back link in place
- [x] Homepage "Most Common Questions" cards mobile: 2x2 grid instead of stacked, reduced padding so section is ~half current height
- [x] Homepage "What's Included in the Guide" mobile: reduce vertical padding between three items by about half
- [x] Homepage Hero mobile: slightly reduce font size of "Your car may be worth more than you owe. Find out how to get out early."
- [x] "How Your Guide Works" title fits on one line on mobile
- [x] FAQ section: "within" wraps to second line of "...respond within one business day." on mobile
- [x] Change "Find out in 60 seconds." to "Find out how to get out early." on its own line, both mobile and desktop

## Acceptance
- Checkout, get-started, and step-2 pages show the condensed footer line on mobile; homepage keeps full footer.
- Step 2 button stays visible while scrolling on mobile.
- Order summary on checkout collapses by default on mobile with payment form shown first.