# Project memory

## Product intent & audience

- **Minchi Business** (Minchi HQ): connected SaaS workspace to organize, maintain, review, understand, and share business information; tagline "Business. Refreshed."
- Core modules with confirmed real-product scope:
  - **Home/Dashboard**, **Reports**, **Docs** (as before).
  - **Records** = business transactions (POS sales, card payments, purchases) with amounts, categories, statuses (Posted, Pending, Needs info).
  - **Match** = bank-statement reconciliation with matched/unmatched counts, flags for unknown debits and amount differences.
  - **Accounts** = account types (Business bank, Petty cash, Mobile wallet, etc.) as selectable cards with money in/out transaction lists.
  - Plus Minchi AI as intelligence layer (document reading/extraction, classification, matching assistance, gap detection, summaries — verified capabilities only).
- Homepage now frames a four-action customer journey: Upload Documents → Check Accounts → **Explore Insights** (understand performance/trends/opportunities across the whole business, not just financials) → **Ask Minchi** (conversational interface to business information in the HQ).
- Positioning: adapts to how businesses already work; coexists with existing systems/professionals; not a consultancy, not a generic dashboard or chatbot.
- Audience: growing SMBs; secondary: external professionals (accountants etc.) receiving shared information.

## Brand personality & voice

- Practical, connected, empowering; premium-modern SaaS tone.
- Captions emphasize benefit clarity ("See Beyond the Numbers", "Your Business Has Answers. Just Ask.", "Less searching. More understanding.").
- Honest framing: all mockup/visual data clearly illustrative; no fabricated AI capabilities, predictive accuracy, automated recommendations, or integrations.

## Visual design & UX direction

- Homepage (Vite + React + Tailwind): hero with dashboard illustration + floating module previews, trusted-logos marquee, benefit cards, module showcases, "Your business. Your way." dark panel, four-step How It Works, Minchi AI panel, final CTA.
- Section order: Hero → Document Collection → Check Accounts → Explore Insights → Ask Minchi → existing subsequent sections.
- **Explore Insights**: two-column, tinted background; insights panel with income across business areas, income-vs-expense trends (6 months), per-area performance bars, observation/alert cards; owner-understandable, not a BI tool.
- **Ask Minchi**: white background for distinct identity; conversational UI with clear Minchi identity, sample Q&A grounded in "information available in MinchiHQ", five suggested-question chips, message input; simple/friendly/professional, not generic chatbot landing page.
- Product illustration system: shared primitives (sidebar/nav, tables/cards/charts, subtle borders/shadows, brand tokens) so all mockups read as one app; reusable `Reveal` and `Seo` components.
- Design tokens: white dominant, navy #15162A text, orange #FF5C1A + yellow #FFCB01 gradient used sparingly, generous whitespace, restrained card styling.
- Responsive: two-column desktop, stacked mobile, no horizontal overflow.
- Avoid: generic stock cards, robots/futuristic AI imagery, glow effects, text-heavy sections.

## Decisions, constraints & rationale

- Module copy/illustrations corrected to real product concepts (Records=transactions, Match=bank reconciliation, Accounts=account types) — user-supplied definitions are authoritative.
- New sections added immediately after Check Accounts without redesigning existing sections; hero, Document Collection, Check Accounts untouched; navbar, footer, routing, other pages, backend, DB, auth untouched.
- CTAs route to existing pages: "Explore MinchiHQ" → How It Works; "Meet Minchi" → Minchi AI page.
- Illustrations are components (no real screenshots available) reusing the design system.
- Build and type check pass. No deployment without explicit authorization.

## Open questions & assumptions

- Whether real product screenshots can replace component-based mockups later.
- Full Accounts feature surface (beyond balance/summary where supported) still to be confirmed.
- Insights scope beyond the illustrative panel (exact metrics, areas, alerts) not yet confirmed against the real product.
- No authentication requirements surfaced in this project so far.