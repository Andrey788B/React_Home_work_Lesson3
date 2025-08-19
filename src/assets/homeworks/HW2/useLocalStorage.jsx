import { useCallback, useEffect, useState } from 'react';


export function useLocalStorage(key) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? null : raw; // строка или null
    } catch {
      return null; 
    }
  });

  // задать значение (строка)
  const setItem = useCallback(
    next => {
      try {
        const str = String(next);
        localStorage.setItem(key, str);
        setValue(str);
      } catch {
        /* игнор ошибки квоты/доступа */
      }
    },
    [key]
  );

  const removeItem = useCallback(() => {
    try {
      localStorage.removeItem(key);
    } finally {
      setValue(null);
    }
  }, [key]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      setValue(raw === null ? null : raw);
    } catch {
      setValue(null);
    }
  }, [key]);

  useEffect(() => {
    const onStorage = e => {
      if (e.key === key) setValue(e.newValue);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  return [value, { setItem, removeItem }];
}
