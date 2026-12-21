# Traffic Officer Toolbox – v0.17 development prototype

Read [RECOVERY.md](RECOVERY.md) to authorize additional administrators and enroll devices.

A responsive, self-contained static web application intended as a foundation for the NCPD Traffic Unit toolbox.

## Start here • v0.15 security update

1. Before upgrading, export a full backup from your current version. Protect older backups separately because they remain readable. Never include any backup in the published app folder.
2. Close other toolbox tabs. Replace the files at the same HTTPS address, including sw.js. Open online and reload if you still see an older version. Use the same browser profile. Use one tab at a time. Different GitHub Pages projects under one host can share browser storage. Prefer a dedicated trusted origin.
3. Create a unique passphrase (12+ characters recommended) or PIN (8+ digits). Keep it in a password manager. A forgotten PIN requires advance enrollment in administrator recovery. Use a long random passphrase to reduce the risk of offline guessing.
4. First setup encrypts existing records and photos detected in this browser. It removes the old localStorage record after committing the encrypted copy. Never reopen an old version against the same data. If setup fails, preserve browser data and your backup. Do not clear storage. If switching devices or origins, set up the new copy and import the prior backup under Exports & Backup. Restoring replaces all current records.
5. Verify your records and photos, then download an encrypted full backup. To reopen that backup, use the credential active at export. Changing your device PIN rotates the local key and re-encrypts saved records and referenced photos. It cannot update files already downloaded.
6. Tap Lock or wait for the inactivity timeout. Settings offers 1, 2, 5 (default), 10, 15 and 30 minutes. Locking reloads the app. Save edits before locking. In-progress timers, reports and unsaved drafts are lost. Lock manually before leaving the device. The timer checks elapsed time on returning from a background tab.

The browser uses Web Crypto AES-256-GCM with a random 96-bit IV per encryption. An independent random data key is wrapped with a key derived using PBKDF2-HMAC-SHA-256, a random 16-byte salt and 600,000 iterations. Encrypted records and photo content are in IndexedDB. The service worker caches public application files only. CSV, print/PDF, individual reports, original camera files, previous backups and clipboard copies remain outside this protection. The app does not erase browser or device history or protect an unlocked session against compromised devices or scripts. Keep device encryption and screen lock enabled. This prototype has not had an independent security audit or agency approval.

## Run locally

Open index.html in a browser for the core prototype. For consistent browser storage and GPS, serve it locally:
```
python -m http.server 8000
```
and open http://localhost:8000. On a phone use a deployed HTTPS version for GPS.

## Deploy on GitHub Pages

Create a repository, upload the contents of this folder to its root, and configure GitHub Pages to build from the main branch root. Keep sw.js beside index.html. On HTTPS or localhost the service worker saves only packaged assets. Wait for Offline ready, then install from Settings or your browser menu. On iPhone use Safari → Share → Add to Home Screen. Launch the installed copy online first. Verify offline operation before use. File previews and file:// do not install a service worker. Camera feeds, VIN decoding, external links and online map layers still need internet. Data is stored in the current browser context, not the app cache. Export a full backup before changing browser, site or installation. Clearing site data can remove records. Increase the cache version in sw.js for future releases and reopen after the update downloads.

Home → Customize selects three shortcuts for the dashboard and mobile toolbar. The selection is included in the full backup. Search All tools by name, category or description.

## Roadway and camera directories

Roadway Route Lookup searches 20,299 indexed road and route records for Berkeley (08), Charleston (10) and Dorchester (18). Results are not unique streets. Check the exact segment and county. Highway designations are derived from SCDOT RouteLRS codes. Full LRS codes distinguish variants. Other roads use SCDOT GIS labels and may be local or private. Select Use on ticket to fill the roadway field. Save the ticket before reloading.

Road source, Dec 18, 2026
https://gis.scdot.org/hosting/rest/services/EGIS_No_Imagery/MapServer layers 6 and 17
Statewide Street Finder https://ris.scdot.org/RoadwayInformationStreetFinder.aspx

SC 511 Cameras starts in the Charleston region. Select All regions or Clear to see all 801 locations. Favorites are saved locally and backed up with your other records. Open SC 511 sends the location to the official camera map. Select the icon there for viewing. Playback depends on provider availability. No video is embedded or archived. Source https://www.511sc.org/ and https://www.511sc.org/static/disclaimer.html . Camera and roadway indexes are static snapshots. Check the original sources for changes.

## Fatality Tracker

Keep the map folder alongside index.html. This local tracker starts empty. Add one record per fatal crash and enter the number of fatalities separately. Dates are Eastern. The counter uses the most recent crash time across all years. Annual counts use the local collision date. A missing pin does not exclude an incident from totals. Entries are private to this browser profile and do not update the separate GitHub counter.

Use Import CSV for the old NCPD history export or download the template. Enter date as YYYY-MM-DD and time as HH:MM:SS. For the repeated fall hour use -4 for the first occurrence or -5 for the second. Use decimal latitude and longitude or leave both blank. Exact matches on time, fatality count, location and coordinates are skipped. Review the count before confirming. CSV exports contain only the tracker fields. Use JSON backup to preserve the whole toolbox.

Local overview from USGS The National Map, USGSTopo export, Dec 18, 2026. Source https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer . Local coverage is limited to greater North Charleston. Optional street and aerial layers request imagery for the map area from USGS. Map pins are approximate. Use approved non-sensitive information. Leaflet 1.9.4 license is in map/LICENSE.

## Using a statute on a ticket

Choose Find statute on a new or existing ticket, or open SC Law Book directly. Tap a result to read the published text and its subsections. History and notes expand separately. This is a text reader, not an independent legal analysis or determination that a charge applies.

Add to current ticket fills the section number and violation title. With no ticket open, it starts a new draft. Each ticket links to one section. Enter the exact subsection if needed. Choosing another section asks before replacing a violation. The ticket retains its other fields. Use Add record or Save changes to commit your draft before closing or refreshing the page. The ticket list, court calendar, backup and CSV include the citation. Read full section reopens the linked statute.

The reader blocks links for entries marked reserved or repealed and checks explicitly dated duplicate versions against the issue date. Verify applicability independently. Only the local tracker is updated.

## SC Law Book

The bundled SC Title 56 snapshot was downloaded December 18, 2026 from https://www.scstatehouse.gov/code/title56.php and its 24 chapter pages. The General Assembly lists the online Code as current through the 2026 session. This static copy does not update automatically. Verify the effective dates, amendments and current law before use. The official Code is the printed version. See https://www.scstatehouse.gov/code/statmast.php.

The index has 1,298 distinct individual section numbers, three additional dated versions, and 14 grouped repealed or reserved ranges. Entries include the original labels for reserved and repealed provisions. Source formatting is simplified and table cells are separated by vertical bars. Use the chapter link for original formatting. Text-fragment navigation depends on browser support.

Search all words in any order, enclose an exact phrase in quotation marks, or type a section number such as 56-5-1520. Choose Statute text only to exclude headings and notes from keyword searches. Include history and notes to widen the search. Open a result for the text and save it to your local bookmarks. Saved bookmarks are included in JSON backups. Clear resets filters and search without deleting bookmarks.

## Drag sled

Open Collision Reconstruction → Drag sled. Enter the loaded weight once and ten or more positive force readings in pounds-force. Add pull creates another required field. Remove unwanted extra rows with ×. The calculator includes every row and divides mean pulling force by loaded weight. The report shows each pull and ratio, the mean force and the dimensionless drag factor. Any edit invalidates the result until you calculate again.

Assume constant weight, level ground and steady horizontal pulls. The ten-pull minimum is a toolbox setting. Save the printout before reloading. Readings stay in memory only and are excluded from JSON backups.

## Collision reconstruction

Open Collision Reconstruction and select Calculator or Formula finder. Choose the quantity you need and check the information available. Verify the conditions for the selected equation. Enter speeds in mph, distances in feet, elapsed times in seconds and signed acceleration in ft/s². Use the toolbox converter for other units. Review the substitution and use Print / Save PDF. Reports are temporary and are cleared when you change formulas or reload.

The library uses US motion equations and the approximate 30-factor skid relationship. It has not been reconciled with your class materials. Treat results as practice calculations. Verify that the conditions apply before relying on any result. Never assume a vehicle stopped at the end of a measured distance. Use the residual-speed equation when the endpoint speed is known and nonzero.

Reference material
- https://rosap.ntl.bts.gov/view/dot/21747/dot_21747_DS1.pdf#page=99
- https://www.nist.gov/pml/us-surveyfoot/revised-unit-conversion-factors

## SFST & DUI Toolkit

Quick reference includes concise reminders and links to the NHTSA SFST and ARIDE manuals. Follow current training for administration and interpretation. The timer is visual only. Keep the screen awake and the timer visible. Switching modes or leaving the toolkit resets it.

Worksheet opens a new investigation with local profile information. Save draft writes the worksheet to this browser. Open Saved to resume or delete a record. Use New worksheet to start another. Unsaved changes can be lost on reload. Backups include saved worksheets.

Use the status fields to distinguish refusals, incomplete tests and completed tests. Counts represent boxes checked. Review the generated summary before using Print / Save PDF. The worksheet does not determine impairment. The template has not been approved by an agency or court. Only use sample data for testing.

## Implemented

- Citation activity tracker (non-sensitive activity only), counts, editing, search, CSV export.
- Court calendar built from ticket records.
- Radar/LIDAR instrument test records, editing, search, print-to-PDF via browser print, CSV export.
- GPS coordinate formatting, with location permission.
- Basic unit conversions.
- Local browser storage, JSON backup/restore, settings.
- Navigation/screens for all planned modules.

## Scope and limitations

Development prototype, not a production or approved law-enforcement application. No account system, cloud sync or approved evidence storage. Use only identifiers approved for local storage. Avoid driver PII, sensitive criminal justice information and evidentiary photos. Local browser storage is not an official record system and can be lost. All agency-specific procedures, test log fields, statutory and reconstruction information, and courtroom formats must be validated and approved before use. The test log records checks performed by user; saving or printing a record provides no independent certification of an instrument.

Optional map layers request USGS imagery.

Future releases: approved data sources, agency-approved templates, storage architecture, authentication and secure synchronization, commercial features.

## Upgrading from v0.1 through v0.6

Download a JSON backup from Exports before updating. Replace the application files and include the map folder at the same site address using the same browser profile. If moving to a different origin or opening a different local file, restore the backup in Exports. Restore replaces current data.

Settings saves rank, first and last name, badge number and academy ID. Review legacy names after automatic splitting. New tickets and tests inherit the profile. Use my profile refreshes an individual draft. Saved records retain their own fields.

In Radar / LIDAR Test Log choose Add device once for each serial number. Prior test entries automatically supply the initial device list. The first saved entry for each serial is used. Choose the device for each new test. Clearing records retains devices and the profile.

Case numbers are optional text. Search them in Ticket Tracker or view them in Court Calendar. CSV and individual reports may include identifiers and are unencrypted. Full JSON backups are encrypted.

## Speed limit search

Select a speed in Roadway Route Lookup to find routes with at least one matching segment. Expand the mph summary to see all available zones. The filter highlights matching zones. Clear restores all records. Speeds never populate tickets automatically.

The December 18, 2026 snapshot joins SCDOT Speed Limits layer 16 (Regulatory) to EGIS_No_Imagery layer 6 by exact RouteLRS and overlapping county milepoints. Adjacent equal limits on the same named route are merged. 466 of 20,299 records have coverage, sometimes partial. The snapshot date indicates retrieval only. Verify signs and temporary restrictions at the exact location before relying on a limit.
https://gis.scdot.org/hosting/rest/services/Speed_Limits/MapServer/16

Camera and roadway features are retained for the stated noncommercial law enforcement use. Remove these features and their bundled data if that authorization changes.

## Tow Directory

Add verified company names and US dispatch numbers. Service areas, lot addresses and equipment notes are optional. Search by keyword or phone digits. Favorites sort first. Call opens the device dialer. Map sends the entered address to Google Maps. No vendor roster or rotation is supplied.

## Case & General Notes

Enter a title and non-sensitive text or photos. Include a case reference for a case note or leave it blank for a general note. Save before closing. Search, pin, edit, print or delete entries. Use Add photos to select multiple JPEG, PNG or WebP files (up to 10 MB each), or Take a photo on compatible devices. Tap a thumbnail to view the original. Edit and remove individual photos, then save. Printing includes photos. Original files including embedded metadata are stored in the browser’s IndexedDB and copied into encrypted full JSON backups. Browser storage, memory and backup sizes vary by device. Keep separate originals. Avoid sensitive or evidentiary images. Use v0.15 or newer to restore encrypted photo backups. Both modules use local storage and full JSON backups. Clear local records removes notes and keeps tow contacts. Restoring replaces both collections. Backups from v0.9 load without the retired checklist progress.

## VIN Decoder

Under Field tools, enter a 17-character VIN and optional model year. Decode VIN sends those values to NHTSA vPIC online. Review any returned warnings. A missing field means the specification is unknown. Documentation https://vpic.nhtsa.dot.gov/api/

## License Plate Checker

Unavailable in this version. Online and CSV plate searches are disabled. VIN decoding is independent and still available online.

## Training Tracker

Under Records, add each completed course. Use zero hours if no hours are credited. The home screen shows expired and upcoming renewals through 30 days, based on the device calendar. Reminders are in-app only. Add renewals as new entries and archive replaced credentials to preserve historical hours. Filter by year, text or status before printing or exporting CSV. Full JSON backups include all training entries. Clear local records deletes training entries. Restoring a backup from a previous version starts the tracker empty.

## Activity & CompStat Reports (v0.16)
Choose monthly, quarterly, annual or custom range (up to 366 days). Select a reference date; compare against the preceding calendar period (custom: preceding equal-length span) or corresponding dates last year. In-progress calendar periods default to elapsed days through the device's local date, and comparison periods are capped to that number of days. Full period mode uses complete dates. February 29 maps to February 28 in non-leap years. Pick a metric for daily, weekly or monthly bars. Print/PDF shows the summary tables, and summary CSV includes the date ranges, figures and detail breakdowns. These exports are readable files. Reports are device-level, not centralized or official agency totals.
 
Counts come from saved citations (issue date, all dispositions), test logs, SFST worksheets (not DUI arrests), training completions (including archived credentials), shifts and fatality tracker (Eastern collision date). Disposition reflects current state of records issued within the period. Separate fatal collision incidents and fatality counts. New or missing prior records are identified instead of dividing by zero. Location names and unlinked citation types are tallied as entered. Zero indicates no saved matching entry, not proof that no activity occurred.

## Shift Activity
Create one summary per shift start date. Multiple shifts can be recorded on one date. Enter duty hours, traffic stops, warnings, DUI and other arrests, collision investigations, assists, escorts and special events. Warnings/arrests are manually entered counts, and no total is inferred from other fields. Shift records use the same encrypted vault and backups; old backups start with an empty shift log. Use the duplicate prompt to avoid entering a shift twice. Search or filter the log by month. CSV exports the filtered shift rows. Resetting local records removes shift summaries. Avoid identifiers and sensitive details.

## Additional field tools (v0.17)

- Speeding Calculator: measured speed minus confirmed posted speed, general SC conviction points band and first-offense base statutory fine reference. Review exact provisions at the 15 and 25 mph boundaries; no court-specific costs are calculated. Official sources: https://www.scstatehouse.gov/code/t56c001 (56-1-720) and https://www.scstatehouse.gov/code/t56c005 (56-5-1520), checked December 19, 2026. No automatic enforcement decision.
- Window Tint Calculator: multiply glass and film transmission ratios, solve for the film needed to reach a user-entered reference or compare an actual meter reading. General side-window default reference 27%, with statutory exceptions and circumstances per 56-5-5015 in https://www.scstatehouse.gov/code/t56c005 checked December 19, 2026. Do not use an estimate as a calibrated measurement or as a legality determination.
- Court Preparation: choose a citation, then manually select instrument logs (same-date or all) and exact case-reference matches for worksheets/notes. Date and reference matches are only candidates; check originals. Print/PDF shows selected records, notes text only. Reset or leave/reopen to clear selections. Photos can be printed separately. No new case record is created.
- Collision Sketch: choose a layout, place and drag vehicles, arrows, points and labels; edit coordinates and rotation. Sketch is illustrative (no measurement scale) and temporary. Reset clears the sketch. Export PNG with title and notes or print/PDF. Attach PNG to a note to retain it in encrypted storage.
- Photo Scale Calculator: known length times target pixels divided by reference pixels. Only an estimate for the same flat image plane with negligible perspective/distortion. No image editing or automated photogrammetry.

All five tools work offline with cached assets. External law references need internet. Calculations and draft sketches remain in memory until lock/reload. CSV, PDFs and PNG exports are readable files. License Plate Checker remains disabled. Use the existing separate recovery administrator tool from v0.15.1; no new private key files are needed.
