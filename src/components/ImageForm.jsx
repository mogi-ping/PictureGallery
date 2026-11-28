import React, { useEffect, useState } from 'react';

const CATEGORIES = ['Природа', 'Город', 'Архитектура', 'Другое'];
export default function ImageForm({ initialData, onSubmit, onClose }) {
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl ?? '');
  const [category, setCategory] = useState(initialData?.category ?? 'Природа');
  const [error, setError] = useState('');
  useEffect(() => {
    function handleKey(event) { if (event.key === 'Escape') onClose(); }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);
  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return setError('Введите название изображения.');
    if (cleanTitle.length > 80) return setError('Название не должно превышать 80 символов.');
    let parsed;
    try { parsed = new URL(imageUrl.trim()); } catch { return setError('Введите корректную ссылку на изображение.'); }
    if (!['http:', 'https:'].includes(parsed.protocol)) return setError('Разрешены только ссылки http:// и https://.');
    if (!CATEGORIES.includes(category)) return setError('Выберите категорию из списка.');
    onSubmit({ title: cleanTitle, imageUrl: parsed.href, category });
  }
  return (
    <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section className="form-modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-heading"><div><span className="eyebrow">ФОРМА {initialData ? 'РЕДАКТИРОВАНИЯ' : 'СОЗДАНИЯ'}</span><h2 id="form-title">{initialData ? 'Изменить изображение' : 'Новое изображение'}</h2></div><button className="close-button" onClick={onClose} aria-label="Закрыть">×</button></div>
        <form onSubmit={handleSubmit}>
          <label>Название *<input autoFocus value={title} maxLength={80} onChange={e => {setTitle(e.target.value); setError('');}} placeholder="Например, Горный пейзаж" /></label>
          <label>URL изображения *<input value={imageUrl} onChange={e => {setImageUrl(e.target.value); setError('');}} placeholder="https://example.com/image.jpg" /></label>
          <label>Категория *<select value={category} onChange={e => setCategory(e.target.value)}>{CATEGORIES.map(item => <option key={item}>{item}</option>)}</select></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Отмена</button><button type="submit" className="primary-button">Сохранить</button></div>
        </form>
      </section>
    </div>
  );
}
