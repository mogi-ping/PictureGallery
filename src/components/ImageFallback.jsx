import React from 'react';

export default function ImageFallback({ label = 'Не удалось загрузить изображение' }) {
  return (
    <div className="image-fallback" role="img" aria-label={label}>
      <span className="fallback-icon">▧</span>
      <span>{label}</span>
    </div>
  );
}
