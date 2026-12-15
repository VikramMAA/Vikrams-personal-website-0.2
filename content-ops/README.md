# content-ops

The twice-daily article engine. Two scheduled runs, 08:00 and 19:00 IST, each
publish one article to vikramhere.com.

| File | What it is |
| --- | --- |
| `VOICE.md` | How Vikram writes. The spec every draft is checked against. Read it first. |
| `PLAYBOOK.md` | The exact run procedure, step 1 to step 10. This is what the scheduled agent follows. |
| `queue.json` | The editorial queue. 60 hand-written briefs, ordered by priority. |
| `published.json` | Log of everything published. Drives de-duplication and topic spacing. |
| `config.json` | Publish branch, word counts, slot definitions. |
| `scripts/next_brief.py` | Picks the brief for this run. Handles slot matching, de-dupe, city and tag spacing. |
| `scripts/lint_article.py` | Blocks em dashes, stock AI phrases and uniform paragraph rhythm. Exit 1 means do not publish. |
| `scripts/refill_queue.py` | Tops the queue up from `seo/output/keyword-plan.json` when it runs low. |

## Run it by hand

```bash
python3 content-ops/scripts/next_brief.py --slot morning
# write the article per PLAYBOOK.md, then:
python3 content-ops/scripts/lint_article.py src/content/blog/<slug>.md
npm run build
```

## Change what gets written

Edit `queue.json`. Reorder it, rewrite an angle, delete a brief you don't want.
The queue is plain JSON and the order is the editorial priority.

To change the voice, edit `VOICE.md`. To ban another phrase, add it to
`BANNED_PHRASES` in `scripts/lint_article.py`.

## Where the topics came from

`seo/` holds the keyword research this is built on. Start with
`seo/output/strategy-brief.md`.

## What actually runs this

`.github/workflows/daily-article.yml`, on GitHub's scheduler.

| Fires | Slot |
| --- | --- |
| `32 2 * * *` UTC = 08:02 IST | morning, practical and tactical |
| `28 13 * * *` UTC = 18:58 IST | evening, opinion, analysis or story |

Each run is a fresh runner with nothing carried over. That is the whole point.

**Required once:** a `CLAUDE_CODE_OAUTH_TOKEN` repository secret. Generate it by
running `claude setup-token` in a terminal logged into Claude Code, then paste it
into Settings, Secrets and variables, Actions, New repository secret. It
authenticates against the Claude subscription rather than the API, so runs draw
on the plan instead of billing separately. It lasts 12 months and nothing warns
you before it expires; the symptom is every run failing at the Claude step with
an auth error.

Until that secret exists the workflow runs, notices it is missing and skips
cleanly. It does not fail and does not nag.

To test without waiting: Actions, Daily article, Run workflow, pick a slot.

### Why it is not run from a Claude session any more

Three engine sessions were retired for context bloat. Scheduled tasks fire into a
persistent session, so every run re-reads the entire conversation before writing.
The last one reached 770,801 tokens in a fortnight and cost $222 in re-read
history against 2.7M tokens of actual output. Rotating the session by hand works
but is a weekly chore.

Two traps worth recording, because both cost real time:

1. **The scheduling parameter is `cron_expression`.** Passing `cron` is accepted
   without an error and the task simply never gets a fire time. A task showing
   `next_run_at: 0001-01-01T00:00:00Z` is not scheduled, whatever `enabled` says.
2. **Tasks that spawn a fresh session per run get no repository and no MCP
   tools.** `add_repo` appears in the tool list but is not callable, so the run
   has no checkout and no credentials and dies in seconds. Tested twice.

### Guards

Two cheap checks run before Claude is invoked:

- **Token present.** Skips quietly if the secret is not set.
- **Already published.** Skips if `published.json` already has an entry for
  today's date and this slot, so this and a Claude scheduled task can overlap
  during a handover without publishing twice into one slot.

A failed run opens an issue labelled `automation`, because silence has been the
expensive failure mode here: a schedule that stopped firing went unnoticed for
five days, and a month of missing runs went unnoticed entirely.
