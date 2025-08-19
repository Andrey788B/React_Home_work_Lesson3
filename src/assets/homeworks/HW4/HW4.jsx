import { useState, useEffect } from 'react';
import { useViewportSize } from '../HW4/useViewportSize.js';

export default function HW4() {
  const { width, height } = useViewportSize();

  const [boxWidth, setBoxWidth] = useState(700);
  const [boxHeight, setBoxHeight] = useState(350);

  useEffect(() => {
    setBoxWidth(w => clamp(w, 0, width));
    setBoxHeight(h => clamp(h, 0, height));
  }, [width, height]);

  const onWidthChange = e => {
    const n = toNumber(e.target.value);
    setBoxWidth(clamp(n, 0, width));
  };
  const onHeightChange = e => {
    const n = toNumber(e.target.value);
    setBoxHeight(clamp(n, 0, height));
  };

  return (
    <div
      style={{
        width: boxWidth,
        height: boxHeight,
        margin: '32px auto',
        padding: 16,
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        textAlign: 'center',
        boxSizing: 'border-box',
      }}
    >
      <h3>Viewport size</h3>
      <div style={{ fontSize: 24, marginBottom: 12 }}>
        Width: <b>{width}</b> px, Height: <b>{height}</b> px
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <label>
          Box width:&nbsp;
          <input
            type='number'
            value={boxWidth}
            onChange={onWidthChange}
            min={0}
            max={width}
            step={10}
          />
        </label>
        <label>
          Box height:&nbsp;
          <input
            type='number'
            value={boxHeight}
            onChange={onHeightChange}
            min={0}
            max={height}
            step={10}
          />
        </label>
        <button
          onClick={() => {
            setBoxWidth(width);
            setBoxHeight(height);
          }}
        >
          Fit to viewport
        </button>
      </div>
    </div>
  );
}


function toNumber(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}
