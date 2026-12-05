# RetailFlow

A responsive retail management dashboard demo built with Next.js 14, React, TypeScript and custom CSS.

## Features
- Overview dashboard with revenue, transactions, customer and low-stock metrics
- Point of Sale with product search, category filters, cart quantity controls and demo checkout
- Inventory management: add/remove products, stock status and product search
- Sales history with CSV export
- Customer management: add/remove customer profiles
- Reports with revenue, units sold, inventory valuation and category stock breakdown
- Responsive mobile navigation, animations, toast feedback and localStorage persistence

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Render
Push the project to GitHub, create a Render **Web Service**, then use:
- Build command: `npm install && npm run build`
- Start command: `npm start`

## Important demo limitations
This is a front-end demo. Checkout does not process real payments. There is no backend database, authentication, tax calculation or payment gateway. Data is stored in the current browser using localStorage. For production use, connect a secure backend/database and payment provider.

Use **Reset demo data** in the sidebar to clear local browser data and restore the sample records.
