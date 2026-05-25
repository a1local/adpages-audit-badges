# AdPages Audit Badges

Dependency-free local badge generator for optional website QA and local SEO report badges.

## What It Does

- Turns a local audit result JSON file into a static SVG badge.
- Generates a small copy-paste HTML snippet when requested.
- Supports natural labels such as `Website QA Score`, `Form Tested`, and `Local SEO Basics`.
- Keeps attribution optional and visible.

It does not inject links into user pages, phone home, collect analytics, fetch remote assets, scrape websites, or create backlinks automatically.

## Local Checks

From the repository root:

```sh
npm --prefix packages/adpages-audit-badges run check
npm --prefix packages/adpages-audit-badges run smoke
```

Generate a sample SVG:

```sh
node packages/adpages-audit-badges/bin/adpages-audit-badge.mjs \
  --input packages/adpages-audit-badges/examples/audit-result.json \
  --format svg
```

Generate a sample HTML snippet:

```sh
node packages/adpages-audit-badges/bin/adpages-audit-badge.mjs \
  --input packages/adpages-audit-badges/examples/audit-result.json \
  --format html \
  --link https://example.com/report
```

## Guardrails

- Badges must be optional.
- Badges must not hide backlinks.
- Badges must not request exact-match anchor text.
- Attribution, when used, must be visible and honest.
- The generated SVG is static and does not load remote resources.

## Publishing Position

This is a linkable support asset for the broader AdPages toolset. It can support resource-page outreach and public reports by letting users share a static proof badge, while avoiding spammy embed patterns.

## Publish Blockers

- Decide public license and npm ownership.
- Add real audit-result examples from the public AdPages report format.
- Add support/privacy URLs and a public docs page.
- Review badge copy and optional attribution policy before public release.

## Publisher

Built by [AdPages from A1 Local](https://a1local.com.au/extensions/) as a free, dependency-light tool for local-service marketers, agencies, and small business site owners.
