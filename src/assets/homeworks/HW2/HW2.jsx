import { useState } from "react";
import { useLocalStorage } from "../HW2/useLocalStorage.ts";

export default function HW2() {
  const [value, { setItem, removeItem }] = useLocalStorage("some-key");
  const [input, setInput] = useState("");

  return (
    <div style={{ maxWidth: 680, margin: "24px auto", padding: 16 }}>
      <p>Значение из LocalStorage: {String(value)}</p>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="новое значение"
        />
        <button onClick={() => setItem(input)}>Задать значение</button>
        <button onClick={removeItem}>Удалить значение</button>
      </div>
    </div>
  );
}