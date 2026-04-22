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
- `machine-type` — Generic machine reference (kept for backward compatibility; links from projects/materials)
- `laser-cutter` — Laser machines (CO2/Fiber/Diode/UV/MOPA) with power, wavelength, work area, air assist, rotary, autofocus, etc.
- `cnc-router` — CNC routing machines with spindle type/power, RPM, work area, Z travel, ATC, coolant, collets
- `fdm-printer` — FDM/FFF 3D printers with build volume, nozzle temp, bed temp, extruder type, layer heights, ABL
- `resin-printer` — Resin 3D printers (MSLA/DLP/SLA) with build volume, XY/Z resolution, UV wavelength, light source
- `three-d-scanner` — 3D scanners with scan method, scan volume, accuracy, output formats, color/texture capture
- `vinyl-cutter` — Vinyl plotters with cutting force, width, media thickness, speed, print-and-cut
- `cnc-router-bit` — CNC router bits with diameter, shank, flutes, cut direction, bit type, geometry, material, coating
- `cnc-tool-holder` — CNC tool holders with holder type, taper standard, collet range, gauge length, max RPM, balance grade
- `base-material` — Raw material science data (aluminum, ABS, steel, copper, wood, etc.) with density, tensile/yield strength, hardness, thermal/electrical properties, MSDS sheets
- `material` — Sheet stock / cut material inventory (plywood, acrylic, etc.) with variants and machine compatibility
- `material-item` — Pre-made/pre-cut items (business card blanks, etc.) linked to a base material
- `company` — Company entries
- `plugin::users-permissions.user` — Extended with display_name, avatar (image), about (text)

## Shared Components
- `shared/card` — Display card: name, slug, tagline, description, image (used on every collection)
- `shared/purchaseable` — Commercial info for buyable items: manufacturer, model, SKU, barcode, retail_price, MSRP, currency, available, purchase_url, warranty_months (used on all machine/product/material collections)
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
- `shared/machine-common` — Universal machine specs: footprint (dimensions), weight, connectivity (JSON array), electrical (voltage/amperage/phase), dust collection (required + CFM), compressed air (required + PSI), noise level
- NOTE: `shared/card` and `shared/purchaseable` are on every major collection. Machine collections (laser-cutter, cnc-router, fdm-printer, resin-printer, three-d-scanner, vinyl-cutter, machine-type) no longer have top-level manufacturer/model — those fields moved into the `purchaseable` component.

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
- All specialized machine collections (laser-cutter, cnc-router, fdm-printer, resin-printer, three-d-scanner, vinyl-cutter) also use self-referential parent/child relations
- FDM printer filament diameter enum uses "dia_1_75" and "dia_2_85" (Strapi v5 enum values must start with a letter)
- `three-d-scanner` folder name avoids leading digit; singularName is `three-d-scanner`, displayName is "3D Scanner"
- Projects link to specialized machines via manyToMany fields: `laser_cutters`, `cnc_routers`, `fdm_printers`, `resin_printers`, `three_d_scanners`, `vinyl_cutters` (in addition to legacy `required_tools` → machine-type)
- Materials link to specialized machines via: `compatible_laser_cutters`, `compatible_cnc_routers`, `compatible_fdm_printers`, `compatible_resin_printers`, `compatible_three_d_scanners`, `compatible_vinyl_cutters` (in addition to legacy `compatible_machines` → machine-type)
- All specialized machine schemas carry inverse `projects` and `compatible_materials` manyToMany back-relations
