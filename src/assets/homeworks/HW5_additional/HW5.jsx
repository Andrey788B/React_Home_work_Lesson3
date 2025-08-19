import { useWindowScroll } from '../HW5_additional/useWindowScroll';

export default function HW5_add() {
  const [scroll, scrollTo] = useWindowScroll();

  return (
    <div style={{ height: "200vh", padding: 16 }}>
      <p>Scroll position x: {scroll.x}, y: {scroll.y}</p>
      <button onClick={() => scrollTo({ y: 0, behavior: "smooth" })}>
        Scroll to top
      </button>
    </div>
  );
}
