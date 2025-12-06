# Online Store Backend

Simple Node.js + MongoDB + Elasticsearch backend for an example online store.

**Quick summary:** Server exposes a small items API with full-text search via Elasticsearch and a MongoDB fallback. The repository includes a `docker-compose.yml` that brings up the app, a MongoDB instance seeded with sample data, and a single-node Elasticsearch.

**Contents:**
- `src/` — application source
- `src/routes/api.js` — API routes (`/api/items`)
- `src/controllers/itemsController.js` — controller implementing searches + dual-write to ES + Mongo
- `src/db/mongo.js` — MongoDB connection and index setup
- `src/db/es.js` — Elasticsearch client and wait helper
- `mongo-init.js` — DB init script (seeds sample items)
- `Dockerfile`, `docker-compose.yml` — containerized setup

**Prerequisites**
- Docker & Docker Compose (if running with containers)
- Node 20+ and npm (if running locally)

Getting started

1) Run with Docker (recommended)

PowerShell / CMD:

```
docker compose up --build
```

- You can hit the server using different search queries such as
- http://localhost:3000/api/items?search=toy&attributes=spiderman

This will:
- build the image, run the Node app on port `3000`
- start a MongoDB instance (port `27017`) and run `mongo-init.js` to seed sample data
- start an Elasticsearch single-node instance (port `9200`)

2) Run locally (dev)

Copy your environment variables into a `.env` file. Example variables used by the app:

```
PORT=3000
MONGO_URI=mongodb://localhost:27017/your_db_name
MONGO_USER=admin
MONGO_PASSWORD=secret
MONGO_DB=online_store
ES_NODE=http://localhost:9200
```

Install and start in development mode:

```
npm install
npm run start:dev
```

Notes on environment vars:
- The app uses `MONGO_URI` when connecting directly (see `src/db/mongo.js`). When using `docker-compose`, the compose file sets `MONGO_INITDB_ROOT_USERNAME`, `MONGO_INITDB_ROOT_PASSWORD`, and `MONGO_INITDB_DATABASE` for the container and mounts `mongo-init.js` to seed data.
- `ES_NODE` defaults to `http://elasticsearch:9200` in the container environment; change it for local runs.

API

Base path: `/api`

- GET `/api/items`
	- Query params:
		- `search` — full-text search string (applies to `name` and `description`, uses ES when available)
		- `attributes` — comma-separated list of attributes to filter by (e.g. `attributes=toy,spiderman`)
	- Returns: JSON array of items ordered by `salesCount` desc

- POST `/api/items`
	- Body (JSON): `{ name, description, salesCount?, attributes? }`
	- Behavior: inserts into MongoDB and indexes the document into Elasticsearch. Returns `{ insertedId }` on success.

Behavior and resiliency

- On startup the server attempts to connect to MongoDB and wait for Elasticsearch readiness (`src/index.js`).
- The controller (`itemsController.js`) performs searches with ES first; if ES errors, it falls back to MongoDB text/regex queries.
- When inserting items, the app writes to MongoDB and then indexes the new document in ES using Mongo's insertedId as the ES document id.

Seeding data

- `mongo-init.js` is mounted into the Mongo container via `docker-compose.yml` and runs once on first startup. It creates an `items` collection and inserts 20 sample items.


Contributing

- Open an issue or submit a PR. Keep changes small and focused. Update this README when adding endpoints or env vars.

License

This repository does not include a license file. Add one if you intend to open-source the project.

If you'd like, I can also add a `.env.example` and a short Postman/Insomnia collection for testing the endpoints.
