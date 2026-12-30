'use strict';

/**
 * isap service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::isap.isap');
