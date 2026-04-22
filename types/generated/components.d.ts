import type { Schema, Struct } from '@strapi/strapi';

export interface CompanySpecsManufacturerSpecs extends Struct.ComponentSchema {
  collectionName: 'components_company_specs_manufacturer_specs';
  info: {
    description: 'Details for companies that design and manufacture products';
    displayName: 'Manufacturer Specs';
    icon: 'briefcase';
  };
  attributes: {
    authorized_dealer: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    certifications: Schema.Attribute.JSON;
    country_of_origin: Schema.Attribute.String;
    founded_year: Schema.Attribute.Integer;
    hq_address: Schema.Attribute.Text;
    support_email: Schema.Attribute.Email;
    support_phone: Schema.Attribute.String;
    warranty_info: Schema.Attribute.Text;
  };
}

export interface CompanySpecsProjectSourceSpecs extends Struct.ComponentSchema {
  collectionName: 'components_company_specs_project_source_specs';
  info: {
    description: 'Details for platforms or individuals that publish maker project files and designs';
    displayName: 'Project Source Specs';
    icon: 'link';
  };
  attributes: {
    is_remix: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    license_type: Schema.Attribute.Enumeration<
      [
        'MIT',
        'CC0',
        'CC BY',
        'CC BY-SA',
        'CC BY-NC',
        'CC BY-ND',
        'GPL',
        'Proprietary',
        'Other',
      ]
    >;
    original_author: Schema.Attribute.String;
    original_source_url: Schema.Attribute.String;
    source_url: Schema.Attribute.String;
  };
}

export interface CompanySpecsRetailerSpecs extends Struct.ComponentSchema {
  collectionName: 'components_company_specs_retailer_specs';
  info: {
    description: 'Details for retail stores selling to end consumers';
    displayName: 'Retailer Specs';
    icon: 'store';
  };
  attributes: {
    loyalty_program: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    price_match: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    regions_served: Schema.Attribute.JSON;
    return_policy: Schema.Attribute.Text;
    return_window_days: Schema.Attribute.Integer;
    store_type: Schema.Attribute.Enumeration<
      ['Online', 'Brick and Mortar', 'Both']
    >;
  };
}

export interface CompanySpecsSupplierSpecs extends Struct.ComponentSchema {
  collectionName: 'components_company_specs_supplier_specs';
  info: {
    description: 'Details for distributors and wholesale suppliers';
    displayName: 'Supplier Specs';
    icon: 'truck';
  };
  attributes: {
    dropshipping_available: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    lead_time_days_max: Schema.Attribute.Integer;
    lead_time_days_min: Schema.Attribute.Integer;
    minimum_order_quantity: Schema.Attribute.Integer;
    minimum_order_value: Schema.Attribute.Decimal;
    net_terms: Schema.Attribute.String;
    shipping_methods: Schema.Attribute.JSON;
    supply_regions: Schema.Attribute.JSON;
  };
}

export interface MachineSpecsCncSpecs extends Struct.ComponentSchema {
  collectionName: 'components_machine_specs_cnc_specs';
  info: {
    description: 'Technical specs for CNC routing and milling machines';
    displayName: 'CNC Router Specs';
    icon: 'cog';
  };
  attributes: {
    atc_positions: Schema.Attribute.Integer;
    automatic_tool_changer: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    controller: Schema.Attribute.String;
    flood_coolant: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    max_rpm: Schema.Attribute.Integer;
    min_rpm: Schema.Attribute.Integer;
    mist_coolant: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    spindle_power_w: Schema.Attribute.Integer;
    spindle_type: Schema.Attribute.Enumeration<
      ['Trim Router', 'Brushless', 'Water-Cooled Spindle', 'Air-Cooled Spindle']
    >;
    supported_collets: Schema.Attribute.JSON;
    work_area: Schema.Attribute.Component<'shared.dimensions', false>;
    z_travel_mm: Schema.Attribute.Decimal;
  };
}

export interface MachineSpecsFdmPrinterSpecs extends Struct.ComponentSchema {
  collectionName: 'components_machine_specs_fdm_printer_specs';
  info: {
    description: 'Technical specs for fused deposition modeling (FDM/FFF) 3D printers';
    displayName: 'FDM Printer Specs';
    icon: 'layer';
  };
  attributes: {
    auto_bed_leveling: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    build_volume: Schema.Attribute.Component<'shared.dimensions', false>;
    enclosure: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    extruder_count: Schema.Attribute.Integer;
    extruder_type: Schema.Attribute.Enumeration<
      ['Direct Drive', 'Bowden', 'Dual', 'Multi-Material']
    >;
    filament_diameter_mm: Schema.Attribute.Enumeration<
      ['dia_1_75', 'dia_2_85']
    >;
    heated_bed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    layer_height_max_mm: Schema.Attribute.Decimal;
    layer_height_min_mm: Schema.Attribute.Decimal;
    max_bed_temp_c: Schema.Attribute.Integer;
    max_nozzle_temp_c: Schema.Attribute.Integer;
    max_print_speed_mm_per_s: Schema.Attribute.Integer;
    nozzle_diameter_mm: Schema.Attribute.Decimal;
  };
}

export interface MachineSpecsLaserSpecs extends Struct.ComponentSchema {
  collectionName: 'components_machine_specs_laser_specs';
  info: {
    description: 'Technical specs for laser cutting and engraving machines';
    displayName: 'Laser Cutter Specs';
    icon: 'zap';
  };
  attributes: {
    air_assist: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    autofocus: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    camera: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    chiller_required: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    enclosure: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    laser_type: Schema.Attribute.Enumeration<
      ['CO2', 'Fiber', 'Diode', 'UV', 'MOPA']
    >;
    max_speed_mm_per_min: Schema.Attribute.Integer;
    pass_through: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    power_w: Schema.Attribute.Integer;
    rotary_attachment: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    wavelength_nm: Schema.Attribute.Integer;
    work_area: Schema.Attribute.Component<'shared.dimensions', false>;
  };
}

export interface MachineSpecsResinPrinterSpecs extends Struct.ComponentSchema {
  collectionName: 'components_machine_specs_resin_printer_specs';
  info: {
    description: 'Technical specs for photopolymer resin 3D printers (MSLA, DLP, SLA)';
    displayName: 'Resin Printer Specs';
    icon: 'drop';
  };
  attributes: {
    build_volume: Schema.Attribute.Component<'shared.dimensions', false>;
    fep_film: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    light_source: Schema.Attribute.Enumeration<['LCD', 'Laser', 'Projector']>;
    max_lift_speed_mm_per_min: Schema.Attribute.Integer;
    print_technology: Schema.Attribute.Enumeration<
      ['MSLA', 'DLP', 'SLA', 'MLSA']
    >;
    uv_wavelength_nm: Schema.Attribute.Integer;
    xy_resolution_um: Schema.Attribute.Integer;
    z_resolution_um: Schema.Attribute.Integer;
  };
}

export interface MachineSpecsThreeDScannerSpecs extends Struct.ComponentSchema {
  collectionName: 'components_machine_specs_three_d_scanner_specs';
  info: {
    description: 'Technical specs for 3D scanning devices (structured light, laser, photogrammetry, CT)';
    displayName: '3D Scanner Specs';
    icon: 'search';
  };
  attributes: {
    accuracy_mm: Schema.Attribute.Decimal;
    color_capture: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    output_formats: Schema.Attribute.JSON;
    point_accuracy_mm: Schema.Attribute.Decimal;
    scan_method: Schema.Attribute.Enumeration<
      ['Structured Light', 'Laser', 'Photogrammetry', 'CT', 'Touch Probe']
    >;
    scan_volume: Schema.Attribute.Component<'shared.dimensions', false>;
    texture_capture: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface MachineSpecsVinylCutterSpecs extends Struct.ComponentSchema {
  collectionName: 'components_machine_specs_vinyl_cutter_specs';
  info: {
    description: 'Technical specs for vinyl and media cutting plotters';
    displayName: 'Vinyl Cutter Specs';
    icon: 'scissors';
  };
  attributes: {
    blade_offset_mm: Schema.Attribute.Decimal;
    max_cutting_force_g: Schema.Attribute.Integer;
    max_cutting_speed_mm_per_s: Schema.Attribute.Integer;
    max_cutting_width_mm: Schema.Attribute.Integer;
    max_media_thickness_mm: Schema.Attribute.Decimal;
    print_and_cut: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface MaterialSpecsAcrylicSpecs extends Struct.ComponentSchema {
  collectionName: 'components_material_specs_acrylic_specs';
  info: {
    description: 'Specs for acrylic, polycarbonate, PETG, and other plastic sheet materials';
    displayName: 'Plastic Sheet Specs';
    icon: 'grid';
  };
  attributes: {
    cast_or_extruded: Schema.Attribute.Enumeration<['Cast', 'Extruded']>;
    flame_rating: Schema.Attribute.String;
    impact_resistant: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    light_transmittance_percent: Schema.Attribute.Decimal;
    optical_grade: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    plastic_type: Schema.Attribute.Enumeration<
      [
        'Acrylic',
        'Polycarbonate',
        'PETG',
        'PVC',
        'HDPE',
        'LDPE',
        'Polypropylene',
        'Styrene',
        'Other',
      ]
    >;
    sheet_length_mm: Schema.Attribute.Integer;
    sheet_width_mm: Schema.Attribute.Integer;
    thickness_mm: Schema.Attribute.Decimal;
    uv_resistant: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface MaterialSpecsFabricSpecs extends Struct.ComponentSchema {
  collectionName: 'components_material_specs_fabric_specs';
  info: {
    description: 'Specs for fabric and textile sheet materials';
    displayName: 'Fabric Specs';
    icon: 'crop';
  };
  attributes: {
    fabric_type: Schema.Attribute.Enumeration<
      ['Natural', 'Synthetic', 'Blended', 'Non-Woven']
    >;
    fiber_content: Schema.Attribute.String;
    fire_retardant: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    length_m: Schema.Attribute.Decimal;
    stretch: Schema.Attribute.Enumeration<['None', 'Two-Way', 'Four-Way']>;
    thread_count: Schema.Attribute.Integer;
    waterproof: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    weave: Schema.Attribute.Enumeration<
      ['Plain', 'Twill', 'Satin', 'Canvas', 'Knit', 'Non-Woven', 'Other']
    >;
    weight_gsm: Schema.Attribute.Decimal;
    width_mm: Schema.Attribute.Integer;
  };
}

export interface MaterialSpecsFilamentSpecs extends Struct.ComponentSchema {
  collectionName: 'components_material_specs_filament_specs';
  info: {
    description: 'Specs for 3D printing filament materials';
    displayName: 'Filament Specs';
    icon: 'circle';
  };
  attributes: {
    bed_temp_max_c: Schema.Attribute.Integer;
    bed_temp_min_c: Schema.Attribute.Integer;
    diameter_mm: Schema.Attribute.Enumeration<['dia_1_75', 'dia_2_85']>;
    drying_temp_c: Schema.Attribute.Integer;
    drying_time_hours: Schema.Attribute.Decimal;
    food_safe: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    material_type: Schema.Attribute.Enumeration<
      [
        'PLA',
        'ABS',
        'PETG',
        'TPU',
        'ASA',
        'Nylon',
        'PVA',
        'HIPS',
        'Carbon Fiber',
        'Wood Fill',
        'Metal Fill',
        'Other',
      ]
    >;
    print_temp_max_c: Schema.Attribute.Integer;
    print_temp_min_c: Schema.Attribute.Integer;
    requires_drying: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    spool_weight_g: Schema.Attribute.Integer;
  };
}

export interface MaterialSpecsFoamSpecs extends Struct.ComponentSchema {
  collectionName: 'components_material_specs_foam_specs';
  info: {
    description: 'Specs for foam sheet and block materials';
    displayName: 'Foam Specs';
    icon: 'align-justify';
  };
  attributes: {
    antimicrobial: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    cell_structure: Schema.Attribute.Enumeration<['Open Cell', 'Closed Cell']>;
    density_kg_per_m3: Schema.Attribute.Decimal;
    fire_rating: Schema.Attribute.String;
    foam_type: Schema.Attribute.Enumeration<
      [
        'EVA',
        'Polyurethane',
        'Polystyrene',
        'Neoprene',
        'Memory Foam',
        'Foam Rubber',
        'Polyethylene',
        'Other',
      ]
    >;
    ild_hardness: Schema.Attribute.Integer;
    max_service_temp_c: Schema.Attribute.Integer;
    sheet_length_mm: Schema.Attribute.Integer;
    sheet_width_mm: Schema.Attribute.Integer;
    thickness_mm: Schema.Attribute.Decimal;
  };
}

export interface MaterialSpecsLeatherSpecs extends Struct.ComponentSchema {
  collectionName: 'components_material_specs_leather_specs';
  info: {
    description: 'Specs for leather and leather-like sheet materials';
    displayName: 'Leather Specs';
    icon: 'book-open';
  };
  attributes: {
    finish: Schema.Attribute.Enumeration<
      ['Aniline', 'Semi-Aniline', 'Pigmented', 'Nubuck', 'Pull-Up']
    >;
    leather_type: Schema.Attribute.Enumeration<
      ['Full Grain', 'Top Grain', 'Genuine', 'Bonded', 'Suede', 'Vegan', 'Faux']
    >;
    max_thickness_mm: Schema.Attribute.Decimal;
    min_thickness_mm: Schema.Attribute.Decimal;
    sheet_length_mm: Schema.Attribute.Integer;
    sheet_width_mm: Schema.Attribute.Integer;
    tanning_method: Schema.Attribute.Enumeration<
      ['Vegetable', 'Chrome', 'Combination', 'Synthetic', 'Other']
    >;
    water_resistant: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface MaterialSpecsMetalSheetSpecs extends Struct.ComponentSchema {
  collectionName: 'components_material_specs_metal_sheet_specs';
  info: {
    description: 'Specs for metal sheet, plate, and stock materials';
    displayName: 'Metal Sheet Specs';
    icon: 'server';
  };
  attributes: {
    alloy_grade: Schema.Attribute.String;
    magnetic: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    metal_type: Schema.Attribute.Enumeration<
      [
        'Aluminum',
        'Steel',
        'Stainless Steel',
        'Copper',
        'Brass',
        'Bronze',
        'Titanium',
        'Other',
      ]
    >;
    sheet_length_mm: Schema.Attribute.Integer;
    sheet_width_mm: Schema.Attribute.Integer;
    surface_finish: Schema.Attribute.Enumeration<
      [
        'Mill',
        'Brushed',
        'Polished',
        'Anodized',
        'Powder Coated',
        'Galvanized',
        'Raw',
      ]
    >;
    temper: Schema.Attribute.String;
    thickness_mm: Schema.Attribute.Decimal;
    weldable: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface MaterialSpecsPlywoodSpecs extends Struct.ComponentSchema {
  collectionName: 'components_material_specs_plywood_specs';
  info: {
    description: 'Specs for plywood, MDF, OSB, and other engineered wood panel products';
    displayName: 'Plywood / Wood Panel Specs';
    icon: 'layout';
  };
  attributes: {
    core_type: Schema.Attribute.Enumeration<
      ['Veneer Core', 'MDF Core', 'Lumber Core', 'Combination Core', 'Other']
    >;
    fire_rating: Schema.Attribute.String;
    formaldehyde_class: Schema.Attribute.Enumeration<
      ['E0', 'E1', 'E2', 'NAF', 'CARB_P2']
    >;
    grade: Schema.Attribute.String;
    moisture_content_percent: Schema.Attribute.Decimal;
    panel_type: Schema.Attribute.Enumeration<
      [
        'Plywood',
        'MDF',
        'OSB',
        'HDF',
        'Particleboard',
        'Hardboard',
        'Bamboo',
        'Other',
      ]
    >;
    sheet_length_mm: Schema.Attribute.Integer;
    sheet_width_mm: Schema.Attribute.Integer;
    surface_finish: Schema.Attribute.Enumeration<
      ['Sanded', 'Unsanded', 'Prefinished', 'Melamine', 'Laminate', 'None']
    >;
    thickness_mm: Schema.Attribute.Decimal;
    tongue_and_groove: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    wood_species: Schema.Attribute.String;
  };
}

export interface MaterialSpecsResinSpecs extends Struct.ComponentSchema {
  collectionName: 'components_material_specs_resin_specs';
  info: {
    description: 'Specs for casting, coating, and UV resins';
    displayName: 'Resin Specs';
    icon: 'feather';
  };
  attributes: {
    cure_time_hours: Schema.Attribute.Decimal;
    demolding_time_hours: Schema.Attribute.Decimal;
    food_safe: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    heat_resistant_c: Schema.Attribute.Integer;
    max_pour_depth_mm: Schema.Attribute.Decimal;
    mix_ratio_by_volume: Schema.Attribute.String;
    mix_ratio_by_weight: Schema.Attribute.String;
    pot_life_min: Schema.Attribute.Integer;
    resin_type: Schema.Attribute.Enumeration<
      ['Epoxy', 'Polyurethane', 'Polyester', 'UV Resin', 'Silicone', 'Other']
    >;
    self_leveling: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    shore_hardness: Schema.Attribute.String;
    uv_stabilized: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    volume_ml: Schema.Attribute.Integer;
  };
}

export interface ReferenceSpecsBaseMaterialSpecs
  extends Struct.ComponentSchema {
  collectionName: 'components_reference_specs_base_material_specs';
  info: {
    description: 'Material science data: physical, mechanical, and thermal properties';
    displayName: 'Base Material Specs';
    icon: 'atom';
  };
  attributes: {
    chemical_resistance: Schema.Attribute.Text;
    common_grades: Schema.Attribute.JSON;
    density_kg_per_m3: Schema.Attribute.Decimal;
    electrical_conductivity: Schema.Attribute.Enumeration<
      ['Conductor', 'Semiconductor', 'Insulator']
    >;
    elongation_percent: Schema.Attribute.Decimal;
    flammability_rating: Schema.Attribute.String;
    glass_transition_temp_c: Schema.Attribute.Integer;
    hardness_hb: Schema.Attribute.Decimal;
    hardness_hrc: Schema.Attribute.Decimal;
    material_family: Schema.Attribute.Enumeration<
      [
        'Metal',
        'Polymer',
        'Wood',
        'Ceramic',
        'Glass',
        'Composite',
        'Natural Fiber',
        'Elastomer',
        'Foam',
        'Other',
      ]
    >;
    max_service_temp_c: Schema.Attribute.Integer;
    melting_point_c: Schema.Attribute.Integer;
    specific_gravity: Schema.Attribute.Decimal;
    tensile_strength_mpa: Schema.Attribute.Decimal;
    thermal_conductivity_w_per_mk: Schema.Attribute.Decimal;
    thermal_expansion_um_per_mk: Schema.Attribute.Decimal;
    yield_strength_mpa: Schema.Attribute.Decimal;
  };
}

export interface ReferenceSpecsCncRouterBitSpecs
  extends Struct.ComponentSchema {
  collectionName: 'components_reference_specs_cnc_router_bit_specs';
  info: {
    description: 'Technical specs for CNC router bits and end mills';
    displayName: 'CNC Router Bit Specs';
    icon: 'drill';
  };
  attributes: {
    bit_material: Schema.Attribute.Enumeration<
      ['Carbide', 'HSS', 'Cobalt', 'Diamond', 'Cermet']
    >;
    bit_type: Schema.Attribute.Enumeration<
      [
        'Spiral',
        'Ball Nose',
        'V-Bit',
        'Surfacing',
        'Keyhole',
        'Dado',
        'Mortising',
        'Tapered',
      ]
    >;
    coating: Schema.Attribute.Enumeration<
      ['Uncoated', 'AlTiN', 'TiN', 'ZrN', 'TiAlN', 'DLC']
    >;
    cut_direction: Schema.Attribute.Enumeration<
      ['Upcut', 'Downcut', 'Compression', 'Straight']
    >;
    cutting_length_mm: Schema.Attribute.Decimal;
    diameter_mm: Schema.Attribute.Decimal;
    flutes: Schema.Attribute.Integer;
    geometry: Schema.Attribute.Enumeration<
      ['Single Flute', 'Double Flute', 'O-Flute', 'Roughing', 'Finishing']
    >;
    max_rpm: Schema.Attribute.Integer;
    overall_length_mm: Schema.Attribute.Decimal;
    shank_diameter_mm: Schema.Attribute.Decimal;
  };
}

export interface ReferenceSpecsCncToolHolderSpecs
  extends Struct.ComponentSchema {
  collectionName: 'components_reference_specs_cnc_tool_holder_specs';
  info: {
    description: 'Technical specs for CNC tool holders and collet chucks';
    displayName: 'CNC Tool Holder Specs';
    icon: 'code';
  };
  attributes: {
    balance_grade: Schema.Attribute.String;
    collet_range_max_mm: Schema.Attribute.Decimal;
    collet_range_min_mm: Schema.Attribute.Decimal;
    gauge_length_mm: Schema.Attribute.Decimal;
    holder_type: Schema.Attribute.Enumeration<
      [
        'ER Collet Chuck',
        'HSK',
        'BT',
        'CAT',
        'R8',
        'Shrink Fit',
        'Hydraulic',
        'Milling Chuck',
      ]
    >;
    max_rpm: Schema.Attribute.Integer;
    taper_size: Schema.Attribute.String;
    taper_standard: Schema.Attribute.Enumeration<
      ['ISO', 'BT', 'HSK', 'CAT', 'R8', 'Custom']
    >;
  };
}

export interface SharedCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards';
  info: {
    description: 'Display card with name, slug, tagline, description, and image';
    displayName: 'Card';
    icon: 'apps';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String;
    slug: Schema.Attribute.UID<'name'>;
    tagline: Schema.Attribute.String;
  };
}

export interface SharedDesignFile extends Struct.ComponentSchema {
  collectionName: 'components_shared_design_files';
  info: {
    displayName: 'Design File';
    icon: 'file';
  };
  attributes: {
    file: Schema.Attribute.Media<'files'>;
    file_format: Schema.Attribute.Enumeration<
      ['SVG', 'DXF', 'AI', 'EPS', 'PDF', 'STL', 'G-Code', 'Other']
    >;
    notes: Schema.Attribute.Text;
    software: Schema.Attribute.String;
  };
}

export interface SharedDimensions extends Struct.ComponentSchema {
  collectionName: 'components_shared_dimensions';
  info: {
    displayName: 'Dimensions';
    icon: 'crop';
  };
  attributes: {
    depth: Schema.Attribute.Decimal;
    height: Schema.Attribute.Decimal;
    thickness: Schema.Attribute.Decimal;
    unit: Schema.Attribute.Enumeration<['mm', 'cm', 'in', 'ft']> &
      Schema.Attribute.DefaultTo<'mm'>;
    width: Schema.Attribute.Decimal;
  };
}

export interface SharedMachineCommon extends Struct.ComponentSchema {
  collectionName: 'components_shared_machine_commons';
  info: {
    description: 'Universal machine specifications shared across all machine types';
    displayName: 'Machine Common';
    icon: 'cog';
  };
  attributes: {
    amperage_a: Schema.Attribute.Decimal;
    compressed_air_min_psi: Schema.Attribute.Integer;
    compressed_air_required: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    connectivity: Schema.Attribute.JSON;
    dust_collection_cfm: Schema.Attribute.Decimal;
    dust_collection_required: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    electrical_phase: Schema.Attribute.Enumeration<
      ['Single Phase', 'Three Phase']
    >;
    machine_footprint: Schema.Attribute.Component<'shared.dimensions', false>;
    noise_level_db: Schema.Attribute.Integer;
    voltage_v: Schema.Attribute.Integer;
    weight_kg: Schema.Attribute.Decimal;
  };
}

export interface SharedMaterialQuantity extends Struct.ComponentSchema {
  collectionName: 'components_shared_material_quantities';
  info: {
    displayName: 'Material Quantity';
    icon: 'shoppingCart';
  };
  attributes: {
    material: Schema.Attribute.Relation<'manyToOne', 'api::material.material'> &
      Schema.Attribute.Required;
    notes: Schema.Attribute.String;
    quantity: Schema.Attribute.Decimal;
    unit: Schema.Attribute.Enumeration<
      ['pcs', 'sheets', 'mm', 'cm', 'in', 'ft', 'g', 'kg', 'oz', 'lb']
    > &
      Schema.Attribute.DefaultTo<'pcs'>;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedProductInfo extends Struct.ComponentSchema {
  collectionName: 'components_shared_product_infos';
  info: {
    displayName: 'Product Info';
    icon: 'shoppingCart';
  };
  attributes: {
    available: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    brand: Schema.Attribute.String;
    currency: Schema.Attribute.Enumeration<
      ['USD', 'EUR', 'GBP', 'CAD', 'AUD']
    > &
      Schema.Attribute.DefaultTo<'USD'>;
    diameter_mm: Schema.Attribute.Decimal & Schema.Attribute.DefaultTo<1.75>;
    price: Schema.Attribute.Decimal;
    purchase_url: Schema.Attribute.String;
    sku: Schema.Attribute.String;
    weight_grams: Schema.Attribute.Integer;
  };
}

export interface SharedPurchaseable extends Struct.ComponentSchema {
  collectionName: 'components_shared_purchaseables';
  info: {
    description: 'Commercial info for any item that can be purchased: manufacturer, model, SKU, pricing, availability';
    displayName: 'Purchaseable';
    icon: 'shoppingCart';
  };
  attributes: {
    available: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    barcode: Schema.Attribute.String;
    currency: Schema.Attribute.Enumeration<
      ['USD', 'EUR', 'GBP', 'CAD', 'AUD']
    > &
      Schema.Attribute.DefaultTo<'USD'>;
    manufacturer: Schema.Attribute.String;
    model: Schema.Attribute.String;
    msrp: Schema.Attribute.Decimal;
    purchase_url: Schema.Attribute.String;
    retail_price: Schema.Attribute.Decimal;
    sku: Schema.Attribute.String;
    warranty_months: Schema.Attribute.Integer;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedTutorialStep extends Struct.ComponentSchema {
  collectionName: 'components_shared_tutorial_steps';
  info: {
    displayName: 'Tutorial Step';
    icon: 'layer';
  };
  attributes: {
    instructions: Schema.Attribute.Blocks;
    media: Schema.Attribute.Media<'images' | 'videos' | 'files', true>;
    sub_steps: Schema.Attribute.Component<'shared.tutorial-sub-step', true>;
    tips: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTutorialSubStep extends Struct.ComponentSchema {
  collectionName: 'components_shared_tutorial_sub_steps';
  info: {
    displayName: 'Tutorial Sub-Step';
    icon: 'bulletList';
  };
  attributes: {
    instructions: Schema.Attribute.Blocks;
    media: Schema.Attribute.Media<'images' | 'videos' | 'files', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'company-specs.manufacturer-specs': CompanySpecsManufacturerSpecs;
      'company-specs.project-source-specs': CompanySpecsProjectSourceSpecs;
      'company-specs.retailer-specs': CompanySpecsRetailerSpecs;
      'company-specs.supplier-specs': CompanySpecsSupplierSpecs;
      'machine-specs.cnc-specs': MachineSpecsCncSpecs;
      'machine-specs.fdm-printer-specs': MachineSpecsFdmPrinterSpecs;
      'machine-specs.laser-specs': MachineSpecsLaserSpecs;
      'machine-specs.resin-printer-specs': MachineSpecsResinPrinterSpecs;
      'machine-specs.three-d-scanner-specs': MachineSpecsThreeDScannerSpecs;
      'machine-specs.vinyl-cutter-specs': MachineSpecsVinylCutterSpecs;
      'material-specs.acrylic-specs': MaterialSpecsAcrylicSpecs;
      'material-specs.fabric-specs': MaterialSpecsFabricSpecs;
      'material-specs.filament-specs': MaterialSpecsFilamentSpecs;
      'material-specs.foam-specs': MaterialSpecsFoamSpecs;
      'material-specs.leather-specs': MaterialSpecsLeatherSpecs;
      'material-specs.metal-sheet-specs': MaterialSpecsMetalSheetSpecs;
      'material-specs.plywood-specs': MaterialSpecsPlywoodSpecs;
      'material-specs.resin-specs': MaterialSpecsResinSpecs;
      'reference-specs.base-material-specs': ReferenceSpecsBaseMaterialSpecs;
      'reference-specs.cnc-router-bit-specs': ReferenceSpecsCncRouterBitSpecs;
      'reference-specs.cnc-tool-holder-specs': ReferenceSpecsCncToolHolderSpecs;
      'shared.card': SharedCard;
      'shared.design-file': SharedDesignFile;
      'shared.dimensions': SharedDimensions;
      'shared.machine-common': SharedMachineCommon;
      'shared.material-quantity': SharedMaterialQuantity;
      'shared.media': SharedMedia;
      'shared.product-info': SharedProductInfo;
      'shared.purchaseable': SharedPurchaseable;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'shared.tutorial-step': SharedTutorialStep;
      'shared.tutorial-sub-step': SharedTutorialSubStep;
    }
  }
}
