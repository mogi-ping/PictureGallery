import React, { useEffect, useState } from 'react';
import ImageFallback from './ImageFallback.jsx';

export default function ImageViewer({ image, onClose }) {
  const [hasError, setHasError] = useState(false);
  useEffect(() => {
    function handleKey(event) { if (event.key === 'Escape') onClose(); }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);
  return (
    <div className="viewer-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section className="viewer" role="dialog" aria-modal="true" aria-label="Просмотр изображения">
        <button className="viewer-close" onClick={onClose} aria-label="Закрыть">×</button>
        <div className="viewer-image">{hasError ? <ImageFallback /> : <img src={image.imageUrl} alt={image.title} onError={() => setHasError(true)} />}</div>
        <div className="viewer-caption"><h2>{image.title}</h2><span>{image.category}</span></div>
      </section>
    </div>
  );
}
