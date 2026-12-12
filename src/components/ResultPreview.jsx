import React from 'react';
import resetCss from '../reset.css?raw';
import { rule } from '../layout/generateCode.js';
import Modal from './Modal.jsx';

export default function ResultPreview({ markup, css, onClose }) {
  function renderPreview(element) {
    if (!element) return;
    const root = element.shadowRoot ?? element.attachShadow({ mode: 'open' });
    const styles = document.createElement('style');
    const content = document.createElement('div');
    styles.textContent = resetCss.replace(/\bbody\b/g, ':host') + '\n' + css +
      '\n' + rule('.container > div .pic', { backgroundColor: 'rgb(0 0 0 / 14%)' });
    content.innerHTML = markup;
    root.replaceChildren(styles, content);
  }

  return (
    <Modal title="결과 미리보기" titleId="preview-title" onClose={onClose}>
      <div className="preview-content" ref={renderPreview}/>
    </Modal>
  );
}
