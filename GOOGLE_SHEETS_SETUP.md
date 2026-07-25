# Storing Registrations in Google Sheets

This connects your `register.html` form directly to a Google Sheet — no server or database hosting required. Every submission appears as a new row.

## Step 1 — Create the Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new blank spreadsheet.
2. Rename it something like **Shilp'26 Registrations**.
3. In row 1, add these headers exactly (one per column, A through G):

   ```
   Timestamp | Name | Phone | Email | Branch/Year | Team Members | Events Selected
   ```

## Step 2 — Add the script

1. In the Sheet, go to **Extensions → Apps Script**.
2. Delete any starter code in the editor.
3. Open `google-apps-script/Code.gs` from this project, copy its contents, and paste it into the Apps Script editor.
4. Click the **Save** icon (or Ctrl/Cmd+S). Name the project e.g. "Shilp26 Registration Endpoint".

## Step 3 — Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me (your Google account)
   - **Who has access:** Anyone
4. Click **Deploy**.
5. The first time, Google will ask you to authorize the script — click through **Authorize access**, choose your account, and click **Advanced → Go to (project name) → Allow** if you see a warning screen (this warning appears because it's your own unpublished script, not because anything is wrong).
6. Copy the **Web app URL** it gives you — it looks like:
   `https://script.google.com/macros/s/AKfycb.../exec`

## Step 4 — Connect it to the website

1. Open `public/js/config.js`.
2. Find this line:
   ```js
   sheetWebAppUrl: "[PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE]",
   ```
3. Replace the placeholder with the URL you copied:
   ```js
   sheetWebAppUrl: "https://script.google.com/macros/s/AKfycb.../exec",
   ```
4. Save the file.

That's it — open `register.html` and submit a test entry. A new row should appear in your Google Sheet within a couple of seconds.

## Notes

- **No live confirmation:** Google Apps Script web apps don't send back a response the browser is allowed to read (a CORS limitation), so the site shows a success message as soon as the request is sent, without waiting for Google's reply. Check the Sheet itself to confirm a row was added.
- **Re-deploying after edits:** if you change `Code.gs` later, you must go to **Deploy → Manage deployments → Edit (pencil icon) → New version → Deploy** for the changes to take effect. Just saving the script isn't enough.
- **Multiple fallbacks:** the form tries Google Sheets first. If `sheetWebAppUrl` is left as the placeholder, it tries the Node/MySQL backend in `/server` instead. If neither is set up, it falls back to opening a pre-filled email. You only need to set up one of these.
- **Viewing/exporting data:** since it's a normal Google Sheet, you can sort, filter, share it with coordinators, or download it as Excel/CSV anytime.
