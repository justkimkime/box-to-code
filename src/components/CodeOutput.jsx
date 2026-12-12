import React from 'react';
import CodePanel from './CodePanel.jsx';

export default function CodeOutput({ format, markup, css, onFormatChange }) {
  return (
    <div className="outputs">
      <CodePanel title={format} code={markup}>
        <fieldset className="format">
          <legend>출력 형식</legend>
          {['JSX', 'HTML'].map((type) => <label key={type}>
            <input type="radio" name="markup-format" value={type} checked={format === type} onChange={() => onFormatChange(type)}/>
            {type}
          </label>)}
        </fieldset>
      </CodePanel>
      <CodePanel title="CSS" code={css}/>
    </div>
  );
}
