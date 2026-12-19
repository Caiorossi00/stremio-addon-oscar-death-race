const test = require('node:test');
const assert = require('node:assert/strict');
const { getCatalog } = require('../src/catalog');

const categories = [
  { id: 'best-sound', name: 'Best Sound' },
  { id: 'best-picture', name: 'Best Picture' },
];
const base = {
  type: 'movie',
  releaseInfo: '2026',
  poster: 'https://example.com/poster.jpg',
  status: 'prediction',
};
const movies = [
  { ...base, id: 'tt0000001', name: 'A', categories: ['best-sound', 'best-picture'] },
  { ...base, id: 'tt0000002', name: 'B', categories: ['best-picture'] },
];
const ids = (metas) => metas.map((meta) => meta.id);

test('filtra pela categoria escolhida', () => {
  const metas = getCatalog({ movies, categories, categoryName: 'Best Sound' });
  assert.deepEqual(ids(metas), ['tt0000001']);
});

test('sem categoria, devolve cada filme uma vez', () => {
  assert.deepEqual(ids(getCatalog({ movies, categories })), ['tt0000001', 'tt0000002']);
});

test('categoria desconhecida devolve lista vazia', () => {
  assert.deepEqual(getCatalog({ movies, categories, categoryName: 'Outra' }), []);
});

test('pagina de 100 em 100', () => {
  const many = Array.from({ length: 130 }, (_, i) => ({ ...movies[0], id: `tt${i}` }));
  assert.equal(getCatalog({ movies: many, categories }).length, 100);
  const page2 = getCatalog({ movies: many, categories, skip: '100' });
  assert.equal(page2.length, 30);
  assert.equal(page2[0].id, 'tt100');
});

test('envia ao Stremio apenas os campos do catálogo', () => {
  const [meta] = getCatalog({ movies, categories });
  assert.deepEqual(Object.keys(meta), ['id', 'type', 'name', 'releaseInfo', 'poster']);
});
