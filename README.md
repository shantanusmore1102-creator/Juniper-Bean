# Juniper & Bean Cafe — Website

A responsive, six-page café website built with plain HTML, CSS and JavaScript. It has a filterable and searchable menu, a cart that remembers your order, a gallery, and a contact page.

**Live site:** https://shantanusmore1102-creator.github.io/PulsarGrid-website/

---

## About

Juniper & Bean is a neighbourhood coffee house. The site presents the café — its story, its menu, its space — and lets visitors build an order and send a note. It is a front-end project: there is no server, no database and no build step.

---

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Hero section with the tagline, "Explore our menu" and "Our story" links |
| About | `about.html` | Story section with images, plus three guest testimonials |
| Menu | `menu.html` | 9 dishes, category filters and a live search box |
| Gallery | `gallery.html` | Four café photos in a mosaic grid |
| Cart | `cart.html` | Full-page cart with quantity controls, remove button and total |
| Contact | `contact.html` | Address, opening hours, phone and email, plus a contact form |

Every page shares the same header (with hamburger navigation on mobile and a cart icon with a live item count) and the same footer.

---

## Features

- **Menu filtering** — filter by All, Coffee, Tea, Breakfast or Bakes.
- **Live search** — searches the dish name, description and category as you type, and combines with the active filter.
- **Add to cart** — every dish has an "Add to cart" button; a toast confirms the action.
- **Cart that persists** — the cart is saved in `localStorage` under the key `juniperBeanCart`, so it survives a page reload and works across all pages.
- **Quantity controls** — increase, decrease or remove items; totals update instantly.
- **Cart drawer** — the header cart icon opens a slide-out cart with an overlay; it closes with the Escape key, the overlay or the close button.
- **Prices in rupees** — formatted with `Intl.NumberFormat("en-IN", { currency: "INR" })`.
- **Responsive layout** — desktop, tablet and mobile, with a hamburger menu below the breakpoint.
- **Small touches** — sticky header on scroll, smooth scrolling, active nav link highlight, auto-updating copyright year, and ARIA labels on controls.

---

## Tech stack

- **HTML5** — semantic markup, one file per page
- **CSS3** — custom properties (variables), flexbox and grid, no framework
- **Vanilla JavaScript** — no libraries, no bundler, no dependencies
- **Google Fonts** — Cormorant Garamond (headings) and DM Sans (body)
- **Unsplash** — all photographs are hot-linked from images.unsplash.com

---

## Project structure

```
PulsarGrid-website/
├── index.html      # Home
├── about.html      # About + testimonials
├── menu.html       # Menu with filters and search
├── gallery.html    # Photo gallery
├── cart.html       # Full cart page
├── contact.html    # Contact details and form
├── script.js       # Menu data, cart logic, filters, nav, toasts
└── style.css       # All styling and the colour palette
```

---

## Run it locally

No installation needed.

1. Download or clone the repository.
2. Open `index.html` in a browser — or, for the best result, serve the folder:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

Or with VS Code, use the **Live Server** extension.

---

## Customising the menu

All dishes live in one array at the top of `script.js`:

```js
const menuItems = [
  {
    id: 1,
    name: "Honey Cinnamon Latte",
    category: "coffee",
    price: 180,
    description: "Espresso, steamed milk, local honey and cinnamon.",
    image: "https://images.unsplash.com/..."
  },
  // ...
];
```

To change the menu, edit the objects in this array. Keep each `id` unique, and set `category` to one of `coffee`, `tea`, `breakfast` or `bakes` so the filters keep working. Prices are plain numbers in rupees.

The current menu has 9 items: 3 coffee, 2 tea, 2 breakfast and 2 bakes.

---

## Colour palette

Defined as CSS variables in the `:root` block of `style.css`:

| Variable | Hex | Used for |
| --- | --- | --- |
| `--forest` | `#17382c` | Primary green — buttons, headings |
| `--forest-dark` | `#0e2a20` | Dark green — header on inner pages, hover states |
| `--sage` | `#78917b` | Muted green — eyebrow labels |
| `--cream` | `#f6f0df` | Page background |
| `--cream-dark` | `#eadfc5` | Lighter accents |
| `--gold` | `#c69d5d` | Gold accents — emphasis, cart badge |
| `--ink` | `#1d2a24` | Body text |
| `--white` | `#fffdf7` | Text on dark backgrounds |

---

## Café details

- **Address:** 42, Juniper Lane, Beancity, Pune
- **Hours:** Mon–Fri 10am–9pm · Sat–Sun 9am–11pm
- **Email:** visitus@juniperandbean.com
- **Phone:** (020) 7946 0182

Update these in `contact.html` (and the footer if you add them there).

---

## Notes and limitations

- **Checkout is a demo.** The Checkout button shows the total in a toast and does not take payment or place an order.
- **The contact form does not send anything.** It shows a thank-you message and clears the form; there is no backend or email service connected.
- **Images are hot-linked from Unsplash.** If an image stops loading, replace its URL with a local file in an `images/` folder.
- **Social links are placeholders.** The Instagram and Facebook links point to the networks' home pages — swap in the café's real profiles.
- **Cart data is local to each browser.** Clearing browser data clears the cart.

---

## Credits

- Photographs from [Unsplash](https://unsplash.com)
- Fonts from [Google Fonts](https://fonts.google.com) — Cormorant Garamond and DM Sans
- Built as a college project by Shantanu More

---

## License

Open for personal and educational use. Please keep the image and font credits.
