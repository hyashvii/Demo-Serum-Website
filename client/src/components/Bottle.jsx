import { useId } from 'react';
export default function Bottle({ tone = '#f7ebc3', label = 'SERUM', ml = 30, className = '', ...rest }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={'bt ' + className} viewBox="0 0 120 300" aria-hidden="true" {...rest}>
      <defs>
        <linearGradient id={'g' + id} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".45" stopColor={tone} stopOpacity=".92" /><stop offset="1" stopColor="#c99d62" stopOpacity=".75" /></linearGradient>
        <linearGradient id={'h' + id} x1="0" x2="1"><stop offset="0" stopColor="#e9cf93" /><stop offset=".5" stopColor="#fff3cf" /><stop offset="1" stopColor="#b98a4a" /></linearGradient>
      </defs>
      <ellipse cx="60" cy="291" rx="44" ry="6" fill="#6b4a2a" opacity=".2" />
      <rect x="44" y="4" width="32" height="62" rx="16" fill="#a97b45" />
      <rect x="40" y="58" width="40" height="22" rx="3" fill={`url(#h${id})`} />
      <rect x="47" y="80" width="26" height="12" fill="#fffaf0" opacity=".6" />
      <rect x="14" y="90" width="92" height="196" rx="18" fill={`url(#g${id})`} stroke="#fff" strokeOpacity=".85" />
      <rect x="21" y="102" width="7" height="168" rx="3.5" fill="#fff" opacity=".6" />
      <rect x="30" y="150" width="62" height="98" rx="3" fill="#fffaf0" opacity=".94" />
      <text x="61" y="176" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="13" letterSpacing="3" fill="#3b2d20">AURELLE</text>
      <line x1="46" x2="76" y1="184" y2="184" stroke="#b98a4a" strokeWidth=".6" />
      <text x="61" y="200" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="6" letterSpacing="1.4" fill="#6b4a2a">{label}</text>
      <text x="61" y="238" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="5" letterSpacing="1" fill="#9a6b3f">SERUM · {ml} ML</text>
    </svg>
  );
}
