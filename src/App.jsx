import React, { useRef, useState } from 'react';
import BoxProperties from './components/BoxProperties.jsx';
import Canvas from './components/Canvas.jsx';
import CodeOutput from './components/CodeOutput.jsx';
import ImageTip from './components/ImageTip.jsx';
import { LightbulbIcon } from './components/Icons.jsx';
import LayoutSettings from './components/LayoutSettings.jsx';
import ResultPreview from './components/ResultPreview.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import { generateCode } from './layout/generateCode.js';
import { getLayoutStyles, newBox } from './layout/layoutStyles.js';

export default function App() {
  const [settings, setSettings] = useState({
    mode: 'Flex', gap: 16, padding: 14, direction: 'row', wrap: 'wrap',
    boxesPerLine: 3, fillLastLine: true, justify: 'flex-start', align: 'stretch', columns: 3, rows: 1,
    appearance: { height: 0, hasBackground: false, background: '#ffffff', borderWidth: 1, borderColor: '', radius: 6, shadow: '없음', hover: '없음' },
  });
  const previewTrigger = useRef(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const tipTrigger = useRef(null);
  const [tipOpen, setTipOpen] = useState(false);
  const [boxes, setBoxes] = useState(() => [newBox(), newBox(), newBox()]);
  const [selected, setSelected] = useState(null);
  const [format, setFormat] = useState('JSX');
  const [applyFeedback, setApplyFeedback] = useState(null);
  const editorConfiguration = JSON.stringify({ settings, boxes });
  const [initialConfiguration] = useState(editorConfiguration);
  const hasEdits = editorConfiguration !== initialConfiguration;
  const box = boxes.find(({ id }) => id === selected);
  const layoutStyles = getLayoutStyles(settings);
  const { grid, useFlexLines, layout, boxStyle, hoverStyle, appearanceStyle } = layoutStyles;
  const { markup, css, previewMarkup } = generateCode(boxes, format, layoutStyles);

  const patchSettings = (changes) => setSettings((current) => ({ ...current, ...changes }));
  const patchAppearance = (changes) => setSettings((current) => ({ ...current, appearance: { ...current.appearance, ...changes } }));
  const patch = (changes) => setBoxes((current) => current.map((item) => item.id === selected ? { ...item, ...changes } : item));
  const add = () => {
    const item = newBox();
    setBoxes((current) => [...current, item]);
    setSelected(item.id);
  };
  function duplicate() {
    const copy = { ...box, id: crypto.randomUUID(), col: 'auto', row: 'auto' };
    setBoxes((current) => {
      const index = current.findIndex(({ id }) => id === box.id);
      return [...current.slice(0, index + 1), copy, ...current.slice(index + 1)];
    });
    setSelected(copy.id);
  }
  function applyBoxSettings() {
    const { hasImage, image, imageWidth, imageHeight, imageFit, title, text, size, weight, titleLineHeight, titleLines, txtMarginTop, textSize, textWeight, textLineHeight, textMarginTop, lines } = box;
    const settings = { hasImage, image, imageWidth, imageHeight, imageFit, title, text, size, weight, titleLineHeight, titleLines, txtMarginTop, textSize, textWeight, textLineHeight, textMarginTop, lines };
    setBoxes((current) => current.map((item) => item.id === box.id ? item : { ...item, ...settings }));
    setApplyFeedback({ id: box.id, count: boxes.length - 1 });
  }
  function move(from, to) {
    if (from === to || from < 0 || to < 0 || to >= boxes.length) return;
    const next = [...boxes];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setBoxes(next);
  }

  function deleteSelected() {
    setBoxes((current) => current.filter(({ id }) => id !== selected));
    setSelected(null);
  }

  function closePreview() {
    setPreviewOpen(false);
    requestAnimationFrame(() => previewTrigger.current?.focus());
  }

  function closeTip() {
    setTipOpen(false);
    requestAnimationFrame(() => tipTrigger.current?.focus());
  }

  const modalOpen = previewOpen || tipOpen;
  return <>
    <SiteHeader inert={modalOpen} hasEdits={hasEdits} triggerRef={previewTrigger} onPreview={() => setPreviewOpen(true)}/>
    <main inert={modalOpen}>
      <div className="intro">
        <h2>레이아웃 만들기</h2>
        <button ref={tipTrigger} type="button" className="tip-trigger" aria-label="사용 팁" aria-haspopup="dialog" onClick={() => setTipOpen(true)}>
          <LightbulbIcon/>
        </button>
      </div>
      <div className="workspace">
        <LayoutSettings settings={settings} grid={grid} useFlexLines={useFlexLines} onChange={patchSettings} onAppearanceChange={patchAppearance}/>
        <Canvas boxes={boxes} selected={selected} layout={layout} boxStyle={boxStyle} hoverStyle={hoverStyle}
          appearanceStyle={appearanceStyle} appearance={settings.appearance} onAdd={add} onSelect={setSelected} onMove={move}/>
        <BoxProperties box={box} boxCount={boxes.length} grid={grid} useFlexLines={useFlexLines} columns={settings.columns} rows={settings.rows}
          applyFeedback={applyFeedback} onChange={patch} onDuplicate={duplicate} onDelete={deleteSelected} onApply={applyBoxSettings}/>
      </div>
      <CodeOutput format={format} markup={markup} css={css} onFormatChange={setFormat}/>
    </main>
    <SiteFooter inert={modalOpen}/>
    {tipOpen && <ImageTip onClose={closeTip}/>}
    {previewOpen && <ResultPreview markup={previewMarkup ?? markup} css={css} onClose={closePreview}/>}
  </>;
}
