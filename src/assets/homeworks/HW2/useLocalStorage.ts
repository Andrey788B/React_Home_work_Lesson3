import { useCallback, useEffect, useState } from "react";

type LocalStorageSetValue = string;
type LocalStorageReturnValue = LocalStorageSetValue | null;
type UseLocalStorageReturn = [
  LocalStorageReturnValue,
  { setItem: (value: LocalStorageSetValue) => void; removeItem: () => void }
];

export function useLocalStorage(key: string): UseLocalStorageReturn {
  const
   [value, setValue] =
    useState<LocalStorageReturnValue>(() => {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? null : raw;
      } catch { return null; }
    });

  const setItem = useCallback((next: LocalStorageSetValue) => {
    try { localStorage.setItem(key, next); setValue(next); } catch {}
  }, [key]);

  const removeItem = useCallback(() => {
    try { localStorage.removeItem(key); } finally { setValue(null); }
  }, [key]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      setValue(raw === null ? null : raw);
    } catch { setValue(null); }
  }, [key]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setValue(e.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  return [value, { setItem, removeItem }];
}