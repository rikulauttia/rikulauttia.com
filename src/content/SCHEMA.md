# Content Model

Content is data-driven. JSON files in `src/content/` are the single source of
truth, consumed through `src/lib/content.js`.

```
src/content/
├── profile.json   # Name, metadata, about text, education, links
├── roles.json     # Experience timeline
├── writing.json   # Articles
└── SCHEMA.md      # This file
```

## profile.json

- `updated`: date the homepage content last changed (sitemap and structured data)
- `personal`: `name`, `email`, `title` and `description` (homepage metadata)
- `about`: array of paragraphs
- `education`: timeline entries, see below
- `social`: `platform` and `url`

## roles.json: experience

Ordered list. Work and education share one timeline entry shape:

```json
{
  "id": "string (kebab-case)",
  "name": "string (organisation)",
  "period": "string",
  "periodNote": "string (optional, e.g. (expected))",
  "role": "string (optional)",
  "url": "string",
  "description": ["string (paragraph)"],
  "thesis": { "title": "string", "url": "string" },
  "link": { "label": "string", "url": "string" },
  "logo": "string",
  "logoWidth": "number (intrinsic)",
  "logoHeight": "number (intrinsic)",
  "logoInset": "boolean (optional, for logos supplied without padding)"
}
```

The ids `teleste`, `turku` and `aalto` and the role `Co-Founder` are read by the
structured data in `components/SEO.js`.

## writing.json

```json
{
  "articles": [
    {
      "id": "string (kebab-case)",
      "title": "string",
      "slug": "string (URL-friendly)",
      "url": "string (source article URL)",
      "platform": "string",
      "publishedDate": "YYYY-MM-DD",
      "featured": "boolean (homepage shows up to 3)",
      "category": "string",
      "tags": ["string"],
      "image": "string (root-relative path)",
      "imageWidth": "number",
      "imageHeight": "number"
    }
  ]
}
```

## Guidelines

- Keep descriptions factual and concise; do not invent facts, dates, or titles.
- Use kebab-case, unique IDs.
- Mark up to three articles `featured: true` for the homepage.
