import React, { useState } from 'react';
import ImageFallback from './ImageFallback.jsx';

export default function ImageCard({ image, onOpen, onFavorite, onEdit, onDelete }) {
  const [hasError, setHasError] = useState(false);
  return (
    <article className="image-card">
      <button className="image-preview" onClick={() => onOpen(image)} aria-label={`Открыть ${image.title}`}>
        {hasError ? <ImageFallback /> : <img src={image.imageUrl} alt={image.title} onError={() => setHasError(true)} />}
      </button>
      <button className={`favorite-button ${image.isFavorite ? 'is-favorite' : ''}`} onClick={() => onFavorite(image.id)} aria-label={image.isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'} title="Избранное">
        {image.isFavorite ? '♥' : '♡'}
      </button>
      <div className="card-info">
        <div className="card-title-row"><h3>{image.title}</h3><span className="category-dot" /></div>
        <div className="card-bottom"><span>{image.category}</span><div className="card-actions">
          <button onClick={() => onEdit(image)} title="Редактировать" aria-label="Редактировать">✎</button>
          <button onClick={() => onDelete(image.id)} title="Удалить" aria-label="Удалить">×</button>
        </div></div>
      </div>
    </article>
  );
}
