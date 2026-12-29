---
name: concia-website
description: Build or change the public Concia marketing website in SvelteKit with its clean Swiss design. Use for any page, section, copy or styling on that site, not for the owner dashboard.
---

# Concia website

Concia is an AI front desk on WhatsApp for short-let apartments and small hotels. It answers guests, holds dates for 30 minutes, sends a payment link, confirms verified payments and passes difficult chats to staff.

**The site has one job:** get a property owner to tap "Book a demo". Tagline: "Every guest answered. Every booking held."

## Before you start

1. If the project exists, read `package.json`, `src/app.css` and `src/lib/site.ts`, and follow what is there.
2. The project lives at the repo root: SvelteKit 3, Svelte 5, Tailwind CSS v4 and `adapter-static`. Every page is prerendered.
3. Use Svelte 5 runes, snippets and `onclick`. Never use `export let`, `$:` or `on:click`.
4. Self-host the one font with Fontsource: `@fontsource-variable/archivo`. Don't add a second family.
5. Keep the name, WhatsApp number, email and demo link in `src/lib/site.ts`. Never hard-code them in a section.

## The look

Swiss, in the tradition of the International Typographic Style: a strict grid, one grotesque typeface, a lot of white space and one strong green. Type, alignment and scale do the work. If something is only there as decoration, remove it.

### Colours

| Token   | Hex       | Use                                                              |
| ------- | --------- | ---------------------------------------------------------------- |
| `ink`   | `#000000` | Text, rules, the footer, and dates that are held                 |
| `white` | `#ffffff` | The page                                                         |
| `green` | `#25d366` | WhatsApp green. Go and confirmed: demo buttons and paid bookings |
| `mist`  | `#efefef` | Quiet panels, and rooms that are free                            |
| `grey`  | `#595959` | Secondary text on white or `mist`. Never on `green` or `ink`     |

- Green is the only colour. Don't add another accent, a tint of green or a gradient.
- Text on `green` is `ink`, never white: white on this green is only about 2:1. Never set green text on white.
- Text on `ink` is white. Text on `white` and `mist` is `ink` or `grey`.
- Room status is always a fill plus words: `mist` "Free" (white when the panel behind is `mist`), `ink` "Held for 30 min", `green` "Paid".
- "Needs a person" is an `ink` fill plus words. Never show it in green, which means all is well.
- The green is a nod to where guests chat, not a claim to be WhatsApp. Keep the disclaimer in the footer, and never pair the green with WhatsApp's logo, bubbles or ticks.
- Most sections are white. Use a full `green` section once per page, for the final call.
- Demo buttons are `green`, except on a `green` section, where they are `ink`.
- One palette in light and dark mode. Set `color-scheme: light`.
- No shadows, rounded corners, glass effects, textures or beige backgrounds.

### Theme file

The theme and utilities live in `src/app.css`; that file is the source of truth.

- `frame` sets the page width and side padding. The header, every section and the footer use it, so their left edges line up.
- `grid-swiss` is 12 columns from 1024px up and one column below. Place children with `lg:col-span-*`.
- `title-hero` and `title-section` set the large type.
- Add `on-dark` to any `ink` block so its focus outline turns white.

### Type

- One family, Archivo, in three weights: 600 for titles, names and buttons, 500 for emphasis, 400 for text. Make hierarchy with size and position before weight.
- Hero title: `title-hero`. Each sentence of the tagline starts on its own line.
- Section titles: `title-section`. Item titles: `text-xl font-semibold`.
- Body: 17px, under 65 characters a line. Nothing under 14px.
- Large type has tight tracking. Body text has none.
- Everything is flush left and ragged right. Never centre or justify text.
- Sentence case everywhere. No all-caps labels and no numbered eyebrows such as 01, 02, 03.

### Grid and layout

- Section titles sit in columns 1 to 4 and content in columns 5 to 12. `Section.svelte` does this. Pass `wide` to give a table, line or big list all 12.
- Align every edge to a column. If something is off the grid, fix it instead of nudging it.
- `Section.svelte` draws a 1px `ink` rule between white sections that touch. Separate items in a list with 1px rules. Don't put boxes around things.
- Use `py-16 md:py-28` for sections. Leave empty columns empty.
- Vary the layouts within the grid: a table, a big list, a split, a wide panel. Don't use rows of equal cards.
- Pictures are flat pictograms built from circles and bars in one colour, like `KeyIcon.svelte`, or real tables and calendars set in type. No outlines-and-fill illustrations, stock photos, emoji icons or AI-looking robots.
- Motion only answers a tap, such as a panel changing colour. Nothing animates on scroll.

## The page, in order

| Section             | Colour | Content                                                                                                                |
| ------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------- |
| Header              | White  | Concia wordmark, 3 links, "Book a demo"                                                                                |
| Hero                | White  | Tagline, one sentence, main button, and the interactive chat                                                           |
| The missed message  | Ink    | The same 11:42pm message on two evenings: unanswered until morning, or answered, held and paid. Label it as an example |
| How it works        | White  | Guest asks, dates held, payment confirmed                                                                              |
| What the owner sees | White  | Mock calendar, unpaid hold, "needs a person" alert, recovered bookings                                                 |
| House rules         | White  | It never invents a price, accepts a payment screenshot or double-books, and it hands difficult chats to staff          |
| Getting started     | Mist   | Share details, connect WhatsApp and Paystack, test together, go live with staff approving replies                      |
| Questions           | White  | Uses `<details>`; see below                                                                                            |
| Final call          | Green  | One line and the demo button                                                                                           |
| Footer              | Ink    | Contact, privacy link, WhatsApp disclaimer                                                                             |

### The hero chat

This is the one memorable feature. The headline, sentence and button sit in columns 1 to 6. In columns 7 to 12, one `mist` panel holds three step buttons, the 2-bed's week as a row of nights, and the chat. The buttons, "Guest asks", "Dates held" and "Paid", move the nights and the chat together: Friday and Saturday go from white "Free" to `ink` "Held for 30 min" to `green` "Paid". Start on "Paid", so the whole story and the green show before anyone taps. It must be readable without JavaScript, and most of it should show on a laptop without scrolling.

Messages are flat square blocks, guest on the left in `ink` and Concia on the right in white. No tails, ticks or green messages, so it never looks like WhatsApp. No large decorative pictures here.

Use this sample chat, marked as a sample:

> **Guest:** Hi, is the 2-bed free this weekend?
>
> **Concia:** Yes, it's free Friday to Sunday: ₦180,000 for 2 nights, up to 4 guests. Shall I hold it for you for 30 minutes?
>
> **Guest:** Yes please
>
> **Concia:** Done, it's yours until 11:14pm. Here's your secure payment link.
>
> **Concia:** Payment received. You're booked, and directions are on the way.

### Questions to answer

- Will it replace my staff? No. It handles routine questions and passes the rest to them.
- Where does the money go? Straight to the owner's own Paystack account.
- What if it doesn't know the answer? It says so and alerts staff.
- Can I keep my WhatsApp number? Usually, but we check before changing anything.
- Does it sync with Airbnb? Not yet. Staff can block those dates in the calendar.
- What does it cost? Contact us.

## Copy rules

- Write to one busy owner in plain words. Short sentences. Lead with the booking, not the AI.
- Keep the wording international. No Pidgin on the site; naira is fine in the sample.
- Name buttons by what happens: "Book a demo", "See how it works".
- **Never invent** customers, reviews, logos, ratings, results or statistics. Never say the product is live at properties until the user confirms it.
- Describe only features in the product plan. Say plainly when something is not available yet.
- Put this in the footer: "Concia is not affiliated with or endorsed by WhatsApp or Meta." Don't use the WhatsApp logo as Concia's own or copy WhatsApp's screen design.

## Contact details

If `whatsapp` in `site.ts` is empty, demo buttons go to `#contact`, which shows a dashed box saying "WhatsApp number to be added". Never make up a number or email. Once it is filled in, buttons open `https://wa.me/<number>` with a short message ready to send. Before launch, tell the user about any placeholder still showing.

`url` in `site.ts` is the live address. While it is empty, the page leaves out its canonical link and preview image (`static/og.png`). Never guess the domain.

The `/privacy` page lists what is still "To be added". Fill it only with facts the user gives you, then remove its `noindex` tag.

## Accessibility

- Use real headings in order, landmarks, and real buttons and links.
- Tap targets are at least 44px. The focus outline stays visible.
- The three chat buttons use `aria-pressed`, and changes are announced politely.
- Text contrast is at least 4.5:1. Colour never carries meaning alone.

## Done means

1. `npm run build` succeeds with no warnings that affect users.
2. Checked in a browser at 375px, 768px and 1280px: no sideways scroll, overlapping text or edges off the grid.
3. Every link and button works by keyboard, and the browser console has no errors.
4. The first phone screen shows the tagline, what Concia does and the demo button.
5. There are no invented claims, and all placeholders have been reported to the user.
