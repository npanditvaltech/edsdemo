# WKND Adventures Site Migration Plan

## Goal
Move the whole of **https://wknd-adventures.com** to AEM Edge Delivery Services. Content will be authored in Document Authoring (DA). The plan covers every page template, all blocks, the header, the footer and the site's design. All work stays in the local workspace and preview. Nothing goes to DA, EDS preview or live unless you ask for it.

## Current State
- The project is set up as a DA site (`npanditvaltech/edsdemo`). Its content source is recorded.
- There is **no site catalog yet**. The site has not been scoped, so the templates and blocks are still unknown.
- The code is the standard starter template: default blocks only, no imported content, and no import scripts.

## Approach
A whole-site migration works from a site catalog, so it runs in two stages:

1. **Scope the site.** Find all the URLs, group pages into templates and catalog the blocks and their variants. This produces a migration scope report you can review and download from Planning.
2. **Migrate template by template.** For each template, analyze a sample page, build the blocks, write the import scripts, bulk-import every page in that template, then style and check the results against the original.

## Phases

### Phase 1 – Site scoping and catalog
- Find URLs from the sitemap, or by crawling if there isn't one.
- Analyze sample pages, group them into templates and catalog blocks and variants.
- Produce the site catalog and the scope report: page counts, templates, blocks and estimated effort.
- Review the scoping results together: confirm the templates, settle unclassified blocks, and merge or split any that are close.

### Phase 2 – Migration plan
- Build the site migration plan from the catalog, with templates ordered by page count and how much they share with other templates.
- Confirm which templates to migrate. The default is all of them, starting with the homepage template.

### Phase 3 – Shared foundation
- Pull the global design from the source site: colors, typography, spacing, buttons and fonts.
- Migrate the **header and navigation**, desktop and mobile, including any mega-menu.
- Migrate the **footer**, desktop and mobile.

### Phase 4 – Per-template migration (repeated for each template)
- Analyze a sample page, covering its sections, authoring decisions and block variants.
- Reuse existing block variants where they are at least 80% similar. Otherwise create new ones.
- Generate or extend the block code (JS/CSS).
- Map blocks and sections in the page templates file.
- Generate the import parsers, transformers and the template's import script.
- Bulk-import every page in the template into local content.
- Score the imported pages and fix pages that differ from the original.
- Style the blocks from the source site's computed styles.

### Phase 5 – Site-wide QA
- Compare all migrated pages visually against the original site.
- Check metadata, images, links and the mobile layout.
- Summarize what was migrated, plus any open issues or items that need manual follow-up.

### Phase 6 – Publishing (only on your explicit request)
- Uploading to DA, EDS preview and publishing are **not** part of this plan. Each needs a separate, explicit request from you. For example: "Upload the migrated pages to DA and preview them."

## Checklist
- [ ] Run site scoping for https://wknd-adventures.com (URL discovery, template and block cataloging)
- [ ] Generate the migration scope report
- [ ] Review scoping results with you (templates, unclassified blocks, merges and splits)
- [ ] Build the site migration plan from the catalog and confirm which templates to migrate
- [ ] Extract and apply the global design tokens (colors, fonts, spacing, buttons)
- [ ] Migrate the header and navigation (desktop and mobile)
- [ ] Migrate the footer (desktop and mobile)
- [ ] For each template: analyze a sample page and name the block variants
- [ ] For each template: generate or extend the block code
- [ ] For each template: write the block and section mappings
- [ ] For each template: generate the parsers, transformers and import script
- [ ] For each template: bulk-import all pages into local content
- [ ] For each template: score the imported pages and fix the ones that differ
- [ ] For each template: style the blocks to match the source site
- [ ] Run a site-wide visual comparison and fix the remaining differences
- [ ] Deliver the final migration summary (pages migrated, open issues, manual follow-ups)

## Notes and Assumptions
- If the site blocks automated browsing, scoping falls back to an alternate fetch method automatically.
- If the site is very large, scoping may sample pages for each template. The bulk import still covers every cataloged URL.
- Imported pages keep their original URL paths.
- Images point to their source URLs during migration.
- Running this plan requires switching out of plan mode into execute mode.
