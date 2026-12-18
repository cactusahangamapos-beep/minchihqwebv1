# Project memory

## Product intent & audience

- **Minchi Business** (Minchi HQ): connected SaaS workspace to organize, maintain, review, understand, and share business information; tagline "Business. Refreshed."
- Core modules with confirmed real-product scope:
  - **Home/Dashboard**, **Reports**, **Docs**.
  - **Records** = business transactions (POS sales, card payments, purchases) with amounts, categories, statuses (Posted, Pending, Needs info).
  - **Match** = bank-statement reconciliation with matched/unmatched counts, flags for unknown debits and amount differences.
  - **Accounts** = account types (Business bank, Petty cash, Mobile wallet, etc.) as selectable cards with money in/out transaction lists.
  - Plus Minchi AI as intelligence layer (document reading/extraction, classification, matching assistance, gap detection, summaries — verified capabilities only).
- Homepage frames a four-action journey: Upload Documents → Check Accounts → Explore Insights (business-wide performance/trends/opportunities, not just financials) → Ask Minchi (conversational access to info in the HQ).
- Positioning: adapts to how businesses already work; coexists with existing systems/professionals; not a consultancy, generic dashboard, or chatbot.
- Audience: growing SMBs; secondary: external professionals (accountants etc.) receiving shared information.

## Brand personality & voice

- Practical, connected, empowering; premium-modern SaaS tone.
- Captions emphasize benefit clarity ("See Beyond the Numbers", "Your Business Has Answers. Just Ask.", "Less searching. More understanding.").
- Honest framing: mockup data clearly illustrative; no fabricated AI capabilities, predictions, automated recommendations, or integrations.

## Visual design & UX direction

- Homepage (Vite + React + Tailwind): hero with dashboard illustration + floating module previews, trusted-logos marquee, benefit cards, module showcases, "Your business. Your way." dark panel, four-step How It Works, Minchi AI panel, final CTA.
- Section order: Hero → Document Collection → Check Accounts → Explore Insights → Ask Minchi → subsequent sections.
- **Explore Insights**: two-column, tinted background; insights panel with income across business areas, income-vs-expense trends (6 months), per-area performance bars, observation/alert cards; owner-understandable, not a BI tool.
- **Ask Minchi**: white background for distinct identity; conversational UI, sample Q&A grounded in "information available in MinchiHQ", five suggested-question chips, message input.
- Illustration system: shared primitives (sidebar/nav, tables/cards/charts, subtle borders/shadows, brand tokens); reusable `Reveal` and `Seo` components.
- **Homepage graphics are animated and loop** (user-directed):
  - Hero: floating badge and MinchiHQ chip gently drift; phone mockup floats (continuous by design, unchanged).
  - Insights panel: replays full sequence every ~7s — total counts up from zero, monthly bars grow, per-area bars fill.
  - Ask Minchi: conversation replays every ~6s — question appears, answer follows, chips and input fade in one by one.
  - Loops pause when the panel is offscreen; all animations disabled under `prefers-reduced-motion`.
- Design tokens: white dominant, navy #15162A text, orange #FF5C1A + yellow #FFCB01 gradient used sparingly, generous whitespace, restrained card styling.
- Responsive: two-column desktop, stacked mobile, no horizontal overflow.
- Avoid: generic stock cards, robots/futuristic AI imagery, glow effects, text-heavy sections.

## Decisions, constraints & rationale

- Module copy/illustrations corrected to real product concepts (Records=transactions, Match=bank reconciliation, Accounts=account types) — user-supplied definitions are authoritative.
- New homepage sections added after Check Accounts without redesigning existing ones; hero, Document Collection, Check Accounts content untouched; navbar, footer, routing structure, backend, DB, auth untouched (animations added on top without layout changes).
- **APIs page route changed from `/solutions/apis` to `/apis`** — all links (navbar, footer, homepage, cross-links), the page's SEO/breadcrumb data, and sitemap updated.
- CTAs route to existing pages: "Explore MinchiHQ" → How It Works; "Meet Minchi" → Minchi AI page.
- Illustrations are components (no real screenshots) reusing the design system.
- Insights and Ask Minchi animations converted from play-once to repeating loops per user request; hero drift intentionally left continuous.
- Build and type check pass; no deployment without explicit authorization.

## Open questions & assumptions

- Whether real product screenshots can replace component-based mockups later.
- Full Accounts feature surface (beyond balance/summary where supported) to be confirmed.
- Insights scope beyond the illustrative panel (exact metrics, areas, alerts) not yet confirmed against the real product.
- Exact loop intervals (~7s insights, ~6s chat) not yet validated with the user; may need tuning.
- No authentication requirements surfaced in this project so far.