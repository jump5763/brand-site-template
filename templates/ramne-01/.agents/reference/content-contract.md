# Site Content Contract

The editable document is [current.json](../../src/site-schema/current.json). Supported fields come from the [core contract](../../src/site-schema/contracts/site-schema.schema.json) and each installed Section's local contract. For a new site, follow [Bootstrap current.json](../skills/compose-page/references/bootstrap-current-json.md).

| Change | Location |
| --- | --- |
| Page identity/path/metadata | `pages[]` |
| Section order and instance data | `pages[].sections[]` |
| Fonts and semantic colors | `theme` |
| Shared header/footer instances | `layout.header` / `layout.footer` |

- Preserve `siteId`, `siteUrl`, `theme`, `pages`, and required `layout` (`{}` when unused). Store shared header/footer once; Pages contain body sections only. Layout edits affect every Page.
- Theme colors use six-digit hex (`#RRGGBB`); opacity belongs in styles.
- Capability IDs (`type.variant`) are globally unique. Instance IDs are unique within a Page; layout IDs must not collide with any other instance or `top`/`main-content`. Preserve IDs for content-only edits.
- Paths are normalized and site-unique. Content Pages use [the catch-all route](../../src/app/[[...slug]]/page.tsx); do not create fixed content routes or duplicate View defaults.
- Metadata requires title, description, and canonicalPath. Canonical path equals Page path. The empty-Page renderer uses title as its h1; a populated Page obtains headings from Sections.
- Page JSON-LD belongs in optional `metadata.structuredData`; follow [structured data](structured-data.md).
- Internal actions use `{kind: "page", pageId, fragment?}`. [Link policy](../../src/site-schema/runtime/link-policy.mjs) permits `top` and Section instance IDs. A DOM heading ID is not automatically a Schema link target.
- Current media objects are images with kind/path/alt. `/media/...` resolves inside public/media; remote images require credential-free HTTP(S) URLs. URL validity does not prove availability.
- Site Schema images remain owned by `current.json`. Resolve them with `resolveMedia` and render them exclusively through `@/components/ui/Image` using its `media` prop. Never use native `<img>`, `next/image`, CSS background images, another image wrapper, or a resolved URL copied into Section source.
- Do not serialize registries, runtime indexes, executable paths/functions, arbitrary styling, or component props. Domain consistency rules belong to the owning Section contract/adapter.
- `metadata.robots.index: false` excludes a Page from sitemap. siteUrl supplies canonical and sitemap bases and must be intentional before delivery.

Run [schema:generate](../../scripts/generate-site-schema.mjs) after capability changes; never hand-edit generated output or create another Registry. Apply the [validation matrix](validation.md) and [heading standard](html-heading-hierarchy-standard.md).
