const P = {
  drop: <path d="M12 3s6 6.2 6 10.5A6 6 0 0 1 6 13.5C6 9.2 12 3 12 3z" />,
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></>,
  peptide: <><circle cx="6" cy="8" r="2.2" /><circle cx="12" cy="15" r="2.2" /><circle cx="18" cy="8" r="2.2" /><path d="M7.6 9.6l3 4M13.4 13.6l3-4" /></>,
  pump: <><rect x="9" y="2.5" width="6" height="5" rx="1.5" /><path d="M12 7.5v3" /><rect x="6" y="10.5" width="12" height="10.5" rx="3" /></>,
  shield: <path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6z" />,
  wave: <path d="M3 9c2.5-3 4.5 3 7 0s4.5 3 7 0 3 .5 4 0M3 15c2.5-3 4.5 3 7 0s4.5 3 7 0 3 .5 4 0" />,
  leaf: <><path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z" /><path d="M5 19c3-5 6-8 10-10" /></>,
  sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  cream: <><rect x="5" y="9.5" width="14" height="10.5" rx="3" /><rect x="6" y="5" width="12" height="4.5" rx="1.5" /></>,
  bubbles: <><circle cx="8" cy="15" r="4" /><circle cx="16.5" cy="8" r="3" /><circle cx="17" cy="17" r="2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>,
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
};
export default function Icon({ n, size = 18 }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>;
}
