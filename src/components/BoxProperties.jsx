import React from 'react';
import { Choice, NumberField, NumericTextField } from './Fields.jsx';

export default function BoxProperties({ box, boxCount, grid, useFlexLines, columns, rows, applyFeedback, onChange, onDuplicate, onDelete, onApply }) {
  return (
    <aside className="panel settings">
      <h3>박스 속성</h3>
      {box ? <>
        <div className="actions">
          <button onClick={onDuplicate}>복제</button>
          <button className="delete" onClick={onDelete}>삭제</button>
        </div>
        {grid ? <div className="fields">
          <Choice id="box-start-column" label="시작 열" value={box.col} options={['auto', ...Array.from({ length: columns }, (_, i) => String(i + 1))]} onChange={(col) => onChange({ col })}/>
          <Choice id="box-start-row" label="시작 행" value={box.row} options={['auto', ...Array.from({ length: rows }, (_, i) => String(i + 1))]} onChange={(row) => onChange({ row })}/>
          <NumberField id="box-column-span" label="열 너비" value={box.cols} min={1} max={12} onChange={(cols) => onChange({ cols })}/>
          <NumberField id="box-row-span" label="행 높이" value={box.rows} min={1} max={12} onChange={(rows) => onChange({ rows })}/>
        </div> : !useFlexLines && <NumberField id="box-flex-grow" label="확장 비율 (flex-grow)" value={box.grow} max={12} onChange={(grow) => onChange({ grow })}/>}
        <details open key={box.id + '-image'}><summary>이미지</summary>
          <label className="checkbox"><input id="box-has-image" type="checkbox" checked={box.hasImage} onChange={(e) => onChange({ hasImage: e.target.checked })}/>이미지 영역 추가</label>
          {box.hasImage && <>
            <label>이미지 URL<input id="box-image-url" type="url" value={box.image} placeholder="https://" onChange={(e) => onChange({ image: e.target.value })}/></label>
            <div className="fields">
              <NumberField id="box-image-width" label="너비 (px)" value={box.imageWidth} max={4000} onChange={(imageWidth) => onChange({ imageWidth })}/>
              <NumberField id="box-image-height" label="높이 (px)" value={box.imageHeight} max={4000} onChange={(imageHeight) => onChange({ imageHeight })}/>
            </div>
            <p className="hint">0은 자동입니다. 너비는 박스에 맞추고 높이는 16:9 비율을 따릅니다.</p>
            <Choice id="box-image-fit" label="이미지 맞춤" value={box.imageFit} options={['contain', 'cover']} onChange={(imageFit) => onChange({ imageFit })}/>
          </>}
        </details>
        <details><summary>텍스트</summary>
          <label>제목<input id="box-title" type="text" value={box.title} onChange={(e) => onChange({ title: e.target.value })}/></label>
          <label>본문<textarea id="box-text" value={box.text} onChange={(e) => onChange({ text: e.target.value })}/></label>
          <div className="fields" key={box.id}>
            <NumericTextField id="box-title-size" label="제목 크기 (px)" value={box.size} min={8} max={96} onChange={(size) => onChange({ size })}/>
            <NumericTextField id="box-title-weight" label="제목 굵기" value={box.weight} min={100} max={900} weight onChange={(weight) => onChange({ weight })}/>
            <NumericTextField id="box-title-line-height" label="제목 줄 높이" value={box.titleLineHeight} min={0.5} max={5} onChange={(titleLineHeight) => onChange({ titleLineHeight })}/>
            <NumericTextField id="box-title-lines" label="제목 줄 제한" value={box.titleLines} min={0} max={20} integer onChange={(titleLines) => onChange({ titleLines })}/>
            <NumericTextField id="box-text-size" label="본문 크기 (px)" value={box.textSize} min={8} max={96} onChange={(textSize) => onChange({ textSize })}/>
            <NumericTextField id="box-text-weight" label="본문 굵기" value={box.textWeight} min={100} max={900} weight onChange={(textWeight) => onChange({ textWeight })}/>
            <NumericTextField id="box-text-line-height" label="본문 줄 높이" value={box.textLineHeight} min={0.5} max={5} onChange={(textLineHeight) => onChange({ textLineHeight })}/>
            <NumericTextField id="box-txt-margin-top" label="텍스트 영역 상단 여백 (px)" value={box.txtMarginTop} min={0} max={300} onChange={(txtMarginTop) => onChange({ txtMarginTop })}/>
            <NumericTextField id="box-text-margin-top" label="본문 상단 여백 (px)" value={box.textMarginTop} min={0} max={300} onChange={(textMarginTop) => onChange({ textMarginTop })}/>
            <NumericTextField id="box-text-lines" label="본문 줄 제한" value={box.lines} min={0} max={20} integer onChange={(lines) => onChange({ lines })}/>
          </div>
        </details>
        <div className="apply-settings">
          <button onClick={onApply} disabled={boxCount < 2} aria-describedby="apply-settings-hint">이 박스의 설정을 전체에 적용</button>
          <p className="hint" id="apply-settings-hint">이미지 URL과 영역 설정, 제목·본문의 내용 및 스타일을 모든 박스에 덮어씁니다.</p>
          <p className="status" role="status">{applyFeedback?.id === box.id ? `다른 박스 ${applyFeedback.count}개에 적용했습니다.` : ''}</p>
        </div>
      </> : <p className="hint">캔버스에서 박스를 선택하세요.</p>}
    </aside>
  );
}
