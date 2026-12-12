import React from 'react';
import Modal from './Modal.jsx';

export default function ImageTip({ onClose }) {
  return (
    <Modal title="이미지 영역 동작 원리" titleId="image-tip-title" className="image-tip" onClose={onClose}>
      <div className="preview-content image-tip-content">
        <p><strong>중요한 것은 사용하고자 하는 이미지와 <code>.pic</code> 영역의 가로세로 비율을 맞추는 것입니다.</strong> <code>.pic</code>이 16:9라면 <code>&lt;img&gt;</code>에 넣는 이미지도 16:9로 준비해 주세요. 원본이 1600×900px이고 표시 영역이 320×180px처럼 크기가 달라도, 비율이 같으면 여백이나 잘림 없이 표시됩니다.</p>
        <p><code>.pic</code>은 이미지가 표시될 공간입니다. 이미지를 넣음으로써 <code>.pic</code>의 너비와 높이가 정해지고, <code>background-image</code>는 그 안에서 원본 비율을 유지하며 확대·축소됩니다.</p>
        <ul>
          <li><code>contain</code>은 이미지 전체가 영역 안에 들어오도록 맞춥니다. 가로로 긴 이미지를 정사각형 영역에 넣으면 위아래에 여백이 생깁니다.</li>
          <li><code>cover</code>는 이미지가 영역 전체를 채우도록 맞춥니다. 같은 이미지를 정사각형 영역에 넣으면 좌우 일부가 잘립니다.</li>
        </ul>
        <p><strong>원본 이미지가 16:9와 다른 비율이라면</strong>, 아래 선언을 이미지 비율에 맞게 수정하거나 삭제해 주세요. 이미지의 원본 비율에 따라 <code>.pic</code>의 높이가 자동으로 맞춰집니다.</p>
        <pre><code>aspect-ratio: 16 / 9;</code></pre>
      </div>
    </Modal>
  );
}
