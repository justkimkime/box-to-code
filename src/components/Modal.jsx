import React from 'react';

export default function Modal({ title, titleId, className, children, onClose }) {
  return (
    <div className="preview-overlay" onKeyDown={(event) => { if (event.key === 'Escape') onClose(); }}>
      <div className={className ? 'result-preview ' + className : 'result-preview'} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="bar preview-bar">
          <h2 id={titleId}>{title}</h2>
          <button type="button" autoFocus onClick={onClose}>닫기</button>
        </div>
        {children}
      </div>
    </div>
  );
}
