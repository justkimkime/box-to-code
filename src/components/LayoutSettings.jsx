import React from 'react';
import { Choice, NumericTextField } from './Fields.jsx';
import { boxShadows, boxHoverStyles } from '../layout/layoutStyles.js';

export default function LayoutSettings({ settings, grid, useFlexLines, onChange, onAppearanceChange }) {
  const { mode, columns, rows, direction, wrap, boxesPerLine, fillLastLine, justify, align, gap, padding, appearance } = settings;
  return (
    <aside className="panel settings">
      <h3>레이아웃 및 박스 설정</h3>
      <div className="segmented">{['Flex', 'Grid'].map((type) => <button key={type} aria-pressed={mode === type} onClick={() => onChange({ mode: type })}>{type}</button>)}</div>
      {grid ? <div className="fields">
        <NumericTextField id="layout-columns" label="열" value={columns} min={1} max={12} integer onChange={(columns) => onChange({ columns })}/>
        <NumericTextField id="layout-rows" label="행" value={rows} min={1} max={12} integer onChange={(rows) => onChange({ rows })}/>
      </div> : <>
        <Choice id="layout-direction" label="방향" value={direction} options={['row', 'column', 'row-reverse', 'column-reverse']} onChange={(direction) => onChange({ direction })}/>
        <Choice id="layout-wrap" label="줄바꿈" value={wrap} options={['nowrap', 'wrap', 'wrap-reverse']} onChange={(wrap) => onChange({ wrap })}/>
        {useFlexLines && <>
          <NumericTextField id="layout-boxes-per-line" label="한 줄 박스 수" value={boxesPerLine} min={1} max={12} integer onChange={(boxesPerLine) => onChange({ boxesPerLine })}/>
          <label className="checkbox">
            <input id="layout-fill-last-line" type="checkbox" checked={fillLastLine} onChange={(event) => onChange({ fillLastLine: event.target.checked })}/>
            마지막 줄 채우기
          </label>
        </>}
        <Choice id="layout-justify" label="주축 정렬" value={justify} options={['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']} onChange={(justify) => onChange({ justify })}/>
        <Choice id="layout-align" label="교차축 정렬" value={align} options={['stretch', 'flex-start', 'center', 'flex-end', 'baseline']} onChange={(align) => onChange({ align })}/>
      </>}
      <NumericTextField id="layout-gap" label="간격 (px)" value={gap} onChange={(gap) => onChange({ gap })}/>
      <NumericTextField id="layout-padding" label="전체 박스 안쪽 여백 (px)" value={padding} onChange={(padding) => onChange({ padding })}/>
      <details>
        <summary>스타일</summary>
        <NumericTextField id="layout-box-height" label="박스 높이 (px, 0은 자동)" value={appearance.height} max={4000} onChange={(height) => onAppearanceChange({ height })}/>
        <label className="checkbox">
          <input id="layout-background-enabled" type="checkbox" checked={appearance.hasBackground} onChange={(event) => onAppearanceChange({ hasBackground: event.target.checked })}/>
          배경색 사용
        </label>
        {appearance.hasBackground && <label>배경색<input id="layout-background" type="color" value={appearance.background} onChange={(event) => onAppearanceChange({ background: event.target.value })}/></label>}
        <NumericTextField id="layout-border-width" label="테두리 두께 (px)" value={appearance.borderWidth} max={30} onChange={(borderWidth) => onAppearanceChange({ borderWidth })}/>
        <label>테두리 색상<input id="layout-border-color" type="color" value={appearance.borderColor || '#000000'} onChange={(event) => onAppearanceChange({ borderColor: event.target.value })}/></label>
        <NumericTextField id="layout-border-radius" label="모서리 둥글기 (px)" value={appearance.radius} onChange={(radius) => onAppearanceChange({ radius })}/>
        <Choice id="layout-box-shadow" label="그림자" value={appearance.shadow} options={Object.keys(boxShadows)} onChange={(shadow) => onAppearanceChange({ shadow })}/>
        <Choice id="layout-box-hover" label="마우스오버 효과" value={appearance.hover} options={Object.keys(boxHoverStyles)} onChange={(hover) => onAppearanceChange({ hover })}/>
      </details>
    </aside>
  );
}
