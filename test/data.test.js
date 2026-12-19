const test = require('node:test');
const assert = require('node:assert/strict');
const categories = require('../data/categories.json');
const movies = require('../data/movies.json');

const isUnique = (list) => new Set(list).size === list.length;

test('há 24 categorias, sem ids ou nomes repetidos', () => {
  assert.equal(categories.length, 24);
  assert.ok(isUnique(categories.map((category) => category.id)));
  assert.ok(isUnique(categories.map((category) => category.name)));
});

test('nenhum filme está duplicado', () => {
  assert.ok(isUnique(movies.map((movie) => movie.id)));
});

test('todos os filmes estão bem preenchidos', () => {
  const validIds = categories.map((category) => category.id);

  for (const movie of movies) {
    const label = movie.name || movie.id;
    assert.match(movie.id, /^tt\d{7,}$/, `${label}: id inválido`);
    assert.equal(movie.type, 'movie', `${label}: type deve ser "movie"`);
    assert.ok(movie.name, `${label}: falta name`);
    assert.match(movie.releaseInfo, /^\d{4}$/, `${label}: releaseInfo deve ser um ano entre aspas`);
    assert.match(movie.poster, /^https:\/\//, `${label}: poster deve ser uma URL https`);
    assert.ok(movie.categories?.length, `${label}: falta categories`);
    assert.ok(isUnique(movie.categories), `${label}: categoria repetida`);
    for (const id of movie.categories) {
      assert.ok(validIds.includes(id), `${label}: categoria desconhecida "${id}"`);
    }
  }
});
