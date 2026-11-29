# Zaika – Dine-in ordering app

A customer-first restaurant ordering app inspired by Zomato. Guests log in, scan the QR code on their table, browse a menu with protein, ingredients and ratings, order from their seat and pay at the table, online or by card. Staff get a floor map, order list, kitchen display and tonight's stats.

> **Status: front-end demo.** Logins and payments are simulated, and orders are stored in the browser (`localStorage`). See [Roadmap](#roadmap) for the real backend.

## Features

**Customer**
- Landing page, demo login (Gmail, Instagram, X, email)
- Table QR scanner (camera) with a manual table picker as fallback; every order is linked to its table number
- Menu with veg / non-veg filter, categories, High protein, Rated 4.5+, Bestsellers, allergen filters and search
- "Most suggested", "Most liked by guests" and "Top rated" sections
- Per-dish protein, calories, ingredients and allergens
- Cart and checkout with GST, paying **at the table**, **online (demo UPI)** or **card (demo)**
- Live order status on the confirmation page
- Chatbot: suggests dishes by mood and taste (simple rule-based version in this repo)

**Staff** (open the site with `?staff` in the URL, e.g. `http://localhost:3000/?staff`)
- Floor: tables T1–T8 with status; tap a table to see what it ordered
- Orders: accept, mark ready, mark served, mark paid
- Kitchen: tickets split into Tandoor, Curry and Drinks
- Tonight: orders, sales, tables in use, top dishes

## Project structure

```
zaika/
├── index.html              # Page shell and script loading order
├── css/
│   └── styles.css          # All styling (light and dark theme)
├── js/                     # Plain scripts, loaded in this order:
│   ├── data.js             # Menu data (15 dishes, ratings, protein, allergens)
│   ├── state.js            # App state and helpers
│   ├── menu-view.js        # Navigation, dish cards, filters, menu screen
│   ├── pages.js            # Landing, login, scan, table QR codes, checkout, confirmation
│   ├── scanner.js          # Camera QR scanning
│   ├── app.js              # Router and event handlers
│   ├── bot.js              # Chatbot (rule-based fallback; AI hook for claude.ai)
│   ├── staff.js            # Staff screens and order placement
│   ├── claude-runtime.js   # Optional: shared DB/roles on claude.ai (safe to delete)
│   ├── local-store.js      # localStorage orders, synced across tabs
│   └── main.js             # Start-up
├── .github/workflows/pages.yml   # Deploys to GitHub Pages on push to main
├── package.json
├── LICENSE
└── README.md
```

## Run locally

No build step. The camera needs `https` or `localhost`, so use a tiny server instead of opening the file directly:

```bash
npx serve .          # then open http://localhost:3000
# or
python3 -m http.server 3000
```

Try it: log in → pick Table 5 → add dishes → checkout → place order. Open a second tab at `http://localhost:3000/?staff` to run the kitchen; the customer tab updates as you change the order status.

## Deploy to GitHub Pages

1. Push to the `main` branch.
2. In the repository go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow publishes the site on every push.

## Roadmap

- [ ] Backend: Node.js + Express + MongoDB, JWT login with separate customer and staff roles
- [ ] Real social login (Google, Instagram, X OAuth)
- [ ] Orders in the database with live updates over WebSockets
- [ ] Real payments (Razorpay or Stripe) instead of the demo options
- [ ] AI chatbot through a server-side Claude API call using the live menu
- [ ] Admin: edit the menu, per-table QR printing, call-waiter button, reviews

## Known limits

- Demo login and demo payments: nothing is verified or charged.
- Orders live in `localStorage`, so they are per browser and are not secure. Anyone can open `?staff`.
- The chatbot here only matches simple moods and tastes and cannot place orders. The smart version needs a backend or the claude.ai runtime.

## License

MIT
