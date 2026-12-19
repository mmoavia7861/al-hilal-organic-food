# AL HILAL ORGANIC FOOD — Website
Next.js 16.5.3 + React 19.3.1 + Tailwind 4 + GSAP + Lucide. Cream + Honey Amber + Brown.
Local preview only — domain/hosting later (alhilalorganicfood.com was RDAP-available 2026-12-18).

## Run
```bash
cd ~/workspace/al-hilal-organic-food/site
npm install   # if node_modules missing
npm run build
npm run start # http://localhost:3100
# or dev: npm run dev
```
## Admin
Open http://localhost:3100/admin — first run asks to **set the admin password** (min 8 chars, stored scrypt-hashed in DB; no default password).
Admin (English): Dashboard, Products & Prices (add/edit/delete, sizes+prices, active toggle), Orders (status Pending→Delivered, WhatsApp customer), Settings.
Set `ADMIN_SESSION_SECRET` in `.env` before public deployment.

## Database
Real SQLite file `prisma/dev.db` (products auto-seed on first start; orders/admin/settings persist).
Runtime uses Node's built-in `node:sqlite` because npm registry downloads kept resetting (ECONNRESET) for the Prisma SQLite adapter on 2026-12-18.
`prisma/schema.prisma` mirrors all tables and package.json pins stable Prisma 7.10.1 + @prisma/adapter-better-sqlite3 — swap the repository in `src/lib/db.ts` to Prisma/Neon Postgres at deployment.

## Facts locked (do not invent)
5 products only, exact prices: Chhoti Makhi Shahad Rs4,000/kg (½kg 2,000), Desi Ghee 3,000 (1,500), Dry Fruits Honey 3,000 (1,500), Shahi Panjiri 3,000 (1,500), Shilajit Rs1,000/10g.
Free delivery + COD. Paradise City, Jhang. WhatsApp 0315-6029187. No reviews/license invented.
