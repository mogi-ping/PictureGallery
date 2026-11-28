import React, { useCallback, useEffect, useMemo, useState } from 'react';
import initialGallery from './data/gallery.json';
import ImageCard from './components/ImageCard.jsx';
import GalleryFilters from './components/GalleryFilters.jsx';
import ImageForm from './components/ImageForm.jsx';
import ImageViewer from './components/ImageViewer.jsx';

const STORAGE_KEY = 'practice2.gallery.v1';
function readInitialGallery() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) { console.warn('Не удалось прочитать localStorage:', error); }
  return initialGallery;
}

export default function App() {
  const [images, setImages] = useState(readInitialGallery);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все категории');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [activeView, setActiveView] = useState('all');
  const [formImage, setFormImage] = useState(undefined);
  const [viewImage, setViewImage] = useState(null);
  const [storageError, setStorageError] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(images)); setStorageError(false); }
    catch (error) { console.error('Ошибка сохранения:', error); setStorageError(true); }
  }, [images]);

  const showNotice = useCallback(message => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3000);
  }, []);

  const filteredImages = useMemo(() => images.filter(image => {
    const matchesQuery = image.title.toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru'));
    const matchesCategory = category === 'Все категории' || image.category === category;
    const matchesFavorite = !favoritesOnly || image.isFavorite;
    const matchesView = activeView !== 'favorites' || image.isFavorite;
    return matchesQuery && matchesCategory && matchesFavorite && matchesView;
  }), [images, query, category, favoritesOnly, activeView]);

  function handleSave(data) {
    if (formImage) {
      setImages(current => current.map(item => item.id === formImage.id ? { ...item, ...data } : item));
      showNotice('Изменения сохранены');
    } else {
      setImages(current => [{ id: crypto.randomUUID(), ...data, isFavorite: false, createdAt: new Date().toISOString() }, ...current]);
      showNotice('Изображение добавлено');
    }
    setFormImage(undefined);
  }
  function handleDelete(id) {
    if (!window.confirm('Удалить это изображение из галереи?')) return;
    setImages(current => current.filter(item => item.id !== id));
    if (viewImage?.id === id) setViewImage(null);
    showNotice('Изображение удалено');
  }
  function toggleFavorite(id) {
    setImages(current => current.map(item => item.id === id ? { ...item, isFavorite: !item.isFavorite } : item));
  }
  function resetFilters() { setQuery(''); setCategory('Все категории'); setFavoritesOnly(false); }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" onClick={() => {setActiveView('all'); resetFilters();}}><span className="brand-mark">К</span><span><strong>Кадр</strong><small>КОЛЛЕКЦИЯ ИЗОБРАЖЕНИЙ</small></span></a>
        <div className="side-label">МОЯ КОЛЛЕКЦИЯ</div>
        <nav className="side-nav">
          <button className={activeView === 'all' ? 'active' : ''} onClick={() => setActiveView('all')}><span>▦</span> Все изображения <b>{images.length}</b></button>
          <button className={activeView === 'favorites' ? 'active' : ''} onClick={() => setActiveView('favorites')}><span>♡</span> Избранное <b>{images.filter(item => item.isFavorite).length}</b></button>
        </nav>
        <div className="sidebar-bottom"><span className="side-label">УЧЕБНАЯ ПРАКТИКА</span><span>React · Галерея изображений</span></div>
      </aside>
      <main className="main-content" id="top">
        <header className="topbar"><span>РАБОЧЕЕ ПРОСТРАНСТВО</span><span className="storage-status"><i /> localStorage</span></header>
        <section className="page-heading"><div><span className="eyebrow">МОЯ КОЛЛЕКЦИЯ</span><h1>{activeView === 'favorites' ? 'Избранное' : 'Моя галерея'}</h1><p>{images.length} изображений · личная коллекция</p></div><button className="primary-button add-button" onClick={() => setFormImage(null)}><span>＋</span> Добавить изображение</button></section>
        <GalleryFilters query={query} setQuery={setQuery} category={category} setCategory={setCategory} favoritesOnly={favoritesOnly} setFavoritesOnly={setFavoritesOnly} onReset={resetFilters} />
        {storageError && <div className="storage-warning" role="alert">Не удалось сохранить изменения в localStorage. Проверьте настройки хранилища браузера.</div>}
        {filteredImages.length > 0 ? <section className="gallery-grid" aria-label="Изображения">
          {filteredImages.map(image => <ImageCard key={image.id} image={image} onOpen={setViewImage} onFavorite={toggleFavorite} onEdit={setFormImage} onDelete={handleDelete} />)}
        </section> : <section className="empty-state"><div className="empty-icon">▧</div><h2>{images.length === 0 ? 'Галерея пуста' : 'Ничего не найдено'}</h2><p>{images.length === 0 ? 'Добавьте первое изображение, чтобы начать коллекцию.' : 'Попробуйте изменить запрос или сбросить фильтры.'}</p><div className="empty-actions">{images.length === 0 ? <button className="primary-button" onClick={() => setFormImage(null)}>＋ Добавить изображение</button> : <><button className="secondary-button" onClick={resetFilters}>Сбросить фильтры</button><button className="primary-button" onClick={() => setFormImage(null)}>Добавить изображение</button></>}</div></section>}
        <footer className="page-footer"><span>КАДР / ГАЛЕРЕЯ ИЗОБРАЖЕНИЙ</span><span>{filteredImages.length} из {images.length}</span></footer>
      </main>
      {formImage !== undefined && <ImageForm initialData={formImage || null} onSubmit={handleSave} onClose={() => setFormImage(undefined)} />}
      {viewImage && <ImageViewer key={viewImage.id} image={viewImage} onClose={() => setViewImage(null)} />}
      {notice && <div className="toast" role="status">✓ {notice}</div>}
    </div>
  );
}
