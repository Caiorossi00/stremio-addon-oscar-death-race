const { addonBuilder } = require('stremio-addon-sdk');
const manifest = require('./manifest');
const { getCatalog } = require('./catalog');
const categories = require('../data/categories.json');
const movies = require('../data/movies.json');

const builder = new addonBuilder(manifest);

builder.defineCatalogHandler(async ({ type, id, extra }) => {
  if (type !== 'movie' || id !== 'oscar-2027') {
    return { metas: [] };
  }

  return {
    metas: getCatalog({
      movies,
      categories,
      categoryName: extra.genre,
      skip: extra.skip,
    }),
  };
});

module.exports = builder.getInterface();
