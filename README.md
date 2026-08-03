# RFP Response Agent

A four-stage docket workflow for turning an RFP PDF into a compliant draft proposal:

**Intake** (upload + pick a model) → **Analysis** (requirements + summary) →
**Inquiry** (targeted clarifying questions) → **Response** (drafted proposal, Markdown).

Built with Next.js (App Router), Tailwind CSS v4, and the Gemini API
(`@google/generative-ai`), styled as a paper-on-a-desk "case file" rather than a
generic chat UI.

## Setup

```bash
npm install
cp .env.local.example .env.local
# then edit .env.local and add your key
npm run dev
```

Open http://localhost:3000.

### Get a Gemini API key

1. Go to https://aistudio.google.com/apikey and create a key.
2. Put it in `.env.local`:
   ```
   GEMINI_API_KEY=your-key-here
   ```

The key is only ever used server-side, inside the two API routes — it is never sent
to the browser.

## How it works

- `app/page.tsx` is the client-side state machine driving the four stages.
- `app/api/analyze/route.ts` accepts the uploaded PDF as `FormData`, sends it to
  Gemini as inline base64 alongside a prompt, and asks for **structured JSON**
  (via `responseSchema`) containing the issuing org, title, deadline, summary,
  a prioritized requirements ledger, and clarifying questions.
- `app/api/generate-response/route.ts` takes that analysis plus the user's answers
  and asks Gemini to draft a full Markdown proposal response.
- `lib/models.ts` is the model catalog (label, tagline, and per-million-token
  pricing shown in the requisition sheet on the Intake stage).
- `lib/gemini.ts` holds the two Gemini calls and the JSON schema for analysis.

## Updating the model list

Google renames and rotates Gemini model strings fairly often (stable vs. preview
suffixes in particular). Each entry in `lib/models.ts` has an `apiModel` field
separate from its display `label` — if a request 404s or errors with "model not
found," check https://ai.google.dev/gemini-api/docs/models and update the
`apiModel` string for that entry. The prices shown are for display only; update
them to match whatever's current on Google's pricing page.

## Notes

- PDFs are sent to Gemini as inline base64, so there's a practical size ceiling
  (well under the ~20MB request-body ceiling most API tiers allow). Very large
  RFPs may need to be split or uploaded via the Files API instead — not
  implemented here, but `lib/gemini.ts` is the place to add it.
- Nothing is persisted: state lives in memory in the browser tab for the
  duration of one docket. Add a database if you want history across sessions.
- Deployed on Vercel, the API routes work as-is (`maxDuration` is a Vercel-only
  hint and is ignored elsewhere).
