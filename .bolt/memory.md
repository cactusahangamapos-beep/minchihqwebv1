# Project memory

## Product intent & audience

- **Minchi Business** (Minchi HQ): a connected SaaS workspace to organize, maintain, review, understand, and share business information; tagline "Business. Refreshed."
- Core modules: Home/Dashboard, Records, Match, Accounts, Reports, Docs, plus Minchi AI as the intelligence layer (document reading/extraction, classification, matching assistance, gap/inconsistency detection, summaries/insights — verified capabilities only).
- Positioning: adapts to how businesses already work — coexists with existing systems and professionals, works at the user's own pace; not a consultancy service.
- Audience: growing small/medium businesses; secondary audience: external professionals (accountants etc.) who receive shared information.

## Brand personality & voice

- Practical, connected, empowering; premium-modern SaaS tone.
- Captions emphasize benefit clarity: "See what matters at a glance," "Keep your information organized," etc.
- Honest framing: illustrative mockup data must be clearly sample data; no fabricated results or unverified features.

## Visual design & UX direction

- Homepage (Vite + React + Tailwind) rebuilt as premium SaaS product showcase with sections: hero with dashboard illustration + floating module previews, trusted-logos marquee (preserved), six benefit cards "Why businesses choose Minchi" (preserved messages), alternating module showcase, "Your business. Your way." dark highlight panel, four-step How It Works (horizontal desktop / vertical mobile), Minchi AI panel, final CTA with brand sign-off.
- Product illustration system: shared primitives (consistent sidebar/nav, realistic tables/cards/lists/charts, subtle borders/shadows, brand colors, consistent typography & spacing) so all module mockups read as the same app; built as reusable components.
- Alternating image/text alignment on module showcase; stacks vertically on mobile; a simplified illustration variant for phone mockups.
- Reveal animation component used for subtle transitions; `Seo` component for homepage-specific metadata.
- Avoid: generic stock cards, robots/futuristic AI imagery, glow effects, text-heavy sections.

## Decisions, constraints & rationale

- Homepage-only change; navbar, footer, routing, other pages, backend, and DB untouched; app.minchihq.com and auth not modified.
- Preserved "Trusted by growing businesses" and "Why businesses choose Minchi" sections per requirement.
- Illustrations built as components (no screenshots available) using existing design system; reused shared components (Reveal, SolutionCrossLinks, Seo).
- Build and type check pass. No deployment/publish without explicit authorization.

## Open questions & assumptions

- Whether real product screenshots can replace component-based mockups later.
- Exact Accounts capabilities (balances/summaries) limited to "where supported by the actual product" — confirm scope.
- No authentication requirements surfaced in this project so far.