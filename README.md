# Intelligent Warehouse Inventory Automation Platform

Full-stack academic prototype for inventory tracking, shortage prediction, storage optimization, automated replenishment, RFID/barcode/IoT simulation, robot task simulation, and analytics.

## Stack
React + Vite, Node.js + Express, PostgreSQL, Docker Compose.

## Run with Docker
```bash
docker compose build
docker compose up -d
docker compose ps
```
Open http://localhost:3000.

## Local development
Create PostgreSQL database `warehouse`, run `database/schema.sql` and `database/seed.sql`, then run `npm install && npm run dev` in backend and frontend.

## API
GET /api/health, /api/dashboard, /api/products, /api/predictions, /api/storage/recommendations, /api/replenishment, /api/devices, /api/robots, /api/robots/tasks, /api/analytics. POST /api/products, /api/inventory/transaction, /api/replenishment, /api/devices/events, /api/robots/tasks.

RFID, barcode, IoT and robots are software simulations for the academic prototype.
