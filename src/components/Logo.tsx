/** AKS monogram: cut-corner letters in a wide hexagon. Colours follow the site's gradient. */
export const Logo = () => (
  <svg viewBox="0 0 100 60" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="aks" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#CC4147" />
        <stop offset="1" stopColor="#5E1620" />
      </linearGradient>
    </defs>
    <path d="M18 3h64l15 27-15 27H18L3 30z" fill="url(#aks)" stroke="url(#aks)" strokeWidth="5" strokeLinejoin="round" />
    <g fill="none" stroke="#FFF" strokeWidth="6" strokeLinejoin="miter">
      <path d="M19 43V27l9-9 9 9v16M19 34h18" />
      <path d="M46 10v40M61 10 48 30l13 20" />
      <path d="M83 20H73l-5 5v1l4 4h7l4 4v2l-5 5H67" />
    </g>
  </svg>
);
