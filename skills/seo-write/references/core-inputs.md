# Core inputs

The Miracle Core skills write facts about the customers and the message to `.marketing/core/`. This file tells `seo-write` how to use them in the brief and the draft. The general rules (status, reminder, short confirmation step, quotes) are in [read Core files](_shared/core/read-core.md).

## Files

| File | What `seo-write` takes |
|---|---|
| `core/icp.md` | the segment of the reader: `who`, `pains`, `objections`, `words` |
| `core/jtbd.md` | the job: `statement`, `situation`, `desired_outcomes`, `forces` (mostly `anxiety`), `own_friction`; `main_reason_to_leave` in the front matter |
| `core/positioning.md` | `pillars`, the proof bank (`proof`), and for the segment `objections`, `differentiators`, `words_to_use` and `words_to_avoid` |
| `core/voice.csv` | the words of customers about the same job or topic |

Without these files, write the page as before. Add the report line of [read Core files](_shared/core/read-core.md).

## Find the segment and the job

1. Take the offer of the target page (`offers` in `business.md`) and the keywords of the cluster.
2. Find the segments with this offer in `offers`. Find their jobs in `jtbd.md`.
3. Select the job whose `situation`, `desired_outcomes` or segment `words` share the most words with the cluster keywords. Compare word forms in the market language.
4. If two jobs fit equally, ask the user one time. If no job fits, use no job. Many informational pages serve the topic, not one job.
5. Write the segment ID and the job ID in the brief, section "Job and message".

The search intent comes first (Miracle SEO rule). A job changes the angle, the examples and the questions. It never changes the page type or the topic that the top results show.

## Use in the brief

- Angle: if the job fits, use the job statement and 1 to 3 desired outcomes as the angle. Compare them with the gaps of the top results.
- Questions to answer: add the `anxiety` forces of the job and the `objections` of the segment that fit the topic. Write them as the customers say them. Use the words of `voice.csv` rows with the same `job_id`, `segment_id` or `topic`.
- Proof from the business: add the `proven` claims that support the angle, each with its proof source.
- Words: list 3 to 6 `words_to_use` and all `words_to_avoid` of the segment.

## Use in the draft

1. Describe the situation and the result in the words of the customer, not in the words of the business.
2. Write the questions of the brief as a question section, without FAQ markup. Answer each one with facts. For an objection, use its `answer` only when its `proof` is a `proven` claim.
3. Use a claim as a fact only with `status: proven`. Use the table "Read a file" in [read Core files](_shared/core/read-core.md) for the other claim statuses.
4. Do not copy `main_message`, `value_proposition` or a pillar text word for word into each page. They are internal guides. The page can use their idea when it fits the topic.
5. Compare with a competitor only with a checkable fact and its source (common practice). Use `differentiators` that have `evidence`. Do not write that a competitor is bad.
6. Do not write a promise that an `own_friction` item or `main_reason_to_leave` contradicts. Example: the jobs file says that customers leave because of the delivery cost, and the draft promises "cheap delivery". Tell the user about the conflict.
7. Do not use `words_to_avoid`. A word can be in `words_to_avoid` of the segment and in the words to use of `brand-voice.md`. Then follow `words_to_avoid`, and tell the user about the conflict.
8. The brand voice is the base of the tone. A segment or a job can need a softer tone, for example grief or illness. Then adapt the tone to the reader of the page, and tell the user in one line.
9. A phrase in `words_to_avoid` can be necessary as an example, for example a card text that customers find too common. Use it only as a quoted example, not in your own text.

## Fact check

- A `proven` claim counts as a source. Write its `claim_id` and its proof source in the sources at the end of the draft.
- A claim with `weak` or `needs proof`, and a claim that is not in the proof bank, gets the normal fact check of [fact check](fact-check.md).
- Draft Core items: the draft front matter or the summary names each draft item that changed the angle or the questions.
