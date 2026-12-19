const categories = require('../data/categories.json');

const manifest = {
  id: 'community.oscar-death-race',
  version: '0.2.0',
  name: 'Oscar Death Race',
  description: 'Catálogo com os filmes do Oscar 2027, por categoria.',

  resources: ['catalog'],
  types: ['movie'],

  catalogs: [
    {
      type: 'movie',
      id: 'oscar-2027',
      name: 'Oscar 2027',
      extra: [
        {
          name: 'genre',
          options: categories.map((category) => category.name),
          isRequired: false,
        },
        { name: 'skip', isRequired: false },
      ],
    },
  ],
};

module.exports = manifest;
