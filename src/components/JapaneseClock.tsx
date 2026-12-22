import { useEffect, useId, useState } from 'react';

const numerals = ['十二', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一'];
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const dateFormat = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', month: '2-digit', day: '2-digit' });

export function JapaneseClock() {
  const [now, setNow] = useState(() => new Date());
  const gradient = useId().replace(/:/g, '');
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const time = timeFormat.format(now);
  const [hours, minutes, seconds] = time.split(':').map(Number);
  const day = dateFormat.format(now).replace('/', '.');
  return (
    <div className="japanese-clock" aria-label={`日本時間 ${time}`}>
      <svg viewBox="0 0 104 104" width="104" height="104" aria-hidden="true">
        <defs>
          <radialGradient id={`${gradient}-face`}><stop stopColor="#122137" /><stop offset="1" stopColor="#03060b" /></radialGradient>
          <linearGradient id={`${gradient}-metal`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".45" stopColor="#8edafa" /><stop offset="1" stopColor="#0a9ff0" /></linearGradient>
        </defs>
        <circle cx="52" cy="52" r="50" fill={`url(#${gradient}-face)`} stroke={`url(#${gradient}-metal)`} strokeOpacity=".68" strokeWidth=".7" />
        <circle cx="52" cy="52" r="46" fill="none" stroke="#8edafa" strokeOpacity=".18" strokeWidth=".5" />
        {Array.from({ length: 60 }, (_, i) => <line key={i} x1="52" y1="5.5" x2="52" y2={i % 5 === 0 ? 9 : 7.2} transform={`rotate(${i * 6} 52 52)`} stroke="#8edafa" strokeOpacity={i % 5 === 0 ? .7 : .24} strokeWidth=".65" />)}
        {numerals.map((numeral, i) => {
          const angle = i * Math.PI / 6 - Math.PI / 2;
          return <text key={numeral} x={52 + Math.cos(angle) * 35} y={52 + Math.sin(angle) * 35} textAnchor="middle" dominantBaseline="central" fill={i === 0 ? '#ff8a72' : '#cce4f8'} className="clock-numeral">{numeral}</text>;
        })}
        <path d="M50.6 54 52 29 53.4 54Z" fill={`url(#${gradient}-metal)`} transform={`rotate(${(hours % 12) * 30 + minutes / 2} 52 52)`} />
        <path d="M51 56 52 16 53 56Z" fill={`url(#${gradient}-metal)`} transform={`rotate(${minutes * 6 + seconds / 10} 52 52)`} />
        <line x1="52" y1="60" x2="52" y2="14" stroke="#ff8a72" strokeWidth=".8" transform={`rotate(${seconds * 6} 52 52)`} />
        <circle cx="52" cy="52" r="2.5" fill="#ff8a72" /><circle cx="52" cy="52" r="1" fill="#fff" />
      </svg>
      <div className="clock-digital"><span className="clock-date">TOKYO, JP <i>{day}</i></span><time dateTime={now.toISOString()}>{time.slice(0, 5)}<span>{time.slice(5)}</span></time><span className="clock-zone"><i />日本時間 JST</span></div>
    </div>
  );
}
