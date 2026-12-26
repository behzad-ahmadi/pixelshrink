# Adding image articles

The site content is English. Keep examples concrete and avoid promises of fixed savings or invisible quality loss.

- Add a unique entry to `lib/guides.ts`, with an existing tool path in `tool`, a unique slug and a unique meta `description`. It automatically appears as a related-guide card on that tool page, in the guides index, on its standalone route and in the sitemap.
- Add deeper editorial sections to `lib/article-notes.ts`, keyed by tool path. Standalone guides render these sections visibly; tool pages link to guides instead of duplicating their copy, so the guide stays the canonical page for its queries.
- Keep guide and tool-page editorial content visible, not collapsed in accordions: hidden copy is devalued for ranking and anchor links into closed details do not open. `components/ArticleAccordion.tsx` (native details/summary) is only for supplementary FAQ-style blocks.
- Keep informational and legal reading in the corresponding page; policy text remains directly visible.
- Check for overlap with existing topics before adding an article. Prefer extending an established guide when search intent is the same.
- Run lint, typecheck and build after edits; inspect open/closed articles in light and dark themes.
