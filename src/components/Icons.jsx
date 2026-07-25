const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const paths = {
  camera: 'M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z|M12 17a4 4 0 100-8 4 4 0 000 8z',
  'camera-indoor': 'M3 9a2 2 0 012-2h5l2 2h7a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2V9z|M12 16a3 3 0 100-6 3 3 0 000 6z',
  'camera-pan': 'M7 20a5 5 0 015-5h0a5 5 0 015 5|M12 15V9|M9 6a3 3 0 116 0 3 3 0 01-6 0z',
  floodlight: 'M4 9l3-3h10l3 3v3l-3 3H7l-3-3V9z|M9 6V4|M15 6V4|M12 15v6',
  doorbell: 'M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2z|M12 8a2 2 0 100 4 2 2 0 000-4z|M9 16h6',
  'camera-battery': 'M7 3h6l1 3h3a1 1 0 011 1v13a1 1 0 01-1 1H7a1 1 0 01-1-1V7a1 1 0 011-1h1L7 3z|M12 12a2 2 0 100 4 2 2 0 000-4z',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z',
  'shield-outline': 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z',
  'shield-check': 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z|M9 12l2 2 4-4',
  sensor: 'M12 4v3|M12 17v3|M4.2 6.2l2.1 2.1|M17.7 15.7l2.1 2.1|M4.2 17.8l2.1-2.1|M17.7 8.3l2.1-2.1|M9 12a3 3 0 106 0 3 3 0 00-6 0z',
  'sensor-entry': 'M4 3h6v18H4z|M14 3h6v18h-6z|M8 12h2|M18 12h2',
  'sensor-motion': 'M12 21c4-4 7-7.6 7-11a7 7 0 10-14 0c0 3.4 3 7 7 11z|M12 12a2 2 0 100-4 2 2 0 000 4z',
  hub: 'M4 15h16|M6 15V9a6 6 0 0112 0v6|M4 15v3a1 1 0 001 1h1a1 1 0 001-1v-3|M17 15v3a1 1 0 001 1h1a1 1 0 001-1v-3',
  'plus-shield': 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z|M12 9v6|M9 12h6',
  'sd-card': 'M6 3h9l4 4v14a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z|M8 3v5h7V3|M8 13h8v6H8z',
  smoke: 'M12 3a5 5 0 015 5c0 3-2 4-2 7H9c0-3-2-4-2-7a5 5 0 015-5z|M9 19h6|M10 22h4',
  warranty: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z|M12 8v4l3 2',
  truck: 'M2 7h11v9H2z|M13 10h4l3 3v3h-7z|M6 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z|M17 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
};

export function Icon({ name, size = 22, className = '' }) {
  const spec = paths[name] || paths.shield;
  const subpaths = spec.split('|');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      {subpaths.map((d, i) => (
        <path key={i} d={d} {...strokeProps} />
      ))}
    </svg>
  );
}

export function Chevron({ open }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      className={`chevron ${open ? 'chevron--open' : ''}`}
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" {...strokeProps} strokeWidth={2} />
    </svg>
  );
}
