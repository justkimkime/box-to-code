import React, { useState } from 'react';

export function NumberField({ id, label, value, onChange, min = 0, max = 300 }) {
  return <label>{label}<input id={id} type="number" min={min} max={max} value={value} onChange={(event) => onChange(Math.max(min, Math.min(max, Number(event.target.value))))}/></label>;
}
export function Choice({ id, label, value, options, onChange }) {
  return <label>{label}<select id={id} value={value} onChange={(event) => onChange(event.target.value)}>{options.map((item) => <option key={item}>{item}</option>)}</select></label>;
}
export function NumericTextField({ id, label, value, onChange, min = 0, max = 300, weight = false, integer = false }) {
  const [draft, setDraft] = useState(null);
  const normalize = (number) => Math.max(min, Math.min(max, integer ? Math.trunc(number) : number));

  function change(event) {
    const next = event.target.value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, (match) => '.' + match.slice(1).replace(/\./g, ''));
    setDraft(next);
    const number = Number.parseFloat(next);
    if (number >= min && number <= max && !next.endsWith('.')) onChange(normalize(number));
  }

  function commit() {
    const number = Number.parseFloat(draft ?? '');
    if (Number.isFinite(number)) onChange(normalize(number));
    setDraft(null);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      event.currentTarget.blur();
      return;
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const typed = Number.parseFloat(draft ?? '');
    const current = Number.isFinite(typed) ? normalize(typed) : value;
    const step = weight ? 100 : 1;
    const next = current + (event.key === 'ArrowUp' ? step : -step);
    setDraft(null);
    onChange(normalize(Number(next.toPrecision(12))));
  }

  return <div className="typography-field">
    <label htmlFor={id}>{label}</label>
    <div className="typography-control">
      <input id={id} type="text" inputMode="decimal" value={draft ?? value} onChange={change} onBlur={commit}
        onKeyDown={handleKeyDown}/>
      {weight && <div className="weight-buttons">
        <button type="button" aria-label={label + ' 100 줄이기'} disabled={value <= min} onClick={() => onChange(normalize((Math.ceil(value / 100) - 1) * 100))}>−</button>
        <button type="button" aria-label={label + ' 100 늘리기'} disabled={value >= max} onClick={() => onChange(normalize((Math.floor(value / 100) + 1) * 100))}>+</button>
      </div>}
    </div>
  </div>;
}
