import { useCallback, useEffect, useState } from "react";
import { useWindowEvent } from "./useWindowEvent";

export function useViewportSize() {
  const get = () => {
    if (typeof window === "undefined") return { width: 0, height: 0 };
    const vv = window.visualViewport;
    const width = Math.round(vv?.width ?? window.innerWidth);
    const height = Math.round(vv?.height ?? window.innerHeight);
    return { width, height };
  };

  const [size, setSize] = useState(get);

  const onResize = useCallback(() => {
    const next = get();
    setSize((prev) =>
      prev.width === next.width && prev.height === next.height ? prev : next
    );
  }, []);

  
  useEffect(() => { onResize(); }, [onResize]);

  useWindowEvent("resize", onResize);
  useWindowEvent("orientationchange", onResize);

  return size; // { width, height }
}
