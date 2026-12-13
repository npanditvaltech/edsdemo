# tabs-activity

Custom **tabs** block. Purpose: Activity category tab bars (climbing, water, cycling, hiking) switching content (home, about, adventures, basecamp, expeditions, gear).

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: One row per tab: cell 1 = tab label (activity name), cell 2 = panel content. A panel that holds only a link to a /fragments/ path is replaced by that fragment (for panels containing blocks).

Panel shapes (detected from the panel content, no option needed):
- **Article cards**: several image paragraphs, each followed by a short tag, a linked heading and a teaser. Each image starts a card; cards sit in a 3-column grid on desktop and the whole card is clickable when it has one link.
- **Profile**: one image followed by a bold name, an optional short role line and long bio paragraphs. Renders a round portrait with the name beside the bio.

## Supported variations

No variations.

## Universal Editor fields

N/A (Document Authoring project)
