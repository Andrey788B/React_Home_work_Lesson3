import { useCallback, useEffect, useMemo, useReducer } from "react";

/**
 * useToggle(values?) -> [value, toggle]
 * - values не задан: переключает boolean (false ⇄ true), старт = false
 * - values задан: крутит массив по кругу, старт = values[0]
 * - toggle(next) -> установить конкретное значение, если есть в массиве
 */
export function useToggle(values) {
  const list = useMemo(
    () => (Array.isArray(values) && values.length ? values : [false, true]),
    [values]
  );

  const [index, dispatch] = useReducer((i, action) => {
    switch (action.type) {
      case "NEXT":
        return (i + 1) % action.len;            
      case "SET":
        return action.idx;                        
      case "RESET":
        return 0;                                 
      default:
        return i;
    }
  }, 0);

  const value = list[Math.min(index, list.length - 1)];

  // Если список поменялся так, что текущий индекс вне диапазона — сбросим
  useEffect(() => {
    if (index >= list.length) dispatch({ type: "RESET" });
  }, [list.length, index]);

  const toggle = useCallback(
    (next) => {
      if (typeof next !== "undefined") {
        const idx = list.indexOf(next);
        if (idx !== -1) dispatch({ type: "SET", idx });
        return;
      }
      dispatch({ type: "NEXT", len: list.length });
    },
    [list]
  );

  return [value, toggle];
}