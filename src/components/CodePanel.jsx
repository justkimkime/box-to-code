import React, { useState } from 'react';

export default function CodePanel({ title, code, children }) {
  const [feedback, setFeedback] = useState(null);
  const status = feedback?.code === code && feedback?.title === title ? feedback.message : '';

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setFeedback({ title, code, message: title + ' 복사 완료' });
    } catch {
      setFeedback({ title, code, message: '코드 영역에서 직접 복사해 주세요.' });
    }
  }

  return <section className="panel output">
    <div className="bar"><h3>{title}</h3>{children}<button onClick={copyCode}>{title} 복사</button></div>
    <pre tabIndex={0} aria-label={title + ' 코드'}><code>{code}</code></pre>
    <p className="status" role="status">{status}</p>
  </section>;
}

