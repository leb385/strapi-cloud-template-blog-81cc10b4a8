'use strict';

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::resin-printer.resin-printer');
