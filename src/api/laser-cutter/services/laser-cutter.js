'use strict';

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::laser-cutter.laser-cutter');
