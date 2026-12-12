import React, { useState } from 'react';
import { rule } from '../layout/generateCode.js';
import { hasText, safeImage, imageStyle, imageBackground, txtStyle, titleStyle, textStyle } from '../layout/layoutStyles.js';

export default function Canvas({ boxes, selected, layout, boxStyle, hoverStyle, appearanceStyle, appearance, onAdd, onSelect, onMove }) {
  const [drag, setDrag] = useState(null);
  return (
    <section className="panel stage">
      <div className="bar"><h3>캔버스 <span>{boxes.length}개 박스</span></h3><button className="primary" onClick={onAdd}>+ 박스 추가</button></div>
      <div className="surface">
        {hoverStyle && <style>{rule('.layout > .box:hover', hoverStyle)}</style>}
        {boxes.length === 0 && <p className="empty">박스를 추가해 레이아웃을 시작하세요.</p>}
        <div className="layout" style={layout}>
          {boxes.map((item, index) => <div key={item.id} className={'box' + (item.id === selected ? ' selected' : '')} style={{
            ...boxStyle(item),
            ...appearanceStyle,
            border: appearance.borderWidth ? appearance.borderWidth + 'px solid ' + (appearance.borderColor || 'var(--canvas-border)') : 'none',
          }}
            onClick={() => onSelect(item.id)}
            draggable onDragStart={() => setDrag(item.id)} onDragEnd={() => setDrag(null)}
            onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); onMove(boxes.findIndex(({ id }) => id === drag), index); setDrag(null); }}>
            <button type="button" className="box-label" aria-pressed={item.id === selected}>박스 {index + 1}</button>
            {item.hasImage && <div className="pic" style={{ ...imageStyle(item), ...imageBackground(safeImage(item.image)) }}>
              {!safeImage(item.image) && <span>이미지 영역</span>}
            </div>}
            {hasText(item) && <div className="txt" style={txtStyle(item)}><b style={titleStyle(item)}>{item.title}</b><p style={textStyle(item)}>{item.text}</p></div>}
          </div>)}
        </div>
      </div>
      <p className="hint">박스를 선택해 속성을 수정하거나 드래그해 순서를 바꿀 수 있습니다.</p>
    </section>
  );
}
