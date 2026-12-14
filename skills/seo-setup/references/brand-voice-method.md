# Brand voice method

## 1. Select the pages

Select 3 to 5 pages:
1. The home page.
2. The "About" page.
3. The 1 to 3 pages with the most traffic from recipe L8 that are written by the business. Do not use legal pages, product lists or pages with very little text.

## 2. Ask for optional files

Ask the user one question: "Do you have a brand guide or text samples that show your preferred style? You can add files or paste text. You can also write 'no'."

If the user gives files, they have a higher priority than the site pages.

## 3. Find the voice

Read the text. Find these properties:

| Property | Values |
|---|---|
| `tone` | 2 or 3 words, for example clear, friendly, expert, bold, calm, playful |
| `person` | `we`, `I` or the brand name |
| `reading_level` | `general` or `expert` |
| `words_to_use` | words and terms that the brand uses many times |
| `words_to_avoid` | words that the brand does not use, or that the brand guide forbids |
| `address` | `informal` (for example German "du", French "tu", Ukrainian "ти"), `formal` ("Sie", "vous", "ви"), or `none` (no direct address). In English, write `none` or `informal`. Polish: informal "Ty", formal "Pan", "Pani", "Państwo" (third person). Spanish: informal "tú", formal "usted"; in the plural, Spain uses "vosotros" and Latin America uses "ustedes". |
| `spelling` | the language and the spelling variant as a BCP 47 code, for example `en-GB`, `en-US`, `en-AU`, `de-DE`, `de-CH`, `pt-BR`. Find it in the site text first (colour or color, -ise or -ize, ß or ss), then in `og:locale`. Site builders (Squarespace, Wix) set `<html lang>` by default (for example `en-US` on an Australian site). Use `<html lang>` only when the text gives no answer. |

Also find:
- Sentence length: short, medium or long.
- Use of humor, questions, numbers and examples.

Do not guess `address` and `spelling`. If the pages use both forms, ask the user.

## 4. Write the file

Write `context/brand-voice.md` with the front matter from the workspace contract. In the body, write:
1. A description of the voice in 3 to 5 sentences.
2. 3 to 5 short text samples (1 to 3 sentences each) from the pages, with the source address.
3. A short list "Do" and a short list "Do not".

## 5. Language

Write the voice profile in the language of the user's chat. Copy the text samples in their original language.
