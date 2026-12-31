# Brief method

## Read the results

1. Take the top 10 organic results of the primary keyword from the S3 or S4 response of SKILL.md Step 1.2. Use each URL exactly as the response gives it, with `https://`, the upper-case letters and the query string. Do not use the normalized `top_urls` of `serp-queue.csv`: a lower-case path can give status 404.
2. Skip forums, social networks, video pages, the user's own pages and pages that do not load.
3. Skip a page that redirects to a different country or language version, for example a German shop for a US keyword. Use the next result.
4. Read the first 3 to 5 other pages with your web fetch tool. Read only the main text and the headings.

## When pages block the fetch

Many shops and large sites block plain requests: status 403 or 429, or a page that needs JavaScript and shows no text. Do not try many times. Use these fallbacks in this sequence:

1. Wait 10 seconds and try one time with the headers `Accept: text/html` and `Accept-Language` of the market.
2. Send recipe O6 in `onpage.md` for the page (1 call). Keep `meta.htags` (the headings) and `meta.content.plain_text_word_count`. If the word count is less than 150, send O6 again with `enable_javascript: true` (JavaScript costs more).
3. Use the `title` and `description` of the top 10 results in the S3 or S4 response. They show the topics and the angle of each page.

If you read fewer than 3 pages, say in the brief which values come from headings or snippets only.

## Find these values

| Value | How |
|---|---|
| Intent | The `intent` of the primary keyword. Check it against the page types in the results. |
| Page type | The most frequent type in the results: product, category, landing, comparison, guide, location, tool, profile, post, review, deals, news or other. Write `review`, `deals` and `news` pages like a `guide` or a `post`, with the extra rules in "Review pages" of [draft rules](draft-rules.md). |
| Length | See "Length" below. |
| Common headings | Topics that 3 or more pages cover (Miracle SEO rule). The draft must cover them, if they are useful for the reader. |
| Questions | Questions that the pages answer, and questions in the cluster keywords ("how", "what", "why", "can"). |
| Gap | Useful information that no page has: a better example, a table, a checklist, real data from the business, a clear answer. |
| Proof | What the business can show: offers, prices, cases, numbers from `business.md`. See "Own evidence" below. |
| Result types | Read `serp_features` of the primary keyword. `ai_overview`: a page that only repeats known facts gets few clicks. So the angle needs something that a summary cannot replace (Miracle SEO rule). Examples: own data, prices, photos, a tool, a tested opinion. `video` or `short_videos`: tell the user that a video can help. `images`: plan own images. `discussions_and_forums`, or Reddit in the top 10: read the question of the thread, and answer it on the page. |
| Tool results | Count the results that are interactive tools, for example checkers, calculators or generators. If 5 or more of 10 are tools (Miracle SEO rule), tell the user that the page needs a working tool or an embed. Do not write a text-only page for this keyword. |

## Own evidence

Google asks for content with a unique point of view and first-hand experience, not only common knowledge that many pages already have. An agent cannot have this experience. So get it from the user:
1. Look for own evidence in `business.md`, the Core files and the site. Examples: own data, test results, customer cases, photos, prices, mistakes that customers make, a clear opinion of an expert.
2. A guide, a review or a comparison needs 2 pieces or more (Miracle SEO rule). If you find fewer, ask the user up to 3 short questions one time. Make them concrete for the topic. Examples:
   - "Which mistake do your customers make most often with <topic>?"
   - "What does this cost with you, and what changes the price?"
   - "Do you have photos or numbers of a real job?"
3. Write the answers in the brief, section "Proof from the business".
4. If the user has no answer, say in the brief that the page has no own evidence. Then the page has less chance in Google. Recommend another item when the plan has one with evidence.

## Length

Google has no preferred word count. The length is a guide, not a target. Write the length that answers the question fully. Do not add text only to reach a number. Do not cut useful content only to stay under a number.

- New article, guide or landing page: use the median number of words of the pages that you read as a guide.
- Category and product pages: count only the text block that you write, not the product grid, the menus or the footer. The word count of these pages is mostly the template. Measure the text block of the top category pages. If you cannot measure it, use 150 to 300 words as a guide (common practice).
- Update: the length is for the main text of the full page after the change, not for the changed sections. Do not add text only to reach a number. If the page already answers the intent, change only the sections that need it.
- Japanese, Chinese and Thai have no spaces between words. Count characters, not words. Use the median character count of the results.
- If you read fewer than 2 pages, use the length of the best page that you read (Miracle SEO rule). For an update, use the length of the current page.

## Profile rules

Apply the rules of the business-type profile. Examples:
- E-commerce: a transactional keyword needs a category or product page, not an article.
- Local: the brief uses the results of the city of the location. A location page has the address, the phone, the opening hours and text about the local area.
