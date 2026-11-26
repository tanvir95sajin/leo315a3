# How to edit the Lions District 315 A3 website

You never need to touch the HTML, CSS or `assets/js/main.js`. Every name, photo, number, club, project, event and news item lives in the **`data/`** folder, with one file for each part of the site:

| File | What it controls |
|---|---|
| `data/site.js` | Email, phone, social links, logos, the home page hero, stats and the District Governor's message |
| `data/leadership.js` | Leadership page: Governor's team, international Lions, district cabinet, past governors |
| `data/leo.js` | Leo page: intro, Leo stats, President's message, Standing Committee, District Committee, past presidents |
| `data/clubs.js` | Club directory (Lions and Leo clubs) |
| `data/service.js` | Cause areas and service projects |
| `data/news.js` | Events and news |
| `data/gallery.js` | Photo gallery |
| `data/about.js` | About page: story, history timeline, district structure, documents |

Because each part has its own file, a typing mistake in one file only breaks that part of the site. The broken page shows a red message that names the file to fix.

## Editing a file on GitHub

1. Open the file on GitHub and click the pencil icon.
2. Change only the text **between quotation marks** `"like this"`.
3. Click **Commit changes**. Vercel updates the site in about 30 seconds. Refresh with Ctrl+Shift+R.

To add a person, club, event or photo, copy one whole line or block `{ ... },` and paste it directly below, then edit it.

### The three rules that prevent most errors

1. Every item in a list ends with a comma `,`. The last item may skip it.
2. Every `{` needs a `}`, every `[` needs a `]`, and every `"` needs a closing `"`.
3. A name containing a quotation mark needs a backslash before it: `"The \"Best\" Club"`.

If a page shows the red message, press **F12**, open **Console**, and look for a line like `data/leo.js:42`. The mistake is on that line or the one above it. You can always restore the previous version: open the file on GitHub, click **History**, open the earlier version and copy it back.

## Photos

- **Leaders:** upload to `assets/img/leadership/`. Use a portrait photo of about 600×750 px, under 300 KB, with the face centred.
- **Gallery:** upload to `assets/img/gallery/`. Resize to about 1600 px on the long side, under 400 KB.
- **Projects:** `assets/img/projects/`. **News:** `assets/img/news/`.

In the data file you can write either the full path, `photo: "assets/img/leadership/asad.jpg"`, or just the file name, `photo: "asad.jpg"`. A plain file name only works for photos in that section's own folder.

File names are **case-sensitive**: `Nasim.jpg` is not `nasim.jpg`, and `.jpg` is not `.jpeg`. If a person shows initials instead of a photo, the name in the data file doesn't match the uploaded file exactly.

Leave `photo: ""` to show the person's initials.

Get consent before publishing photos of identifiable people, especially children.

## Logos

`data/site.js` → `SITE.logos`. The transparent PNGs in `assets/img/logos/` (`lions.png`, `leo.png`, `dg-seal.png`, `president-seal.png`) were made from your original files, which are still there. To use a new logo, upload a PNG with a transparent background and change the path.

## Leadership layout

- **Governor's team:** `governor` gets the largest photo, `vdgs` are the second row, and `officers` are the third row.
- **Leo Standing Committee:** `adviser`, then `chair`, then `cochair` (plus `secretary` if you add one), then `members`. The photos are nearly the same size.
- **Leo District Committee:** `president` is larger, and `officers` are below.
- To remove a whole section, empty its list, for example `international: []`. The section and its button at the top of the page disappear.

## Numbers

The stats show a "Sample figures" note until you set `statsVerified: true`. Do that only when the numbers come from district records. The Lions stats are in `data/site.js` and the Leo stats in `data/leo.js`.

## Events

Write dates as `"YYYY-MM-DD"`. Events before today move to **Past events** on the News page automatically, and the home page shows the next three.

## The Join form

By default the form opens the visitor's email app addressed to `email` in `data/site.js`. To receive submissions directly:

1. Create a free form at formspree.io and copy its link (`https://formspree.io/f/xxxxxxx`).
2. Paste it into `formEndpoint: ""` in `data/site.js`.

Only authorised officers should have access to that inbox.

## Colours

The first lines of `assets/css/style.css` (`:root`) set the colours: `--green`, `--deep`, `--emerald`, `--gold` and `--gold2`.

## Before launch: placeholders to replace

Search each data file for **PLACEHOLDER**, **Sample**, **Full Name** and **[Club Name**.

- `site.js`: the district email (currently the Leo email), phone, address, social links, the Lions stats, and the Governor's message text
- `leadership.js`: district cabinet names and past governors
- `leo.js`: the intro text, the President's message, and the Leo stats (check them)
- `clubs.js`: the real list of Lions clubs, and the Leo clubs' sponsors and statuses
- `service.js`, `news.js`: replace the sample projects, events and news
- `about.js`: story, timeline dates, regions and zones, documents
- `gallery.js`: captions, and album titles if you want filter buttons
