# Mission 12 – Online Bookstore (IS 413)

Continuation of the Mission 11 bookstore project. Built with ASP.NET Core API (backend) + React/TypeScript (frontend).

---

## New Features in Mission 12

### 1. Category Filter
- A sidebar lists all distinct book categories fetched from the API
- Clicking a category filters the book list; page numbers reset accordingly
- "All" shows every book

### 2. Shopping Cart
- Add books directly from the book list table
- Cart tracks **quantity, unit price, subtotal per item, and running total**
- Cart state persists for the full browser session (React Context)
- Cart icon in the navbar shows a live badge count
- A dismissible **cart summary banner** appears on the book list page when items are in the cart

### 3. Continue Shopping
- When navigating to the Cart page, the current page number and category are saved
- Clicking **Continue Shopping** returns the user to exactly where they left off

### 4. Bootstrap Grid Layout
- The main book list uses a two-column Bootstrap grid: sidebar (`col-md-3`) + main content (`col-md-9`)
- The cart page uses a two-column grid: cart table (`col-lg-8`) + order summary (`col-lg-4`)

---

## Two New Bootstrap Features (#notcoveredinthevideos)

### Feature 1 — `btn-group`
**Where:** `CartPage.tsx`, header row  
**Class:** `btn-group`  
The "Continue Shopping" and "Clear Cart" buttons are wrapped in a Bootstrap `btn-group`, which visually joins them into a single segmented control with shared borders. This is Bootstrap's built-in Button Group component.

### Feature 2 — `sticky-top` (on a card)
**Where:** `CartPage.tsx`, the Order Summary card; `App.tsx`, the navbar  
**Class:** `sticky-top`  
The Order Summary card on the cart page uses `sticky-top` so it stays visible in the viewport as the user scrolls through a long cart list. The navbar also uses `sticky-top` so it remains accessible while scrolling. Bootstrap's `sticky-top` applies `position: sticky; top: 0` with the correct z-index handling built in.

---

## Running the Project

### Backend
```bash
cd bookstore/backend
dotnet run
# Runs on http://localhost:5000
```

### Frontend
```bash
cd bookstore/frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

Make sure `Bookstore.sqlite` is in the `backend/` folder (same as Mission 11).
