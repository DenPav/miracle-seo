# Change log

File: `.marketing/changes/log.jsonl`. One JSON object on each line. The format is in the workspace contract.

## Before a change

Write the line with `status: drafted` before you change anything in the CMS. Include:
- `object_type` and `object_id` as the CMS uses them, for example `product` and its ID.
- `field`: `meta_title`, `meta_description`, `h1`, `image_alt`, `content_links`, `menu_links` (a link in the site menu), `canonical`, `content`, or `page` (a new page from `seo-pages`).
- `before`: the exact current value, copied from the CMS response or the fetched page. Never type it from memory. For `content_links` and `content`, save the full old content to `cache/changes/<id>.txt` and write the file path in `before`.
- In preview mode, the live `<title>` often has a part that the CMS or the theme adds. Examples: ` - Site Name` from Yoast, ` – Store Name` from a Shopify theme. For `meta_title`, remove that part before you write `before`. Write the removed part in `note`. Else an undo writes the suffix into the field, and the title shows it 2 times.
- `after`: the new value, or the file path for long content.
- `issue_id` or `item_id`.

## Status values

`drafted` → `approved` or `rejected` → `published` or `failed` → later `verified` (by `seo-report`) or `reverted`.

In preview mode (`source: live_html`), a change stays `approved` until the user makes it and the live page shows the new value. Then set `published`.

A change goes back from `approved` to `drafted` when the field changed after the approval (Step 5 of the skill).

Update the status on the same line. Do not add a second line for the same change.

## Undo

1. Find the lines of the change or of the batch (`batch_id`).
2. Read the current value in the CMS. If it is not the `after` value, someone changed it later. Ask the user before you write.
3. Write the `before` value back to the CMS.
4. Read it again. If it is correct, set `status: reverted`.
5. Set the linked issue back to `status: open`.

## Revisions

If the CMS keeps revisions (for example WordPress), they are a second way to undo. The log stays the main record.
