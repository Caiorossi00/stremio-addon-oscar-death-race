const categories = require('../data/categories.json');

const manifest = {
  id: 'community.oscar-death-race',
  version: '1.0.0',
  name: 'Oscar Death Race',
  description: 'Catalog of 2027 Oscar films organized by category, developed by @Caiorossi.dev',
  logo: 'https://github.com/Caiorossi00/stremio-addon-oscar-death-race/blob/main/data/images/logo.png?raw=true',
  resources: ['catalog'],
  types: ['movie'],

  catalogs: [
    {
      type: 'movie',
      id: 'oscar-2027',
      name: 'Oscar Deathrace 2027',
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
