---
name: concia-website
description: Build or change the public Concia marketing website in SvelteKit with its bright neo-brutalist design. Use for any page, section, copy or styling on that site, not for the owner dashboard.
---

# Concia website

Concia is an AI front desk on WhatsApp for short-let apartments and small hotels. It answers guests, holds dates for 30 minutes, sends a payment link, confirms verified payments and passes difficult chats to staff.

**The site has one job:** get a property owner to tap "Book a demo". Tagline: "Every guest answered. Every booking held."

## Before you start

1. If the project exists, read `package.json`, `src/app.css` and `src/lib/site.js`, and follow what is there.
2. If it doesn't, create a SvelteKit project in `site/` with Svelte 5, Tailwind CSS v4 and `adapter-static`. Prerender every page.
3. Use Svelte 5 runes, snippets and `onclick`. Never use `export let`, `$:` or `on:click`.
4. Self-host fonts with Fontsource: `@fontsource/archivo-black` for headings and `@fontsource-variable/archivo` for everything else.
5. Keep the name, WhatsApp number, email and demo link in `src/lib/site.js`. Never hard-code them in a section.

## The look

Loud, flat and friendly, like a stack of bright luggage tags. Thick black outlines, hard shadows, huge type, full-width blocks of colour.

### Colours

| Token    | Hex       | Use                                   |
| -------- | --------- | ------------------------------------- |
| `ink`    | `#111111` | Text, outlines, shadows, footer       |
| `white`  | `#ffffff` | Cards, inputs, chat bubbles           |
| `pink`   | `#ff6fb5` | Hero and the brand's lead colour      |
| `yellow` | `#ffe14a` | Main buttons, and dates that are held |
| `lime`   | `#b6ff3c` | Paid, confirmed, success              |
| `cyan`   | `#4dd8ff` | How it works, information             |
| `orange` | `#ff7a1a` | Needs a person, problems              |

- Text on every bright colour is `ink`, never white. White text appears only on `ink`.
- Give each section one background colour. Neighbouring sections never share a colour.
- Inside a section, use white plus at most two accents.
- `yellow`, `lime` and `orange` keep their status meaning in any product picture, always with a text label.
- One palette in light and dark mode. Set `color-scheme: light`.
- No gradients, blurred shadows, glass effects, pastels or beige backgrounds.

### Theme file

Put this in `src/app.css`:

```css
@import 'tailwindcss';
@import '@fontsource/archivo-black';
@import '@fontsource-variable/archivo';

@theme {
	--color-ink: #111111;
	--color-pink: #ff6fb5;
	--color-yellow: #ffe14a;
	--color-lime: #b6ff3c;
	--color-cyan: #4dd8ff;
	--color-orange: #ff7a1a;
	--font-display: 'Archivo Black', Impact, sans-serif;
	--font-sans: 'Archivo Variable', system-ui, sans-serif;
}

:root {
	color-scheme: light;
}

body {
	background: #ffffff;
	color: var(--color-ink);
	font-family: var(--font-sans);
	font-size: 1.0625rem;
	line-height: 1.55;
}

@utility brutal {
	border: 3px solid var(--color-ink);
	border-radius: 4px;
	box-shadow: 6px 6px 0 var(--color-ink);
}

@utility brutal-sm {
	border: 2px solid var(--color-ink);
	border-radius: 4px;
	box-shadow: 3px 3px 0 var(--color-ink);
}

@utility press {
	transition:
		transform 120ms,
		box-shadow 120ms;
	&:hover {
		transform: translate(2px, 2px);
		box-shadow: 4px 4px 0 var(--color-ink);
	}
	&:active {
		transform: translate(6px, 6px);
		box-shadow: 0 0 0 var(--color-ink);
	}
}

:focus-visible {
	outline: 4px solid var(--color-ink);
	outline-offset: 3px;
}
.on-ink :focus-visible {
	outline-color: var(--color-yellow);
}

@media (prefers-reduced-motion: reduce) {
	*,
	*::before,
	*::after {
		animation: none !important;
		transition: none !important;
	}
}
```

### Type

- Hero title: `font-display`, `clamp(2.75rem, 8vw, 6rem)`, line height 0.95.
- Section titles: `font-display`, `clamp(2rem, 5vw, 3.5rem)`, line height 1.
- Card titles: `text-xl font-extrabold`. Body: 17px, under 65 characters a line. Nothing under 14px.
- Sentence case everywhere. No all-caps labels and no numbered eyebrows such as 01, 02, 03.
- Check that the ₦ sign looks right in the chosen fonts.

### Shape and layout

- Sections run the full width, divided by a 3px `ink` border. Content sits in `max-w-6xl` with at least 20px side padding.
- Use `py-16 md:py-24` for sections and `p-6` for cards.
- Mix the layouts: split, wide panel, uneven grid, big list. Don't repeat three equal cards.
- Tilt one or two decorative stickers per page by up to 3 degrees. Never tilt text people need to read or use.
- Leave room for the hard shadow so no container cuts it off.
- Draw pictures in HTML, CSS or simple inline SVG with thick outlines: keys, tags, a desk bell, chat bubbles. No stock photos, emoji icons or AI-looking robots.

## The page, in order

| Section             | Colour | Content                                                                                                                |
| ------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------- |
| Header              | White  | Concia wordmark, 3 links, "Book a demo"                                                                                |
| Hero                | Pink   | Tagline, one sentence, main button, and the interactive chat                                                           |
| The missed message  | Ink    | The same 11:42pm message on two evenings: unanswered until morning, or answered, held and paid. Label it as an example |
| How it works        | Cyan   | Guest asks, dates held, payment confirmed                                                                              |
| What the owner sees | White  | Mock calendar, unpaid hold, "needs a person" alert, recovered bookings                                                 |
| House rules         | Lime   | It never invents a price, accepts a payment screenshot or double-books, and it hands difficult chats to staff          |
| Getting started     | Yellow | Share details, connect WhatsApp and Paystack, test together, go live with staff approving replies                      |
| Questions           | White  | Uses `<details>`; see below                                                                                            |
| Final call          | Orange | One line and the demo button                                                                                           |
| Footer              | Ink    | Contact, privacy link, WhatsApp disclaimer                                                                             |

### The hero chat

This is the one memorable feature. Put a chat beside a rack of room keys. Three buttons, "Guest asks", "Dates held" and "Paid", move both together: the 2-bed key tag goes from white "Free" to yellow "Held for 30 min" to lime "Paid". Start on "Dates held" so the picture makes sense before anyone taps. It must be readable without JavaScript.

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

If `whatsapp` in `site.js` is empty, demo buttons go to `#contact`, which shows a dashed box saying "WhatsApp number to be added". Never make up a number or email. Once it is filled in, buttons open `https://wa.me/<number>` with a short message ready to send. Before launch, tell the user about any placeholder still showing.

## Accessibility

- Use real headings in order, landmarks, and real buttons and links.
- Tap targets are at least 44px. The focus outline stays visible.
- The three chat buttons use `aria-pressed`, and changes are announced politely.
- Text contrast is at least 4.5:1. Colour never carries meaning alone.

## Done means

1. `npm run build` succeeds with no warnings that affect users.
2. Checked in a browser at 375px, 768px and 1280px: no sideways scroll, clipped shadows or overlapping text.
3. Every link and button works by keyboard, and the browser console has no errors.
4. The first phone screen shows the tagline, what Concia does and the demo button.
5. There are no invented claims, and all placeholders have been reported to the user.
