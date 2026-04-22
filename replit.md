# Strapi CMS Project

## Overview
A Strapi v5 headless CMS for a maker/fabrication platform. It manages projects, materials, machines, filaments, and blog content.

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
- `project` — Maker/fabrication projects with difficulty, steps, materials, design files, visibility (Public/Private), added_by user relation, categories, machines
- `machine` — All fabrication machines in a single collection; category enum selects machine type; `specs` dynamic zone holds type-specific fields (laser, CNC, FDM, resin, scanner, vinyl)
- `filament` — 3D printing filaments with material type, temps, product info
- `cnc-router-bit` — CNC router bits with diameter, shank, flutes, cut direction, bit type, geometry, material, coating; links to compatible machines + cuttable base-materials
- `cnc-tool-holder` — CNC tool holders with holder type, taper standard, collet range, gauge length, max RPM, balance grade; links to compatible machines
- `base-material` — Raw material science data (aluminum, ABS, steel, copper, wood, etc.) with density, tensile/yield strength, hardness, thermal/electrical properties, MSDS sheets
- `material` — Sheet stock / cut material inventory (plywood, acrylic, metal, resin, filament, fabric, foam, leather, etc.) with variants, machine compatibility, and a `specs` dynamic zone for type-specific properties
- `material-item` — Pre-made/pre-cut items (business card blanks, etc.) linked to a base material
- `company` — Company entries
- `plugin::users-permissions.user` — Extended with display_name, avatar (image), about (text)

## Machine Specs Components (machine-specs category)
Each component is added to the `specs` dynamic zone on the `machine` collection:
- `machine-specs/laser-specs` — Laser Cutter: laser_type (CO2/Fiber/Diode/UV/MOPA), wavelength_nm, power_w, work_area, max_speed_mm_per_min, air_assist, rotary_attachment, enclosure, pass_through, autofocus, camera, chiller_required
- `machine-specs/cnc-specs` — CNC Router: spindle_type, spindle_power_w, max/min_rpm, work_area, z_travel_mm, automatic_tool_changer, atc_positions, controller, supported_collets, flood/mist_coolant
- `machine-specs/fdm-printer-specs` — FDM Printer: build_volume, nozzle_diameter_mm, max nozzle/bed temps, heated_bed, filament_diameter_mm (enum), extruder_type, extruder_count, max_print_speed, layer heights, auto_bed_leveling, enclosure
- `machine-specs/resin-printer-specs` — Resin Printer: print_technology (MSLA/DLP/SLA/MLSA), build_volume, xy/z_resolution_um, uv_wavelength_nm, light_source, max_lift_speed_mm_per_min, fep_film
- `machine-specs/three-d-scanner-specs` — 3D Scanner: scan_method, scan_volume, accuracy_mm, point_accuracy_mm, output_formats (json), color_capture, texture_capture
- `machine-specs/vinyl-cutter-specs` — Vinyl Cutter: max_cutting_force_g, max_cutting_width_mm, max_media_thickness_mm, max_cutting_speed_mm_per_s, blade_offset_mm, print_and_cut

## Material Specs Components (material-specs category)
Each component is added to the `specs` dynamic zone on the `material` collection. Pick the one matching the material_category:
- `material-specs/plywood-specs` — Wood panels: panel_type (Plywood/MDF/OSB/HDF/Particleboard/Hardboard/Bamboo), wood_species, grade, core_type, surface_finish, formaldehyde_class, moisture_content_percent, fire_rating, tongue_and_groove
- `material-specs/acrylic-specs` — Plastic sheets: plastic_type (Acrylic/Polycarbonate/PETG/PVC/HDPE/LDPE/Polypropylene/Styrene), cast_or_extruded, uv_resistant, optical_grade, light_transmittance_percent, impact_resistant, flame_rating
- `material-specs/metal-sheet-specs` — Metal stock: metal_type (Aluminum/Steel/Stainless Steel/Copper/Brass/Bronze/Titanium), alloy_grade, temper, surface_finish, magnetic, weldable
- `material-specs/resin-specs` — Casting/coating resin: resin_type (Epoxy/Polyurethane/Polyester/UV Resin/Silicone), mix ratios (volume+weight), pot_life_min, cure_time_hours, demolding_time_hours, shore_hardness, max_pour_depth_mm, heat_resistant_c, uv_stabilized, food_safe, self_leveling
- `material-specs/filament-specs` — 3D printing filament: material_type (PLA/ABS/PETG/TPU/etc.), diameter_mm (dia_1_75/dia_2_85), print/bed temp ranges, requires_drying, drying_temp/time, spool_weight_g, food_safe
- `material-specs/fabric-specs` — Textiles: fabric_type (Natural/Synthetic/Blended/Non-Woven), fiber_content, weave, weight_gsm, width_mm, stretch (None/Two-Way/Four-Way), waterproof, fire_retardant, thread_count
- `material-specs/foam-specs` — Foam products: foam_type (EVA/Polyurethane/Polystyrene/Neoprene/etc.), cell_structure (Open/Closed Cell), density_kg_per_m3, ild_hardness, fire_rating, max_service_temp_c, antimicrobial
- `material-specs/leather-specs` — Leather stock: leather_type (Full Grain/Top Grain/Genuine/Bonded/Suede/Vegan/Faux), tanning_method, finish (Aniline/Semi-Aniline/Pigmented/Nubuck/Pull-Up), min/max thickness_mm, water_resistant

## Shared Components
- `shared/card` — Display card: name, slug, tagline, description, image (used on every collection)
- `shared/purchaseable` — Commercial info for buyable items: manufacturer, model, SKU, barcode, retail_price, MSRP, currency, available, purchase_url, warranty_months (used on all machine/product/material collections)
- `shared/seo` — SEO metadata
- `shared/media` — Single media embed
- `shared/quote` — Pull quote
- `shared/rich-text` — Rich text block
- `shared/slider` — Image slider
- `shared/product-info` — Brand, SKU, price, currency, weight, diameter, availability, purchase URL (filament/material/material-item specific)
- `shared/dimensions` — Width, height, depth, thickness, unit (mm/cm/in/ft)
- `shared/material-variant` — Variant name + dimensions + product info
- `shared/material-quantity` — Material/item relation + quantity + unit + notes (used in project required_materials)
- `shared/tutorial-step` — Step title, instructions (blocks), tips, media, repeatable sub-steps
- `shared/tutorial-sub-step` — Sub-step title, instructions, media
- `shared/design-file` — File attachment, format (SVG/DXF/AI/EPS/PDF/STL/G-Code), software, notes
- `shared/machine-common` — Universal machine specs: footprint (dimensions), weight, connectivity (JSON array), electrical (voltage/amperage/phase), dust collection (required + CFM), compressed air (required + PSI), noise level

## Project Structure
- `src/api/` - All collection types (controller/routes/services/schema per collection)
- `src/components/shared/` - All shared component JSON schemas
- `src/components/machine-specs/` - Machine-type-specific spec components for the dynamic zone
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
- Strapi v5 enum values must start with a letter — "3D Scanner" is invalid so category uses "Scanner3D"; FDM diameter uses "dia_1_75" / "dia_2_85"
- The `machine` collection uses a `specs` dynamic zone — pick the matching spec component for each machine type; category enum and spec block should match (e.g. "CNC" → CNC Router Specs)
- Machine collection is self-referential (parent/children) for representing model variants
- CNC-specific relations (compatible_bits → cnc-router-bit, supported_tool_holders → cnc-tool-holder) live at the top level of the machine collection because Strapi components cannot hold relations
- Projects link to machines via single `machines` manyToMany → api::machine.machine
- Materials link to machines via single `compatible_machines` manyToMany → api::machine.machine
- Material items link to machines via `compatible_machines` → api::machine.machine (unidirectional)
- CNC router bits link to machines via `compatible_machines` → api::machine.machine (mappedBy: compatible_bits)
- CNC tool holders link to machines via `compatible_machines` → api::machine.machine (mappedBy: supported_tool_holders)
