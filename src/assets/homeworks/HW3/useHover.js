import { useCallback, useRef, useState } from 'react';

export function useHover() {
  const [hovered, setHovered] = useState(false);
  const nodeRef = useRef(null);

  const onEnter = useCallback(() => setHovered(true), []);
  const onLeave = useCallback(() => setHovered(false), []);

  const ref = useCallback(
    node => {
      if (nodeRef.current) {
        nodeRef.current.removeEventListener('mouseenter', onEnter);
        nodeRef.current.removeEventListener('mouseleave', onLeave);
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
