# Strapi CMS Project

## Overview
A Strapi v5 headless CMS for a maker/fabrication platform. It manages projects, materials, machine types, filaments, and blog content.

## Tech Stack
- **Framework**: Strapi v5.34.0
- **Runtime**: Node.js 20
- **Database**: SQLite (better-sqlite3) stored at `.tmp/data.db`
- **Package Manager**: npm
- **Port**: 5000

## Collections
- `category` — Project categories (manyToMany to projects for sorting/filtering)
- `about` — Single type about page
- `global` — Single type global site settings
- `project` — Maker/fabrication projects with difficulty, steps, materials, design files, visibility (Public/Private), added_by user relation, categories
- `filament` — 3D printing filaments with material type, temps, product info
- `machine-type` — Machines with parent/child hierarchy, manufacturer, model, build/footprint dimensions, features list
- `material` — Raw/sheet stock materials (plywood, acrylic, etc.) with variants and machine compatibility
- `material-item` — Pre-made/pre-cut items (business card blanks, etc.) linked to a base material
- `company` — Company entries
- `plugin::users-permissions.user` — Extended with display_name, avatar (image), about (text)

## Shared Components
- `shared/card` — Title, description, image card
- `shared/seo` — SEO metadata
- `shared/media` — Single media embed
- `shared/quote` — Pull quote
- `shared/rich-text` — Rich text block
- `shared/slider` — Image slider
- `shared/product-info` — Brand, SKU, price, currency, weight, diameter, availability, purchase URL
- `shared/dimensions` — Width, height, depth, thickness, unit (mm/cm/in/ft)
- `shared/material-variant` — Variant name + dimensions + product info
- `shared/material-quantity` — Material/item relation + quantity + unit + notes (used in project required_materials)
- `shared/tutorial-step` — Step title, instructions (blocks), tips, media, repeatable sub-steps
- `shared/tutorial-sub-step` — Sub-step title, instructions, media
- `shared/design-file` — File attachment, format (SVG/DXF/AI/EPS/PDF/STL/G-Code), software, notes
- `shared/machine-feature` — Single feature name string (repeatable on machine-type)

## Project Structure
- `src/api/` - All collection types (controller/routes/services/schema per collection)
- `src/components/shared/` - All shared component JSON schemas
- `src/admin/` - Admin panel customizations (vite.config.js allows all hosts)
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
- Vite `allowedHosts: true` set in `src/admin/vite.config.js` for Replit proxy

## Notes
- better-sqlite3 native module must be rebuilt if Node.js version changes (`npm rebuild better-sqlite3`)
- Enum values in Strapi v5 must start with a letter (e.g. "3D Printer" is invalid — use "FDM Printer")
- Machine Type uses a self-referential manyToOne/oneToMany for parent/child subtype hierarchy
