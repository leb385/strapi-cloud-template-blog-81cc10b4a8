# Strapi CMS Project

## Overview
A Strapi v5 headless CMS for a maker/fabrication platform. It manages projects, materials, machines, companies, and CNC tooling.

## Tech Stack
- **Framework**: Strapi v5.34.0
- **Runtime**: Node.js 20
- **Database**: SQLite (better-sqlite3) stored at `.tmp/data.db`
- **Package Manager**: npm
- **Port**: 5000

## Collections
All collections use `shared.card` as the primary identity component (name, slug, tagline, description, image). Top-level `name`/`slug`/`description` fields have been removed in favour of the card component for consistency.

- `category` — Project categories; card + projects relation
- `about` — Single type about page (title + rich blocks)
- `global` — Single type global site settings (siteName, siteDescription, favicon, defaultSeo)
- `project` — Maker/fabrication projects; card, visibility, difficulty, estimated_minutes, added_by (user), categories, machines, required_materials, tutorial_steps, design_files, cover_image
- `machine` — All fabrication machines; card, category enum, specs dynamic zone, purchaseable, machine_common, images, parent/children self-relation, projects/compatible_materials/compatible_bits/supported_tool_holders relations
- `base-material` — Raw material science data; card, material_family, physical/mechanical/thermal/electrical properties, msds_sheet, notes, images, compatible_router_bits relation
- `material` — Sheet stock inventory; card, material_category, subcategory, color/color_hex, compatible_machines, dimensions, variants, purchaseable, product_info, images, specs dynamic zone
- `cnc-router-bit` — CNC router bits; card, diameter_mm, shank, flutes, cut_direction, bit_type, geometry, bit_material, coating, lengths, max_rpm, purchaseable, images, compatible_machines, cuttable_materials
- `cnc-tool-holder` — CNC tool holders; card, holder_type, taper_standard, taper_size, collet_range, gauge_length, max_rpm, balance_grade, purchaseable, images, compatible_machines
- `company` — Manufacturers, suppliers, retailers, project sources; card, website, specs dynamic zone
- `plugin::users-permissions.user` — Extended with display_name, avatar (image), about (text)

## Machine Specs Components (machine-specs category)
Each component is added to the `specs` dynamic zone on the `machine` collection:
- `machine-specs/laser-specs` — Laser Cutter: laser_type, wavelength_nm, power_w, work_area, max_speed_mm_per_min, air_assist, rotary_attachment, enclosure, pass_through, autofocus, camera, chiller_required
- `machine-specs/cnc-specs` — CNC Router: spindle_type, spindle_power_w, max/min_rpm, work_area, z_travel_mm, atc, controller, supported_collets, flood/mist_coolant
- `machine-specs/fdm-printer-specs` — FDM Printer: build_volume, nozzle_diameter_mm, max nozzle/bed temps, heated_bed, filament_diameter_mm (dia_1_75/dia_2_85), extruder_type, extruder_count, max_print_speed, layer heights, auto_bed_leveling, enclosure
- `machine-specs/resin-printer-specs` — Resin Printer: print_technology, build_volume, xy/z_resolution_um, uv_wavelength_nm, light_source, max_lift_speed_mm_per_min, fep_film
- `machine-specs/three-d-scanner-specs` — 3D Scanner: scan_method, scan_volume, accuracy_mm, point_accuracy_mm, output_formats (json), color_capture, texture_capture
- `machine-specs/vinyl-cutter-specs` — Vinyl Cutter: max_cutting_force_g, max_cutting_width_mm, max_media_thickness_mm, max_cutting_speed_mm_per_s, blade_offset_mm, print_and_cut

## Material Specs Components (material-specs category)
Each component is added to the `specs` dynamic zone on the `material` collection:
- `material-specs/plywood-specs` — Wood panels: panel_type, wood_species, grade, core_type, surface_finish, formaldehyde_class, moisture_content_percent, fire_rating, tongue_and_groove
- `material-specs/acrylic-specs` — Plastic sheets: plastic_type, cast_or_extruded, uv_resistant, optical_grade, light_transmittance_percent, impact_resistant, flame_rating
- `material-specs/metal-sheet-specs` — Metal stock: metal_type, alloy_grade, temper, surface_finish, magnetic, weldable
- `material-specs/resin-specs` — Casting/coating resin: resin_type, mix ratios (volume+weight), pot_life_min, cure_time_hours, demolding_time_hours, shore_hardness, max_pour_depth_mm, heat_resistant_c, uv_stabilized, food_safe, self_leveling
- `material-specs/filament-specs` — 3D printing filament: material_type, diameter_mm (dia_1_75/dia_2_85), print/bed temp ranges, requires_drying, drying_temp/time, spool_weight_g, food_safe
- `material-specs/fabric-specs` — Textiles: fabric_type, fiber_content, weave, weight_gsm, width_mm, stretch, waterproof, fire_retardant, thread_count
- `material-specs/foam-specs` — Foam products: foam_type, cell_structure, density_kg_per_m3, ild_hardness, fire_rating, max_service_temp_c, antimicrobial
- `material-specs/leather-specs` — Leather stock: leather_type, tanning_method, finish, min/max thickness_mm, water_resistant

## Company Specs Components (company-specs category)
Each component is added to the `specs` dynamic zone on the `company` collection:
- `company-specs/manufacturer-specs` — country_of_origin, founded_year, hq_address, authorized_dealer, support_email, support_phone, warranty_info, certifications (json)
- `company-specs/supplier-specs` — supply_regions (json), lead_time_days min/max, minimum_order_quantity, minimum_order_value, shipping_methods (json), dropshipping_available, net_terms
- `company-specs/retailer-specs` — store_type (Online/Brick and Mortar/Both), regions_served (json), return_window_days, return_policy, price_match, loyalty_program
- `company-specs/project-source-specs` — source_url, license_type (MIT/CC0/CC BY/etc.), original_author, is_remix, original_source_url

## Shared Components
- `shared/card` — Display card: name, slug (uid), tagline, description, image — **primary identity on all collections**
- `shared/purchaseable` — Commercial info: manufacturer, model, SKU, barcode, retail_price, MSRP, currency, available, purchase_url, warranty_months
- `shared/seo` — SEO metadata
- `shared/media` — Single media embed
- `shared/quote` — Pull quote
- `shared/rich-text` — Rich text block
- `shared/slider` — Image slider
- `shared/product-info` — Brand, SKU, price, currency, weight, diameter, availability, purchase URL (filament/material specific)
- `shared/dimensions` — Width, height, depth, thickness, unit (mm/cm/in/ft)
- `shared/material-variant` — Variant name + dimensions + product info
- `shared/material-quantity` — Material relation + quantity + unit + notes (used in project required_materials)
- `shared/tutorial-step` — Step title, instructions (blocks), tips, media, repeatable sub-steps
- `shared/tutorial-sub-step` — Sub-step title, instructions, media
- `shared/design-file` — File attachment, format (SVG/DXF/AI/EPS/PDF/STL/G-Code), software, notes
- `shared/machine-feature` — Single feature name string (orphaned — no longer referenced by any collection)
- `shared/machine-common` — Universal machine specs: footprint, weight, connectivity, electrical, dust collection, compressed air, noise level

## Project Structure
- `src/api/` - All collection types (controller/routes/services/schema per collection)
- `src/components/shared/` - Shared component JSON schemas
- `src/components/machine-specs/` - Machine-type-specific spec components for the dynamic zone
- `src/components/material-specs/` - Material-type-specific spec components for the dynamic zone
- `src/components/company-specs/` - Company-type-specific spec components for the dynamic zone
- `src/admin/` - Admin panel customizations
- `config/` - Server, database, middleware, and plugin configuration
- `data/` - Seed data and sample uploads
- `scripts/seed.js` - Database seeding script
- `.tmp/data.db` - SQLite database file (auto-created)

## Running the App
- **Development**: `npm run develop` (starts on port 5000 with auto-reload)
- **Build admin**: `npm run build`
- **Production**: `npm run start`

## Configuration
- Environment variables are managed via Replit secrets/env vars
- Key vars: HOST, PORT, APP_KEYS, API_TOKEN_SALT, ADMIN_JWT_SECRET, TRANSFER_TOKEN_SALT, JWT_SECRET
- CORS configured to allow all origins for Replit proxy compatibility
- Vite `allowedHosts: true` set in `src/admin/vite.config.js`

## Notes
- Strapi v5 enum values must start with a letter — "3D Scanner" → "Scanner3D"; FDM diameter → "dia_1_75" / "dia_2_85"
- All collections use `shared.card` for name/slug/tagline/description/image — do NOT add standalone `name`/`slug` fields to new collections
- Machine `category` enum and `specs` dynamic zone component should match (e.g. "CNC" → cnc-specs)
- Material `material_category` enum and `specs` dynamic zone component should match (e.g. "Wood" → plywood-specs)
- Company `specs` dynamic zone selects the company's role: manufacturer, supplier, retailer, or project source
- CNC relations (compatible_bits, supported_tool_holders) live at machine top-level — Strapi components cannot hold relations
- Machine collection is self-referential (parent/children) for model variants
- better-sqlite3 native module must be rebuilt if Node.js version changes (`npm rebuild better-sqlite3`)
