import type { Schema, Struct } from '@strapi/strapi';

export interface AdminApiToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    encryptedKey: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'read-only'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminPermission extends Struct.CollectionTypeSchema {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    conditions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::permission'> &
      Schema.Attribute.Private;
    properties: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<'manyToOne', 'admin::role'>;
    subject: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminRole extends Struct.CollectionTypeSchema {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::role'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<'oneToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<'manyToMany', 'admin::user'>;
  };
}

export interface AdminSession extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_sessions';
  info: {
    description: 'Session Manager storage';
    displayName: 'Session';
    name: 'Session';
    pluralName: 'sessions';
    singularName: 'session';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    absoluteExpiresAt: Schema.Attribute.DateTime & Schema.Attribute.Private;
    childId: Schema.Attribute.String & Schema.Attribute.Private;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    deviceId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    expiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::session'> &
      Schema.Attribute.Private;
    origin: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sessionId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique;
    status: Schema.Attribute.String & Schema.Attribute.Private;
    type: Schema.Attribute.String & Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferTokenPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::transfer-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminUser extends Struct.CollectionTypeSchema {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    blocked: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    lastname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::user'> &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    registrationToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<'manyToMany', 'admin::role'> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiAboutAbout extends Struct.SingleTypeSchema {
  collectionName: 'abouts';
  info: {
    description: 'Write about yourself and the content you create';
    displayName: 'About';
    pluralName: 'abouts';
    singularName: 'about';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    blocks: Schema.Attribute.DynamicZone<
      ['shared.media', 'shared.quote', 'shared.rich-text', 'shared.slider']
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::about.about'> &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiBaseMaterialBaseMaterial
  extends Struct.CollectionTypeSchema {
  collectionName: 'base_materials';
  info: {
    description: 'Fundamental material science data (aluminum, ABS, steel, copper, wood, etc.) with physical and mechanical properties';
    displayName: 'Base Material';
    pluralName: 'base-materials';
    singularName: 'base-material';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    card: Schema.Attribute.Component<'shared.card', false>;
    chemical_resistance: Schema.Attribute.Text;
    common_grades: Schema.Attribute.JSON;
    compatible_router_bits: Schema.Attribute.Relation<
      'manyToMany',
      'api::cnc-router-bit.cnc-router-bit'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    density_kg_per_m3: Schema.Attribute.Decimal;
    description: Schema.Attribute.Text;
    electrical_conductivity: Schema.Attribute.Enumeration<
      ['Conductor', 'Semiconductor', 'Insulator']
    >;
    elongation_percent: Schema.Attribute.Decimal;
    flammability_rating: Schema.Attribute.String;
    glass_transition_temp_c: Schema.Attribute.Integer;
    hardness_hb: Schema.Attribute.Decimal;
    hardness_hrc: Schema.Attribute.Decimal;
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::base-material.base-material'
    > &
      Schema.Attribute.Private;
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
    msds_sheet: Schema.Attribute.Media<'files' | 'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    notes: Schema.Attribute.Text;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'name'>;
    specific_gravity: Schema.Attribute.Decimal;
    tensile_strength_mpa: Schema.Attribute.Decimal;
    thermal_conductivity_w_per_mk: Schema.Attribute.Decimal;
    thermal_expansion_um_per_mk: Schema.Attribute.Decimal;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    yield_strength_mpa: Schema.Attribute.Decimal;
  };
}

export interface ApiCategoryCategory extends Struct.CollectionTypeSchema {
  collectionName: 'categories';
  info: {
    description: 'Organize projects into categories';
    displayName: 'Category';
    pluralName: 'categories';
    singularName: 'category';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::category.category'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    projects: Schema.Attribute.Relation<'manyToMany', 'api::project.project'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'name'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCncRouterBitCncRouterBit
  extends Struct.CollectionTypeSchema {
  collectionName: 'cnc_router_bits';
  info: {
    description: 'CNC router bits and end mills with geometry, coating, and material specs';
    displayName: 'CNC Router Bit';
    pluralName: 'cnc-router-bits';
    singularName: 'cnc-router-bit';
  };
  options: {
    draftAndPublish: false;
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
    card: Schema.Attribute.Component<'shared.card', false>;
    coating: Schema.Attribute.Enumeration<
      ['Uncoated', 'AlTiN', 'TiN', 'ZrN', 'TiAlN', 'DLC']
    >;
    compatible_routers: Schema.Attribute.Relation<
      'manyToMany',
      'api::cnc-router.cnc-router'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cut_direction: Schema.Attribute.Enumeration<
      ['Upcut', 'Downcut', 'Compression', 'Straight']
    >;
    cuttable_materials: Schema.Attribute.Relation<
      'manyToMany',
      'api::base-material.base-material'
    >;
    cutting_length_mm: Schema.Attribute.Decimal;
    description: Schema.Attribute.Text;
    diameter_mm: Schema.Attribute.Decimal & Schema.Attribute.Required;
    flutes: Schema.Attribute.Integer;
    geometry: Schema.Attribute.Enumeration<
      ['Single Flute', 'Double Flute', 'O-Flute', 'Roughing', 'Finishing']
    >;
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::cnc-router-bit.cnc-router-bit'
    > &
      Schema.Attribute.Private;
    max_rpm: Schema.Attribute.Integer;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    overall_length_mm: Schema.Attribute.Decimal;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    shank_diameter_mm: Schema.Attribute.Decimal;
    slug: Schema.Attribute.UID<'name'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCncRouterCncRouter extends Struct.CollectionTypeSchema {
  collectionName: 'cnc_routers';
  info: {
    description: 'CNC routing and milling machines';
    displayName: 'CNC Router';
    pluralName: 'cnc-routers';
    singularName: 'cnc-router';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    atc_positions: Schema.Attribute.Integer;
    automatic_tool_changer: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    card: Schema.Attribute.Component<'shared.card', false>;
    children: Schema.Attribute.Relation<
      'oneToMany',
      'api::cnc-router.cnc-router'
    >;
    compatible_bits: Schema.Attribute.Relation<
      'manyToMany',
      'api::cnc-router-bit.cnc-router-bit'
    >;
    compatible_materials: Schema.Attribute.Relation<
      'manyToMany',
      'api::material.material'
    >;
    controller: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    flood_coolant: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::cnc-router.cnc-router'
    > &
      Schema.Attribute.Private;
    machine_common: Schema.Attribute.Component<'shared.machine-common', false>;
    max_rpm: Schema.Attribute.Integer;
    min_rpm: Schema.Attribute.Integer;
    mist_coolant: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    parent: Schema.Attribute.Relation<
      'manyToOne',
      'api::cnc-router.cnc-router'
    >;
    projects: Schema.Attribute.Relation<'manyToMany', 'api::project.project'>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    slug: Schema.Attribute.UID<'name'>;
    spindle_power_w: Schema.Attribute.Integer;
    spindle_type: Schema.Attribute.Enumeration<
      ['Trim Router', 'Brushless', 'Water-Cooled Spindle', 'Air-Cooled Spindle']
    >;
    supported_collets: Schema.Attribute.JSON;
    supported_tool_holders: Schema.Attribute.Relation<
      'manyToMany',
      'api::cnc-tool-holder.cnc-tool-holder'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    work_area: Schema.Attribute.Component<'shared.dimensions', false>;
    z_travel_mm: Schema.Attribute.Decimal;
  };
}

export interface ApiCncToolHolderCncToolHolder
  extends Struct.CollectionTypeSchema {
  collectionName: 'cnc_tool_holders';
  info: {
    description: 'CNC tool holders, collet chucks, and taper adapters';
    displayName: 'CNC Tool Holder';
    pluralName: 'cnc-tool-holders';
    singularName: 'cnc-tool-holder';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    balance_grade: Schema.Attribute.String;
    card: Schema.Attribute.Component<'shared.card', false>;
    collet_range_max_mm: Schema.Attribute.Decimal;
    collet_range_min_mm: Schema.Attribute.Decimal;
    compatible_routers: Schema.Attribute.Relation<
      'manyToMany',
      'api::cnc-router.cnc-router'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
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
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::cnc-tool-holder.cnc-tool-holder'
    > &
      Schema.Attribute.Private;
    max_rpm: Schema.Attribute.Integer;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    slug: Schema.Attribute.UID<'name'>;
    taper_size: Schema.Attribute.String;
    taper_standard: Schema.Attribute.Enumeration<
      ['ISO', 'BT', 'HSK', 'CAT', 'R8', 'Custom']
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCompanyCompany extends Struct.CollectionTypeSchema {
  collectionName: 'companies';
  info: {
    displayName: 'Companies';
    pluralName: 'companies';
    singularName: 'company';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    card: Schema.Attribute.Component<'shared.card', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::company.company'
    > &
      Schema.Attribute.Private;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    Type: Schema.Attribute.Enumeration<
      ['Manufacturer', 'Supplier', 'Project Source']
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    Website: Schema.Attribute.String;
  };
}

export interface ApiFdmPrinterFdmPrinter extends Struct.CollectionTypeSchema {
  collectionName: 'fdm_printers';
  info: {
    description: 'Fused deposition modeling (FFF/FDM) 3D printers';
    displayName: 'FDM Printer';
    pluralName: 'fdm-printers';
    singularName: 'fdm-printer';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    auto_bed_leveling: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    build_volume: Schema.Attribute.Component<'shared.dimensions', false>;
    card: Schema.Attribute.Component<'shared.card', false>;
    children: Schema.Attribute.Relation<
      'oneToMany',
      'api::fdm-printer.fdm-printer'
    >;
    compatible_materials: Schema.Attribute.Relation<
      'manyToMany',
      'api::material.material'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    enclosure: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    extruder_count: Schema.Attribute.Integer;
    extruder_type: Schema.Attribute.Enumeration<
      ['Direct Drive', 'Bowden', 'Dual', 'Multi-Material']
    >;
    filament_diameter_mm: Schema.Attribute.Enumeration<
      ['dia_1_75', 'dia_2_85']
    >;
    heated_bed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    images: Schema.Attribute.Media<'images', true>;
    layer_height_max_mm: Schema.Attribute.Decimal;
    layer_height_min_mm: Schema.Attribute.Decimal;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::fdm-printer.fdm-printer'
    > &
      Schema.Attribute.Private;
    machine_common: Schema.Attribute.Component<'shared.machine-common', false>;
    max_bed_temp_c: Schema.Attribute.Integer;
    max_nozzle_temp_c: Schema.Attribute.Integer;
    max_print_speed_mm_per_s: Schema.Attribute.Integer;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    nozzle_diameter_mm: Schema.Attribute.Decimal;
    parent: Schema.Attribute.Relation<
      'manyToOne',
      'api::fdm-printer.fdm-printer'
    >;
    projects: Schema.Attribute.Relation<'manyToMany', 'api::project.project'>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    slug: Schema.Attribute.UID<'name'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiFilamentFilament extends Struct.CollectionTypeSchema {
  collectionName: 'filaments';
  info: {
    description: '3D printing filament products';
    displayName: 'Filament';
    pluralName: 'filaments';
    singularName: 'filament';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    bed_temp_max: Schema.Attribute.Integer;
    bed_temp_min: Schema.Attribute.Integer;
    card: Schema.Attribute.Component<'shared.card', false>;
    color: Schema.Attribute.String;
    color_hex: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::filament.filament'
    > &
      Schema.Attribute.Private;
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
        'Resin',
        'Carbon Fiber',
        'Wood Fill',
        'Metal Fill',
        'Other',
      ]
    > &
      Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    print_temp_max: Schema.Attribute.Integer;
    print_temp_min: Schema.Attribute.Integer;
    product_info: Schema.Attribute.Component<'shared.product-info', false>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    slug: Schema.Attribute.UID<'name'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiGlobalGlobal extends Struct.SingleTypeSchema {
  collectionName: 'globals';
  info: {
    description: 'Define global settings';
    displayName: 'Global';
    pluralName: 'globals';
    singularName: 'global';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    defaultSeo: Schema.Attribute.Component<'shared.seo', false>;
    favicon: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::global.global'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    siteDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    siteName: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiLaserCutterLaserCutter extends Struct.CollectionTypeSchema {
  collectionName: 'laser_cutters';
  info: {
    description: 'Laser cutting and engraving machines (CO2, Fiber, Diode, UV, MOPA)';
    displayName: 'Laser Cutter';
    pluralName: 'laser-cutters';
    singularName: 'laser-cutter';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    air_assist: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    autofocus: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    camera: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    card: Schema.Attribute.Component<'shared.card', false>;
    children: Schema.Attribute.Relation<
      'oneToMany',
      'api::laser-cutter.laser-cutter'
    >;
    chiller_required: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    compatible_materials: Schema.Attribute.Relation<
      'manyToMany',
      'api::material.material'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    enclosure: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    images: Schema.Attribute.Media<'images', true>;
    laser_type: Schema.Attribute.Enumeration<
      ['CO2', 'Fiber', 'Diode', 'UV', 'MOPA']
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::laser-cutter.laser-cutter'
    > &
      Schema.Attribute.Private;
    machine_common: Schema.Attribute.Component<'shared.machine-common', false>;
    max_speed_mm_per_min: Schema.Attribute.Integer;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    parent: Schema.Attribute.Relation<
      'manyToOne',
      'api::laser-cutter.laser-cutter'
    >;
    pass_through: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    power_w: Schema.Attribute.Integer;
    projects: Schema.Attribute.Relation<'manyToMany', 'api::project.project'>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    rotary_attachment: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    slug: Schema.Attribute.UID<'name'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    wavelength_nm: Schema.Attribute.Integer;
    work_area: Schema.Attribute.Component<'shared.dimensions', false>;
  };
}

export interface ApiMachineTypeMachineType extends Struct.CollectionTypeSchema {
  collectionName: 'machine_types';
  info: {
    description: 'Machines and their subtypes (e.g. Laser Cutter > CO2, Fiber, UV)';
    displayName: 'Machine Type';
    pluralName: 'machine-types';
    singularName: 'machine-type';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    card: Schema.Attribute.Component<'shared.card', false>;
    category: Schema.Attribute.Enumeration<
      ['Laser', 'CNC', 'FDM Printer', 'Resin Printer', 'Vinyl Cutter', 'Other']
    >;
    children: Schema.Attribute.Relation<
      'oneToMany',
      'api::machine-type.machine-type'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'shared.machine-feature', true>;
    image: Schema.Attribute.Media<'images'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::machine-type.machine-type'
    > &
      Schema.Attribute.Private;
    machine_footprint: Schema.Attribute.Component<'shared.dimensions', false>;
    MachineSpecs: Schema.Attribute.DynamicZone<
      [
        'machine-specs.cnc-specs',
        'machine-specs.laser-specs',
        'machine-specs.vinyl-cutter-specs',
      ]
    >;
    max_layer_height_mm: Schema.Attribute.Decimal;
    max_power_watts: Schema.Attribute.Integer;
    max_speed_mm_per_min: Schema.Attribute.Integer;
    min_layer_height_mm: Schema.Attribute.Decimal;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    parent: Schema.Attribute.Relation<
      'manyToOne',
      'api::machine-type.machine-type'
    >;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    slug: Schema.Attribute.UID<'name'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    work_area: Schema.Attribute.Component<'shared.dimensions', false>;
  };
}

export interface ApiMaterialItemMaterialItem
  extends Struct.CollectionTypeSchema {
  collectionName: 'material_items';
  info: {
    description: 'Pre-made or pre-cut material items (business card blanks, coasters, etc.)';
    displayName: 'Material Item';
    pluralName: 'material-items';
    singularName: 'material-item';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    card: Schema.Attribute.Component<'shared.card', false>;
    compatible_machines: Schema.Attribute.Relation<
      'manyToMany',
      'api::machine-type.machine-type'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    dimensions: Schema.Attribute.Component<'shared.dimensions', false>;
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::material-item.material-item'
    > &
      Schema.Attribute.Private;
    material: Schema.Attribute.Relation<'manyToOne', 'api::material.material'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    product_info: Schema.Attribute.Component<'shared.product-info', false>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    quantity_per_pack: Schema.Attribute.Integer;
    slug: Schema.Attribute.UID<'name'>;
    subcategory: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiMaterialMaterial extends Struct.CollectionTypeSchema {
  collectionName: 'materials';
  info: {
    description: 'Raw and sheet stock materials (plywood, acrylic, metal, etc.)';
    displayName: 'Material';
    pluralName: 'materials';
    singularName: 'material';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    card: Schema.Attribute.Component<'shared.card', false>;
    color: Schema.Attribute.String;
    color_hex: Schema.Attribute.String;
    compatible_cnc_routers: Schema.Attribute.Relation<
      'manyToMany',
      'api::cnc-router.cnc-router'
    >;
    compatible_fdm_printers: Schema.Attribute.Relation<
      'manyToMany',
      'api::fdm-printer.fdm-printer'
    >;
    compatible_laser_cutters: Schema.Attribute.Relation<
      'manyToMany',
      'api::laser-cutter.laser-cutter'
    >;
    compatible_machines: Schema.Attribute.Relation<
      'manyToMany',
      'api::machine-type.machine-type'
    >;
    compatible_resin_printers: Schema.Attribute.Relation<
      'manyToMany',
      'api::resin-printer.resin-printer'
    >;
    compatible_three_d_scanners: Schema.Attribute.Relation<
      'manyToMany',
      'api::three-d-scanner.three-d-scanner'
    >;
    compatible_vinyl_cutters: Schema.Attribute.Relation<
      'manyToMany',
      'api::vinyl-cutter.vinyl-cutter'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    dimensions: Schema.Attribute.Component<'shared.dimensions', false>;
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::material.material'
    > &
      Schema.Attribute.Private;
    material_category: Schema.Attribute.Enumeration<
      [
        'Wood',
        'Acrylic',
        'Metal',
        'Fabric',
        'Paper',
        'Foam',
        'Leather',
        'Composite',
        'Other',
      ]
    >;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    product_info: Schema.Attribute.Component<'shared.product-info', false>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    slug: Schema.Attribute.UID<'name'>;
    subcategory: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    variants: Schema.Attribute.Component<'shared.material-variant', true>;
  };
}

export interface ApiProjectProject extends Struct.CollectionTypeSchema {
  collectionName: 'projects';
  info: {
    description: 'Maker and fabrication projects with steps, materials, and design files';
    displayName: 'Project';
    pluralName: 'projects';
    singularName: 'project';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    added_by: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.user'
    >;
    card: Schema.Attribute.Component<'shared.card', false>;
    categories: Schema.Attribute.Relation<
      'manyToMany',
      'api::category.category'
    >;
    cnc_routers: Schema.Attribute.Relation<
      'manyToMany',
      'api::cnc-router.cnc-router'
    >;
    cover_image: Schema.Attribute.Media<'images'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    design_files: Schema.Attribute.Component<'shared.design-file', true>;
    difficulty_level: Schema.Attribute.Enumeration<
      ['Beginner', 'Intermediate', 'Advanced', 'Expert']
    >;
    estimated_minutes: Schema.Attribute.Integer;
    fdm_printers: Schema.Attribute.Relation<
      'manyToMany',
      'api::fdm-printer.fdm-printer'
    >;
    laser_cutters: Schema.Attribute.Relation<
      'manyToMany',
      'api::laser-cutter.laser-cutter'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::project.project'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    required_materials: Schema.Attribute.Component<
      'shared.material-quantity',
      true
    >;
    required_tools: Schema.Attribute.Relation<
      'manyToMany',
      'api::machine-type.machine-type'
    >;
    resin_printers: Schema.Attribute.Relation<
      'manyToMany',
      'api::resin-printer.resin-printer'
    >;
    slug: Schema.Attribute.UID<'name'>;
    three_d_scanners: Schema.Attribute.Relation<
      'manyToMany',
      'api::three-d-scanner.three-d-scanner'
    >;
    tutorial_steps: Schema.Attribute.Component<'shared.tutorial-step', true>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    vinyl_cutters: Schema.Attribute.Relation<
      'manyToMany',
      'api::vinyl-cutter.vinyl-cutter'
    >;
    visibility: Schema.Attribute.Enumeration<['Public', 'Private']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Public'>;
  };
}

export interface ApiResinPrinterResinPrinter
  extends Struct.CollectionTypeSchema {
  collectionName: 'resin_printers';
  info: {
    description: 'Photopolymer resin 3D printers (MSLA, DLP, SLA)';
    displayName: 'Resin Printer';
    pluralName: 'resin-printers';
    singularName: 'resin-printer';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    build_volume: Schema.Attribute.Component<'shared.dimensions', false>;
    card: Schema.Attribute.Component<'shared.card', false>;
    children: Schema.Attribute.Relation<
      'oneToMany',
      'api::resin-printer.resin-printer'
    >;
    compatible_materials: Schema.Attribute.Relation<
      'manyToMany',
      'api::material.material'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    fep_film: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    images: Schema.Attribute.Media<'images', true>;
    light_source: Schema.Attribute.Enumeration<['LCD', 'Laser', 'Projector']>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::resin-printer.resin-printer'
    > &
      Schema.Attribute.Private;
    machine_common: Schema.Attribute.Component<'shared.machine-common', false>;
    max_lift_speed_mm_per_min: Schema.Attribute.Integer;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    parent: Schema.Attribute.Relation<
      'manyToOne',
      'api::resin-printer.resin-printer'
    >;
    print_technology: Schema.Attribute.Enumeration<
      ['MSLA', 'DLP', 'SLA', 'MLSA']
    >;
    projects: Schema.Attribute.Relation<'manyToMany', 'api::project.project'>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    slug: Schema.Attribute.UID<'name'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    uv_wavelength_nm: Schema.Attribute.Integer;
    xy_resolution_um: Schema.Attribute.Integer;
    z_resolution_um: Schema.Attribute.Integer;
  };
}

export interface ApiThreeDScannerThreeDScanner
  extends Struct.CollectionTypeSchema {
  collectionName: 'three_d_scanners';
  info: {
    description: '3D scanning devices (structured light, laser, photogrammetry, CT)';
    displayName: '3D Scanner';
    pluralName: 'three-d-scanners';
    singularName: 'three-d-scanner';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    accuracy_mm: Schema.Attribute.Decimal;
    card: Schema.Attribute.Component<'shared.card', false>;
    children: Schema.Attribute.Relation<
      'oneToMany',
      'api::three-d-scanner.three-d-scanner'
    >;
    color_capture: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    compatible_materials: Schema.Attribute.Relation<
      'manyToMany',
      'api::material.material'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::three-d-scanner.three-d-scanner'
    > &
      Schema.Attribute.Private;
    machine_common: Schema.Attribute.Component<'shared.machine-common', false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    output_formats: Schema.Attribute.JSON;
    parent: Schema.Attribute.Relation<
      'manyToOne',
      'api::three-d-scanner.three-d-scanner'
    >;
    point_accuracy_mm: Schema.Attribute.Decimal;
    projects: Schema.Attribute.Relation<'manyToMany', 'api::project.project'>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    scan_method: Schema.Attribute.Enumeration<
      ['Structured Light', 'Laser', 'Photogrammetry', 'CT', 'Touch Probe']
    >;
    scan_volume: Schema.Attribute.Component<'shared.dimensions', false>;
    slug: Schema.Attribute.UID<'name'>;
    texture_capture: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiVinylCutterVinylCutter extends Struct.CollectionTypeSchema {
  collectionName: 'vinyl_cutters';
  info: {
    description: 'Vinyl and media cutting plotters';
    displayName: 'Vinyl Cutter';
    pluralName: 'vinyl-cutters';
    singularName: 'vinyl-cutter';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    blade_offset_mm: Schema.Attribute.Decimal;
    card: Schema.Attribute.Component<'shared.card', false>;
    children: Schema.Attribute.Relation<
      'oneToMany',
      'api::vinyl-cutter.vinyl-cutter'
    >;
    compatible_materials: Schema.Attribute.Relation<
      'manyToMany',
      'api::material.material'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::vinyl-cutter.vinyl-cutter'
    > &
      Schema.Attribute.Private;
    machine_common: Schema.Attribute.Component<'shared.machine-common', false>;
    max_cutting_force_g: Schema.Attribute.Integer;
    max_cutting_speed_mm_per_s: Schema.Attribute.Integer;
    max_cutting_width_mm: Schema.Attribute.Integer;
    max_media_thickness_mm: Schema.Attribute.Decimal;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    parent: Schema.Attribute.Relation<
      'manyToOne',
      'api::vinyl-cutter.vinyl-cutter'
    >;
    print_and_cut: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    projects: Schema.Attribute.Relation<'manyToMany', 'api::project.project'>;
    publishedAt: Schema.Attribute.DateTime;
    purchaseable: Schema.Attribute.Component<'shared.purchaseable', false>;
    slug: Schema.Attribute.UID<'name'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesRelease
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    entryDocumentId: Schema.Attribute.String;
    isEntryValid: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    release: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Schema.Attribute.Enumeration<['publish', 'unpublish']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginI18NLocale extends Struct.CollectionTypeSchema {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::i18n.locale'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflow
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows';
  info: {
    description: '';
    displayName: 'Workflow';
    name: 'Workflow';
    pluralName: 'workflows';
    singularName: 'workflow';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentTypes: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'[]'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    stageRequiredToPublish: Schema.Attribute.Relation<
      'oneToOne',
      'plugin::review-workflows.workflow-stage'
    >;
    stages: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflowStage
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows_stages';
  info: {
    description: '';
    displayName: 'Stages';
    name: 'Workflow Stage';
    pluralName: 'workflow-stages';
    singularName: 'workflow-stage';
  };
  options: {
    draftAndPublish: false;
    version: '1.1.0';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#4945FF'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    permissions: Schema.Attribute.Relation<'manyToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    workflow: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::review-workflows.workflow'
    >;
  };
}

export interface PluginUploadFile extends Struct.CollectionTypeSchema {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Schema.Attribute.Text;
    caption: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    folder: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'> &
      Schema.Attribute.Private;
    folderPath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    formats: Schema.Attribute.JSON;
    hash: Schema.Attribute.String & Schema.Attribute.Required;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.file'
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    previewUrl: Schema.Attribute.Text;
    provider: Schema.Attribute.String & Schema.Attribute.Required;
    provider_metadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    related: Schema.Attribute.Relation<'morphToMany'>;
    size: Schema.Attribute.Decimal & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.Text & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Struct.CollectionTypeSchema {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.folder'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    files: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.file'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.folder'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    parent: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'>;
    path: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    pathId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.role'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_users';
  info: {
    displayName: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    about: Schema.Attribute.Text;
    avatar: Schema.Attribute.Media<'images'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    display_name: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ContentTypeSchemas {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::session': AdminSession;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::about.about': ApiAboutAbout;
      'api::base-material.base-material': ApiBaseMaterialBaseMaterial;
      'api::category.category': ApiCategoryCategory;
      'api::cnc-router-bit.cnc-router-bit': ApiCncRouterBitCncRouterBit;
      'api::cnc-router.cnc-router': ApiCncRouterCncRouter;
      'api::cnc-tool-holder.cnc-tool-holder': ApiCncToolHolderCncToolHolder;
      'api::company.company': ApiCompanyCompany;
      'api::fdm-printer.fdm-printer': ApiFdmPrinterFdmPrinter;
      'api::filament.filament': ApiFilamentFilament;
      'api::global.global': ApiGlobalGlobal;
      'api::laser-cutter.laser-cutter': ApiLaserCutterLaserCutter;
      'api::machine-type.machine-type': ApiMachineTypeMachineType;
      'api::material-item.material-item': ApiMaterialItemMaterialItem;
      'api::material.material': ApiMaterialMaterial;
      'api::project.project': ApiProjectProject;
      'api::resin-printer.resin-printer': ApiResinPrinterResinPrinter;
      'api::three-d-scanner.three-d-scanner': ApiThreeDScannerThreeDScanner;
      'api::vinyl-cutter.vinyl-cutter': ApiVinylCutterVinylCutter;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::review-workflows.workflow': PluginReviewWorkflowsWorkflow;
      'plugin::review-workflows.workflow-stage': PluginReviewWorkflowsWorkflowStage;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
