# Project memory

## Product intent & audience

- **Minchi Business** (Minchi HQ): connected SaaS workspace to organize, maintain, review, understand, and share business information; tagline "Business. Refreshed."
- Core modules with confirmed real-product scope:
  - **Home/Dashboard**, **Reports**, **Docs** (as before).
  - **Records** = business transactions (POS sales, card payments, purchases) with amounts, categories (Sales/Purchases), statuses (Posted, Pending, Needs info).
  - **Match** = bank-statement reconciliation: statement lines matched against transactions, matched/unmatched counts, flags for unknown debits and amount differences.
  - **Accounts** = account types (Business bank, Petty cash, Mobile wallet, etc.) as selectable account cards, each with a money in/out transaction list.
  - Plus Minchi AI as intelligence layer (document reading/extraction, classification, matching assistance, gap detection, summaries — verified capabilities only).
- Positioning: adapts to how businesses already work; coexists with existing systems/professionals; not a consultancy service.
- Audience: growing SMBs; secondary: external professionals (accountants etc.) who receive shared information.

## Brand personality & voice

- Practical, connected, empowering; premium-modern SaaS tone.
- Captions emphasize benefit clarity ("See what matters at a glance", "Reconcile your bank statements", etc.).
- Honest framing: mockup data must be clearly illustrative sample data; no fabricated results or unverified features.

## Visual design & UX direction

- Homepage (Vite + React + Tailwind) as premium SaaS showcase: hero with dashboard illustration + floating module previews, trusted-logos marquee, six benefit cards "Why businesses choose Minchi", alternating module showcase, "Your business. Your way." dark panel, four-step How It Works (horizontal desktop / vertical mobile), Minchi AI panel, final CTA.
- Product illustration system: shared primitives (consistent sidebar/nav, realistic tables/cards/lists/charts, subtle borders/shadows, brand colors, shared typography/spacing) so all module mockups read as one app; built as reusable components.
- Hero floating cards must use the same module language as the page (transaction + reconciliation terminology).
- Alternating image/text alignment on module showcase; stacks vertically on mobile; simplified illustration variants for phone mockups.
- Reusable `Reveal` (subtle transitions) and `Seo` (homepage metadata) components.
- Avoid: generic stock cards, robots/futuristic AI imagery, glow effects, text-heavy sections.

## Decisions, constraints & rationale

- Module copy and illustrations corrected to reflect real product concepts (Records=transactions, Match=bank reconciliation, Accounts=account types) across page text, module mockups, and hero floating cards; user supplied these definitions as authoritative.
- Homepage-only change; navbar, footer, routing, other pages, backend, DB, auth, and app.minchihq.com untouched.
- Preserved "Trusted by growing businesses" and "Why businesses choose Minchi" sections.
- Illustrations are components (no screenshots available) reusing existing design system.
- Build and type check pass. No deployment without explicit authorization.

## Open questions & assumptions

- Whether real product screenshots can replace component-based mockups later.
- Full Accounts feature surface (beyond balance/summary "where supported by the actual product") still to be confirmed.
- No authentication requirements surfaced in this project so far.