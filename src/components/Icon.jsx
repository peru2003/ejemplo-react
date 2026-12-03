export default function Icon({ name, size = 20 }) {
  const shared = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    bag: <><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></>,
    play: <path d="M8 5.8c0-.8.9-1.3 1.6-.9l9.1 5.5a1.8 1.8 0 0 1 0 3.1l-9.1 5.5a1.1 1.1 0 0 1-1.6-.9V5.8Z" />,
    pause: <><rect x="6" y="5" width="4.5" height="14" rx="1" /><rect x="13.5" y="5" width="4.5" height="14" rx="1" /></>,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    minus: <path d="M5 12h14" />,
    plus: <path d="M12 5v14m-7-7h14" />,
  }
  return paths[name] ? <svg {...shared} fill={['play', 'pause'].includes(name) ? 'currentColor' : 'none'} stroke={['play', 'pause'].includes(name) ? 'none' : 'currentColor'}>{paths[name]}</svg> : null
}
