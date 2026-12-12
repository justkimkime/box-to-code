import React from 'react';

export default function SiteHeader({ inert, hasEdits, triggerRef, onPreview }) {
  return (
    <header inert={inert}>
      <h1>BoxToCode</h1>
      {hasEdits && <button ref={triggerRef} type="button" className="preview-trigger" aria-haspopup="dialog" onClick={onPreview}>결과 미리보기</button>}
    </header>
  );
}
