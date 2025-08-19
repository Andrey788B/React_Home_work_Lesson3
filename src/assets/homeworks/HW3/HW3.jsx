import { useHover } from '../HW3/useHover.ts';

export default function HW3() {
  const { hovered, ref } = useHover();
  console.log();

  return (
    <div
      ref={ref}
      style={{
        maxWidth: 600,
        margin: '40px auto',
        padding: 16,
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        textAlign: 'center',
      }}
    >
      {hovered ? 'На меня навели мышку' : 'Наведи мышкой на меня'}
    </div>
  );
}
