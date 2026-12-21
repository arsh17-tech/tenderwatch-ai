# TenderWatch AI

A simple, colorful web page for browsing and tracking public government tenders in one clean place.

## The Problem It Solves

Government tenders are often spread across busy websites and long pages, making them hard to scan and easy to miss before the closing date. TenderWatch AI organizes tender notices into a simple, easy-to-read desk so you can quickly find matching bids and see how many days are left.

## Links

- **Live Website (GitHub Pages):** https://arsh17-tech.github.io/tenderwatch-ai/ *(turn on GitHub Pages in repo **Settings → Pages → main / (root)** if not enabled yet)*
- **GitHub Repository:** https://github.com/arsh17-tech/tenderwatch-ai

## Current Features

Everything listed below is built and working right now using HTML, CSS, and simple JavaScript:

- **One data file (`tenders.js`):** All 5 sample tenders (a snapshot from `eprocure.gov.in`, dated 21 Dec 2026) are stored in one easy-to-edit file and shown automatically on the page.
- **Clear "Sample data" labels:** The page clearly marks the listings as sample data, not a live feed.
- **Search box:** Type any Tender ID, title, organization, reference number, or category to filter tenders right away, with a **Clear** button and a message when nothing matches.
- **Category filter tabs:** Filter tenders by **All**, **Energy**, **Works**, or **Tech** with automatic item counts. Works together with the search box.
- **Automatic "days left" & "Closed":** Compares each tender's closing date with today's date to show days left, **Closes today**, or **Closed** (with updated hero open count and status badges).
- **Selectable & fanning tender cards:** 3 featured sample tenders are stacked in the hero section. Hover or click **Fan sheets** to spread them out, or click a pill (`1. Solar`, `2. Building`, `3. Wi-Fi`) or card to bring it to the front.
- **Scrolling ticker bar:** Displays the sample tenders across the top and pauses when you hover over it.
- **Official portal links:** Links straight to [eprocure.gov.in](https://eprocure.gov.in/) so you can check official documents.
- **Responsive design & animations:** Works on desktop and mobile screens, with CSS animations and support for reduced-motion settings.
- **Owner contact:** Direct email link to `arsalanahmad172006@gmail.com`.

## Planned Features (Not Built Yet)

- **Scraper:** Automatically pull new tender notices from official government portals.
- **Database:** Save tenders and history properly instead of keeping them in a single JavaScript file.
- **AI summaries:** Read long tender PDFs and turn them into short, simple summaries.

## Project Files

- `index.html` — Page structure and layout
- `styles.css` — Colors, responsive layout, and animations
- `tenders.js` — Sample tender data (edit this file to add or change tenders)
- `app.js` — Logic to display tenders, calculate days left / Closed, and run search & filters

## How to Run Locally

1. Download or clone this repository.
2. Open the folder and double-click `index.html` to view it in your browser.
