import { useToggle } from '../HW6_additional/useToggle';

export default function HW6_add() {
  const [value, toggle] = useToggle(['blue', 'orange', 'cyan', 'teal']);

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', textAlign: 'center' }}>
      <div
        style={{
          height: 56,
          borderRadius: 8,
          background: value,
          marginBottom: 12,
          border: '1px solid #e5e7eb',
        }}
      />
      <button
        onClick={() => toggle()} // следующий по порядку
        style={{ padding: '8px 12px', borderRadius: 8 }}
      >
        next ({value})
      </button>

      <div
        style={{
          marginTop: 12,
          display: 'flex',
          gap: 8,
          justifyContent: 'center',
        }}
      >
        {/* пример явной установки */}
        {['blue', 'orange', 'cyan', 'teal'].map(c => (
          <button key={c} onClick={() => toggle(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
