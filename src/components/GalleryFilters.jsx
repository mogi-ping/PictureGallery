import React from 'react';

export default function GalleryFilters({ query, setQuery, category, setCategory, favoritesOnly, setFavoritesOnly, onReset }) {
  return (
    <section className="filters" aria-label="Фильтры галереи">
      <label className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Поиск по названию" /></label>
      <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Категория">
        <option value="Все категории">Все категории</option><option>Природа</option><option>Город</option><option>Архитектура</option><option>Другое</option>
      </select>
      <label className="favorite-filter"><input type="checkbox" checked={favoritesOnly} onChange={e => setFavoritesOnly(e.target.checked)} /> Только избранное</label>
      <button className="reset-button" onClick={onReset}>Сбросить</button>
    </section>
  );
}
