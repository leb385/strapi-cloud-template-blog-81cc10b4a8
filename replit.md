# Strapi CMS Project

## Overview
A Strapi v5 headless CMS application with a blog starter template. It includes content types for Articles, Authors, Categories, and Global settings.

## Tech Stack
- **Framework**: Strapi v5.34.0
- **Runtime**: Node.js 20
- **Database**: SQLite (better-sqlite3) stored at `.tmp/data.db`
- **Package Manager**: npm
- **Port**: 5000

## Project Structure
- `src/api/` - Content types (about, article, author, category, global)
- `src/components/` - Reusable component schemas (shared/seo, shared/media, etc.)
- `src/admin/` - Admin panel customizations
- `config/` - Server, database, middleware, and plugin configuration
- `data/` - Seed data (data.json) and sample uploads
- `scripts/seed.js` - Database seeding script
- `database/` - Database migrations
- `.tmp/data.db` - SQLite database file (auto-created)

## Running the App
- **Development**: `npm run develop` (starts on port 5000 with auto-reload)
- **Build admin**: `npm run build`
- **Production**: `npm run start`
- **Seed data**: `npm run seed:example`

## Configuration
- Environment variables are managed via Replit secrets/env vars
- Key vars: HOST, PORT, APP_KEYS, API_TOKEN_SALT, ADMIN_JWT_SECRET, TRANSFER_TOKEN_SALT, JWT_SECRET
- CORS is configured to allow all origins for Replit proxy compatibility

## First Run
On first run, Strapi will prompt you to create an admin account at `/admin`.

## Notes
- better-sqlite3 native module must be rebuilt if Node.js version changes (`npm rebuild better-sqlite3`)
- The `strapi::cors` middleware `enabled` option is deprecated in v5; it's been removed from config
