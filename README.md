# Lead-to-email pipeline

A small demand generation project: a landing page collects demo requests, scores each lead, drafts a follow-up email with an LLM and reports the funnel in Google Sheets.

ShelfSense is a made-up product and all dashboard data is sample data.

## How it works

Landing page → Google Apps Script → rule-based score → Gemini draft → Google Sheet → dashboard

A person reviews every draft. Nothing is sent automatically.

![Dashboard with sample data](dashboard.png)

## Lead scoring (out of 100)

| Signal | Points |
|---|---|
| Company size | 0 to 40 |
| Seniority | 0 to 30 |
| Relevant department | 0 to 20 |
| Non-personal email | 10 |

Tier A is 70 or more, B is 40 to 69 and C is below 40. A lead with no recognised role or department is always C. The weights are starting assumptions, not learned from data.

## Files

- `index.html`, `style.css`, `script.js`: landing page, styling and form logic with `utm_source` tracking
- `Code.gs`: saving, scoring and email drafting
- `appsscript.json`: permissions and web app settings

## Setup

1. Create a Google Sheet with a `Leads` tab and these headers: `submittedAt, name, email, company, title, size, region, source, score, tier, draft, status`.
2. Add `Code.gs` and `appsscript.json` in Extensions → Apps Script.
3. Add `GEMINI_API_KEY` under Project Settings → Script Properties.
4. Deploy as a web app and paste its URL into `SCRIPT_URL` in `script.js`.

## What broke and what changed

| Problem | Change |
|---|---|
| Permission error when calling Gemini | Declared the external request scope and re-authorised |
| A junk job title still reached tier B | Made a recognised role a requirement |
| Tier B draft asked for a walkthrough | Tightened the prompt |

Also tested: formula-like input stays as text, a failed API call still saves the lead, and one prompt injection attempt did not produce a discount.

## Limitations

- The web app URL accepts requests from anyone who has it, with no spam protection.
- One injection test does not show the prompt is safe.
- The dashboard's spend and sales statuses are entered by hand.
