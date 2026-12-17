# Page Structured Data

Store each Page's complete JSON-LD payload in `pages[].metadata.structuredData` in [current.json](../../src/site-schema/current.json).

- The slot is optional and accepts an object or an array of objects, including `{}` and `[]`. Omit it when unused. Nested properties are open, including `@graph`, type arrays, custom Contexts, and references.
- Use the existing Page output and [serializer](../../src/site-schema/runtime/json-ld.ts). They preserve the payload apart from safe escaping, without business transformations or Context resolution. Do not add JSON-LD scripts to Sections/shared layout or generate them on the client.
- Authors own business facts, Schema.org meaning, and consistency with visible content. When facts change, update affected payloads and preserve unrelated properties. Passing Site Schema validation confirms the input shape, not semantic correctness or SEO results.

Follow the [validation matrix](validation.md). When verifying publication, parse the actual `script[type="application/ld+json"]` in the Page's initial HTML and compare it with the corresponding input. Field values and array order must match; key order and escaping may differ. Do not use JSON embedded in the RSC stream as script evidence.
