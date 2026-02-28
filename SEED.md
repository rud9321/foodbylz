# Seed Data – Populate Dummy Data for Development

Use this guide to populate the database with dummy data so you can test the app (menus, tables, customers, inventory, etc.) without manual setup.

---

## Prerequisites

1. **MongoDB**  
   - Running locally (e.g. `mongodb://localhost:27017`) or set `MONGODB_URI` in the backend.

2. **Bylzz-backend**  
   - In the `Bylzz-backend` repo:
   - `npm install`
   - `npm start`  
   - API should be available at **`http://localhost:5001`** (or the URL in your Angular `environment.api`).

3. **Food billing app (this repo)**  
   - On your dev branch:
   - `npm install`
   - `npm start`  
   - App should be available at **`http://localhost:4200`**.

---

## How to Call the Seed and Populate Data

1. Open the app in the browser:  
   **`http://localhost:4200`**

2. Go to the **Seed** page:  
   **`http://localhost:4200/seed`**

3. Click **“Run Seeder”**.

4. Wait for the success message.  
   - If you see an error, check the browser console and ensure the backend is running and MongoDB is up.  
   - Some errors (e.g. duplicate key) can occur if you run the seed multiple times and the backend does not support upsert; in that case use a fresh DB or clear collections before re-seeding.

---

## What Gets Seeded

The seed creates dummy data for:

- **Categories** (e.g. Pizza, Drinks, Desserts)
- **Quantity types** (Piece, Plate, Bottle)
- **Sub-quantity types** (Regular, Large)
- **Products** (e.g. Margherita Pizza, Coke 500ml)
- **Product prices** (with short codes)
- **Taxes** (e.g. GST 5%, Service Charge 10%)
- **Customers** (e.g. Walk-in Guest)
- **Floors** (Ground Floor, First Floor)
- **Dine tables** (Table 1, Table 2)
- **Chairs**
- **Inventory quantity types** (Kg, Litre)
- **Inventory main food** (e.g. Mozzarella Cheese, Coke Crate)
- **Inventory–product links** (recipes/usage)

All of this is sent to the Bylzz-backend API; the backend and MongoDB must be running for the seed to succeed.

---

## Dev Branch Notes

- Keep the backend URL in `src/app/environment/environment.ts` (e.g. `api: 'http://localhost:5001/'`) in sync with where your backend runs.
- The seed page is intended for **development/testing**. Do not expose it in production or rely on it for production data.
- To re-seed from scratch, either use a fresh database or clear the relevant collections in MongoDB before running the seed again.
