'use strict';

/**
 * isap route
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::isap.isap');
