# AI Agents for Science Zurich: website

The public website of the monthly demo night. It lists upcoming and past events, links to
Luma for registration, and links to each speaker's code and data.

**Status: draft, not online yet.** Work happens on the `draft` branch. GitHub Pages is
switched off until we decide to launch.

## Design drafts: pick one

Three versions of the same page. Full-size screenshots are in [`docs/drafts/`](docs/drafts).

| A · Poster | B · Plain | C · Sheet |
|---|---|---|
| [![A](docs/drafts/a.png)](docs/drafts/a.png) | [![B](docs/drafts/b.png)](docs/drafts/b.png) | [![C](docs/drafts/c.png)](docs/drafts/c.png) |
| Typeface, ink colour and dashed lines from the Luma poster. One red accent. | Strict black on white, neutral typeface, no colour. | Typewriter face, boxed rows, black header bar. |

To click through them live, run the preview (below) and open `/styles/`.

## Preview on your own computer

You need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 22 or newer.

**First time:** clone the repository. This downloads a copy to your computer that stays
connected to GitHub, so you can edit it and send your changes back.

```
git clone https://github.com/ai-agents-for-science/ai-agents-for-science.github.io
cd ai-agents-for-science.github.io
npm install
```

**Every time:** open a terminal in that folder and start the preview.

```
git pull
npm run dev
```

`git pull` fetches what others changed in the meantime. Then open the address the preview
prints (usually http://localhost:4321). It updates by itself while you edit files.

**Send your changes to GitHub:**

```
git add -A
git commit -m "Say in a few words what you changed"
git push
```

Pushing needs write access to the repository; members of the organisation have it.

## Add or change an event

Each event is one text file in [`src/content/events/`](src/content/events), named after its
month, for example `2026-12.md`.

1. Copy the most recent event file and rename it.
2. Edit the block at the top: date, times, Luma link, list of demos.
3. Edit the text below it. This is the same text that goes on Luma.
4. Run `npm run luma 2026-12` to print the full description, demos included, and paste it
   into Luma.
5. Commit and push.

If a field is missing or mistyped, the build stops with a message naming the file and the
field, and the live site stays as it was.

To link a speaker's materials, add one line to their demo:

```yaml
  - field: Engineering
    speakers: Dr. Soheyl Massoudi
    affiliation: D-MAVT, ETHZ
    title: accelerating engineering design with AI agents
    repo: https://github.com/ai-agents-for-science/2026-12-massoudi-engineering-design
```

A speaker's screenshot and a page people can click through go in `public/demos/`, in a
folder named like the speaker's repository, and get two more lines:

```yaml
    image: /demos/2026-11-zerweck/preview.jpg # 4:3, about 1600 x 1200 pixels
    page: /demos/2026-11-zerweck/index.html # or a full https:// address
```

The gallery shows the screenshot instead of a mockup, and the demo's window gets an "Open the
demo" button. Example: Tristan Zerweck's demo in `2026-11.md`.

Demos without a `repo` line are listed without a link. Events move from "Upcoming" to
"Past events" by themselves once their date has passed.

An event file with `example: true` is invented. It does not appear on the events page; the
front-page gallery shows its first demo last, marked "More to come", until there are more
real demos.

## Where things are

| Path | What |
|---|---|
| `src/content/events/` | One file per event. The only place you normally edit. |
| `src/content.config.ts` | Which fields an event file may have. |
| `src/pages/` | The pages: front page (`/`), events (`/events/`) and "For speakers". |
| `src/components/DemoGallery.astro` | The front-page gallery: one frame per demo, in a 3D tunnel. |
| `src/components/DemoPicture.astro` | A demo's screenshot, or its mockup when there is none. |
| `src/components/DemoMockup.astro` | Stand-in demo pictures, until speakers send screenshots. |
| `public/demos/` | Speakers' screenshots and demo pages, one folder per demo. |
| `src/components/EventDetail.astro` | How one event is displayed. |
| `public/logo.png` | The square logo next to the title on the front page. |
| `src/styles/site.css` | All styling. |
| `scripts/luma-text.mjs` | Prints an event's description for Luma. |
| `.github/workflows/deploy.yml` | Publishes the site. Manual only until launch. |

The full organiser procedures (new event, speaker repositories, launch) live in the private
`internal` repository of the organisation.
