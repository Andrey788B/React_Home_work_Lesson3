import { RefCallback, useCallback, useRef, useState } from 'react';

export function useHover<T extends HTMLElement = HTMLElement>(): {
  hovered: boolean;
  ref: RefCallback<T>;
} {
  const [hovered, setHovered] = useState(false);
  const nodeRef = useRef<T | null>(null);

  const onEnter = useCallback(() => setHovered(true), []);
  const onLeave = useCallback(() => setHovered(false), []);

  const ref = useCallback<RefCallback<T>>(
    node => {
      if (nodeRef.current) {
        nodeRef.current.removeEventListener('mouseenter', onEnter);
        nodeRef.current.removeEventListener('mouseleave', onLeave)
      }
      if (node) {
        node.addEventListener('mouseenter', onEnter);
        node.addEventListener('mouseleave', onLeave);
      }
      nodeRef.current = node;
    },
    [onEnter, onLeave]
  );

  return { hovered, ref };
}
