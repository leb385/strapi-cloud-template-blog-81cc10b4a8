'use strict';

/**
 * project-source service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::project-source.project-source');
