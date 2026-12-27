# Business Analyst sample landing page

Vue 3 (Vite) frontend, Node.js (Express) backend, PostgreSQL for form submissions.
"Clearpath Analysis" and all page copy are placeholders.

## Put it on Replit
1. Zip this folder without `node_modules`, `dist` and `.env`, then import it at https://replit.com/import (or push to GitHub and import the repo).
2. In the Replit project, add a PostgreSQL database from the Database tool. This sets `DATABASE_URL`.
3. Press **Run**. The `contacts` table is created on first start.
4. To go live, use **Publish/Deploy**. Check that the deployment has `DATABASE_URL` set.

Submissions are in the Database tool: `SELECT * FROM contacts ORDER BY created_at DESC;`

## Put it on Render
1. Push this repo to GitHub, including `render.yaml`, on the branch Render will deploy (`main`).
2. In Render, choose **New > Blueprint** and pick the repo.
3. When asked for `DATABASE_URL`, paste the pooled connection string of the Neon `production` branch (Neon Console > Connect).
4. Apply. The `contacts` table is created on first start.

The free plan sleeps when idle, so the first visit after a pause is slow.

## Run locally
    npm install
    cp -n .env.example .env   # then set DATABASE_URL if you want a real database
    npm run dev      # http://localhost:5000 (in-memory storage without DATABASE_URL)
    npm test
    npm run build && npm start   # needs DATABASE_URL in .env
