// src/hooks/useWindowScroll.js
import { useCallback, useEffect, useState } from "react";
import { useWindowEvent } from "./useWindowEvent";

export function useWindowScroll() {
  const get = useCallback(() => {
    if (typeof window === "undefined") return { x: 0, y: 0 };
    return {
      x: Math.round(window.pageXOffset ?? window.scrollX ?? 0),
      y: Math.round(window.pageYOffset ?? window.scrollY ?? 0),
    };
  }, []);

  const [scroll, setScroll] = useState(get);

  const onScroll = useCallback(() => {
    const next = get();
    setScroll((prev) =>
      prev.x === next.x && prev.y === next.y ? prev : next
    );
  }, [get]);

  useEffect(() => { onScroll(); }, [onScroll]);

  useWindowEvent("scroll", onScroll, { passive: true });
  useWindowEvent("resize", onScroll);
  useWindowEvent("orientationchange", onScroll);

  const scrollTo = useCallback(
    ({ x = scroll.x, y = scroll.y, behavior } = {}) => {
      if (typeof window === "undefined") return;
      const opts = behavior ? { left: x, top: y, behavior } : { left: x, top: y };
      window.scrollTo(opts);
    },
    [scroll.x, scroll.y]
  );

  return [scroll, scrollTo];
}