# FinWiz

A financial visualizer and tracker built with the MERN stack.

## About

FinWiz is a small personal project built to learn and practice the MERN stack while solving a real problem: tracking daily income and expenses. It helps you record transactions and visualize your finances with charts and summaries.

## Motivation

- Learn MERN stack development by building a real app.
- Have a simple tool for tracking income and expenses.
- Visualize spending habits to improve financial awareness.

## Features (implemented)

- **Add transactions** — create income and expense entries (frontend + backend).  
- **Display transactions** — scrollable, reverse-chronological list of saved transactions (frontend + backend).  
- **Charts (basic)** — pie chart showing total income vs expense (frontend; uses Recharts).  

## Screenshot
![alt text](image.png)

## Short list of operations

- Create a new transaction (POST `/transaction`)  
- Read all transactions (GET `/transaction`)  
- Transactions are stored in MongoDB with schema: `{ amount, type: "income"|"expense", transactionAt }`  

## Tech Stack

- **Frontend:** React (Vite)  
- **Backend:** Node.js + Express  
- **Database:** MongoDB (Mongoose)  
- **Charts:** Recharts

## Local setup (short)

1. `cd backend` → `npm install` → `npm run dev` (starts Express server)  
2. `cd frontend` → `npm install` → `npm run dev` (starts React dev server)  
3. Make sure `.env` in the backend contains your `MONGO_URI`.

## Next / planned improvements

- Add categories/tags for transactions (food, rent, etc.) and category-based charts.  
- Add analytics summary cards (average spend, max transaction, monthly totals).  
- Improve styling and responsive layout.  
- Deploy backend (Heroku/Render) and frontend (Vercel/Netlify).

## Contributing / Notes

This is a personal learning project — contributions are welcome. If you contribute, please open an issue or PR describing the change.
