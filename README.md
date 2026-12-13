# Pravasolsavam 2027 · festival page with registration

Static site (no build step). Files:

| File | What it is |
|---|---|
| `index.html` | The page |
| `assets/style.css`, `assets/app.js` | Design and logic. Everything you may edit is at the top of `app.js` (CONFIG, CATS, EVENTS, TL) |
| `assets/media/` | `logo-music.mp3` (first page), `intro2.mp4` (Bahrain flag entry), `festival-music.mp3` (inside the festival) |
| `assets/og.jpg` | The 1200x630 picture WhatsApp shows when the link is shared |
| `Code.gs` | Google Apps Script that saves registrations to your Google Sheet |

## Flow
1. Link opens: the logo music tries to play once (phones start it on the first touch).
2. Tap **Enter the festival**: the Bahrain flag intro plays, then the gates open, fireworks start and the festival music begins.
3. The speaker button only mutes and unmutes.

## Music licence
`festival-music.mp3` is the track by lineshjose (appears to be from Pixabay). Keep the licence note from where you downloaded it.

## Update the page later
Upload the changed files to the GitHub repo (Add file > Upload files). Vercel redeploys by itself.

## One sheet for the website AND the Google Form
`Code.gs` keeps a master tab called **All Entries** (one row per event entry, with a Source column: Website or Google Form).
1. Open your Google Form > **Responses** > **Link to Sheets** > **Select existing spreadsheet** > pick the sheet that holds `Code.gs`. A tab "Form Responses 1" appears.
2. In Apps Script click the clock icon (**Triggers**) > **Add Trigger** > function `onFormSubmit`, event source **From spreadsheet**, event type **On form submit**. Save and authorise.
3. Run `importFormResponses` once (select it in the toolbar > Run) to copy the responses already received. Running it again is safe.
