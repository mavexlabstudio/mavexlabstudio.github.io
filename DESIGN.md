# Design: mavexlabstudio.github.io

Read this before changing the site. New pages and sections should look as if they were always here.

## Subject, audience, action

- **Subject:** Mavex Lab Studio, an independent studio. Its one app so far is Stridely, a step counter for Android.
  Stridely's reminders ring like an alarm, and the app has no internet permission.
- **Audience:** Android users who want to walk more. Google Play reviewers checking the privacy policy.
- **Primary action:** the home page sends visitors to Stridely. The Stridely page will get them to Google Play once it
  is live; until then, the Play badge is marked "coming soon" and the secondary action is email.

## Direction

**A mechanical pedometer.** The page is laid out like an instrument:

- a counter readout on digit wheels;
- a specification plate of labelled rows;
- reminders set out as a timetable.

It refuses the category default: a mint gradient hero, floating tilted phones, a grid of nine icon cards and a
gradient call-to-action band. That was this site before.

## Colour (committed: dark green owns whole regions)

| Token | Value | Job |
|---|---|---|
| `--case` | `#0E3B2E` | Instrument body: hero, readouts, the privacy statement, footer. Same green as the app icon |
| `--case-raised` | `#174C3C` | Panels sitting on the case |
| `--on-case` | `#FFFFFF` | Text on the case |
| `--on-case-muted` | `#A8C4B8` | Secondary text on the case (a tint of the case, not grey) |
| `--ground` | `#FFFFFF` | Reading surfaces |
| `--ground-2` | `#EEF2EF` | Alternate light regions |
| `--ink` | `#11241D` | Body text and headings on light grounds |
| `--muted` | `#4C5E56` | Secondary text on light grounds |
| `--line` | `#C9D4CE` | Rules between spec rows |
| `--lime` | `#C8F560` | **Measured values only:** the readout's fill, progress, the current row. Never a button, never decoration |

Buttons: on light grounds, `--case` with white text; on the case, white with `--case` text.

## Type

- **Archivo** (variable: weight 100–900, width 62–125, SIL OFL), self-hosted in `assets/fonts/`. It's a single family:
  - the condensed width (wdth 68–75) does numerals, labels and the readout;
  - the normal width does reading;
  - tabular figures wherever numbers line up.
- **Scale:** ratio 1.333 from an 18px body: 14 · 16 · 18 · 24 · 32 · 42 · 56. The readout is clamped up to about 8rem.
- **Case and weights:** sentence case throughout, with no spaced-out uppercase labels. Headings use weight 750 at width 85; body text uses weight 400.

## Layout

- **Page grid:** 12 columns, max 72rem, with named lines `full` and `main`.
- **Alignment edges:** there are two, used on every page.
  - The left edge of `main`.
  - A **plate line** at column 5, where the spec rows' values begin. Section headings sit left of the plate line;
    their content sits right of it.
- **Breaking the grid:** the screenshot strip runs full-bleed, once per page.
- **Section shapes:**

| Section | Shape |
|---|---|
| Stridely hero | Case region: readout and headline at left (7 cols), real Today screenshot at right (5 cols), cropped by the bottom edge |
| What it does | Specification plate: ruled rows of term, description and value (for example "7", "5 languages") |
| Reminders | A timetable of three example reminders, then the settings as a short plate, next to the real Alerts screenshot |
| Screens | Full-bleed horizontal strip of real screenshots with captions |
| Setup | Numbered sequence of three dependent steps |
| Privacy | One fact set large on the case: "Stridely has no internet permission." Four facts below, then the policy link |
| FAQ | Plain `<details>` list on ruled lines |
| Home | Case hero with headline and the Stridely readout; the app index as a table row; principles as a plate; contact as the email set large |
| Privacy policy | Plate layout: on wide screens a sticky contents list left of the plate line, with the policy text at reading measure to its right |
| 404 | The readout shows 404 |

## Signature

The **counter readout**: digit wheels in condensed Archivo on the case, with a lime tape that fills to the goal. On page
load it rolls once from zero to the example value (6,240 of 10,000). Other pages reuse the readout without the roll.

## Motion

- **The readout's roll:** about 1.2 s, ease-out, once per load. With reduced motion it shows the final value at once.
  The HTML holds the final digits, so the readout is correct without JavaScript.
- **Page changes:** cross-document view transitions, a 160 ms fade.
- **Buttons:** press to `scale(.97)`.
- **Nothing else moves:** no scroll reveals and no hover lifts.

## Radius and depth

- **Radius:** 4px on controls and panels. Phone screenshots get 22px, because that's the shape of a real screen.
- **Depth:** separation comes from space, then tone, then a 1px rule. There are no soft shadows.

## Content rules

- **Facts:** only true facts about the app, taken from the app itself. No testimonials, counts of users or ratings.
- **Example values:** values shown in the readout or timetable are marked as examples.
