const PAGE_SIZE = 100;

function toMeta({ id, type, name, releaseInfo, poster }) {
  return { id, type, name, releaseInfo, poster };
}

function getCatalog({ movies, categories, categoryName, skip = 0 }) {
  let selected = movies;

  if (categoryName) {
    const category = categories.find((item) => item.name === categoryName);
    if (!category) return [];
    selected = movies.filter((movie) => movie.categories.includes(category.id));
  }

  const start = Number(skip) || 0;
  return selected.slice(start, start + PAGE_SIZE).map(toMeta);
}

module.exports = { getCatalog };
