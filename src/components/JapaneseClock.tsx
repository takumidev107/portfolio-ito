import { useEffect, useId, useRef, useState } from 'react';

const numerals = ['十二', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一'];
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const dateFormat = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', month: '2-digit', day: '2-digit' });
const JST_OFFSET = 9 * 3600_000;

/** A mechanical tick: the hand snaps forward, overshoots a hair and settles. */
const tick = (fraction: number) => 1 - Math.exp(-fraction * 26) * Math.cos(fraction * 38);

export function JapaneseClock() {
  const [now, setNow] = useState(() => new Date());
  const gradient = useId().replace(/:/g, '');
  const root = useRef<HTMLDivElement>(null);
  const hourHand = useRef<SVGPathElement>(null);
  const minuteHand = useRef<SVGPathElement>(null);
  const secondHand = useRef<SVGGElement>(null);
  const balance = useRef<SVGGElement>(null);
  const gear = useRef<SVGGElement>(null);
  const marks = useRef<(SVGLineElement | null)[]>([]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const element = root.current;
    let frame = 0, tiltX = 0, tiltY = 0, targetX = 0, targetY = 0;
    const follow = (event: PointerEvent) => {
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + 52)) / innerWidth, dy = (event.clientY - (rect.top + 52)) / innerHeight;
      targetX = Math.max(-1, Math.min(1, dy * 2.4)) * -9; targetY = Math.max(-1, Math.min(1, dx * 2.4)) * 11;
    };
    if (!reduced) addEventListener('pointermove', follow, { passive: true });
    const render = () => {
      frame = requestAnimationFrame(render);
      const ms = Date.now() + JST_OFFSET;
      const fraction = (ms % 1000) / 1000;
      const seconds = Math.floor(ms / 1000) % 60;
      const minutes = (ms / 60_000) % 60;
      const hours = (ms / 3_600_000) % 12;
      const secondAngle = (seconds + (reduced ? 0 : tick(fraction))) * 6;
      hourHand.current?.setAttribute('transform', `rotate(${hours * 30} 52 52)`);
      minuteHand.current?.setAttribute('transform', `rotate(${minutes * 6} 52 52)`);
      secondHand.current?.setAttribute('transform', `rotate(${secondAngle} 52 52)`);
      if (reduced) return;
      const t = performance.now() / 1000;
      // Balance wheel: 2.5 Hz oscillation, like the heart of a mechanical movement.
      balance.current?.setAttribute('transform', `rotate(${Math.sin(t * Math.PI * 5) * 150} 52 70)`);
      gear.current?.setAttribute('transform', `rotate(${-t * 4} 52 52)`);
      // The second hand leaves a fading trail of lit markers behind it.
      marks.current.forEach((mark, i) => {
        if (!mark) return;
        const behind = ((secondAngle - i * 6) % 360 + 360) % 360;
        const base = i % 5 === 0 ? .7 : .24;
        mark.setAttribute('stroke-opacity', String(base + (1 - base) * Math.exp(-behind / 16)));
      });
      tiltX += (targetX - tiltX) * .06; tiltY += (targetY - tiltY) * .06;
      const float = Math.sin(t * .9) * 2.2;
      element?.style.setProperty('--clock-transform', `translateY(${float}px) rotateX(${tiltX + Math.sin(t * .7) * 2}deg) rotateY(${tiltY + Math.cos(t * .5) * 3}deg)`);
    };
    render();
    return () => { cancelAnimationFrame(frame); removeEventListener('pointermove', follow); };
  }, []);

  const time = timeFormat.format(now);
  const day = dateFormat.format(now).replace('/', '.');
  return (
    <div className="japanese-clock" aria-label={`日本時間 ${time}`} ref={root}>
      <svg viewBox="0 0 104 104" width="104" height="104" aria-hidden="true">
        <defs>
          <radialGradient id={`${gradient}-face`}><stop stopColor="#122137" /><stop offset="1" stopColor="#03060b" /></radialGradient>
          <linearGradient id={`${gradient}-metal`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".45" stopColor="#8edafa" /><stop offset="1" stopColor="#0a9ff0" /></linearGradient>
          <radialGradient id={`${gradient}-sheen`} cx=".3" cy=".2" r=".9"><stop stopColor="#bfe8ff" stopOpacity=".16" /><stop offset=".5" stopColor="#bfe8ff" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="52" cy="52" r="50" fill={`url(#${gradient}-face)`} stroke={`url(#${gradient}-metal)`} strokeOpacity=".68" strokeWidth=".7" />
        <circle className="clock-breath" cx="52" cy="52" r="50.5" fill="none" stroke="#8edafa" strokeWidth="1.2" />
        <g ref={gear} opacity=".16">
          <circle cx="52" cy="52" r="19" fill="none" stroke="#8edafa" strokeWidth=".5" strokeDasharray="1.4 1.6" />
          <circle cx="52" cy="52" r="15.5" fill="none" stroke="#8edafa" strokeWidth=".35" />
          {Array.from({ length: 6 }, (_, i) => <line key={i} x1="52" y1="37" x2="52" y2="45" stroke="#8edafa" strokeWidth=".35" transform={`rotate(${i * 60} 52 52)`} />)}
        </g>
        <g ref={balance} opacity=".55">
          <circle cx="52" cy="70" r="5.2" fill="none" stroke="#8edafa" strokeOpacity=".5" strokeWidth=".45" />
          <path d="M46.8 70h10.4M52 64.8v10.4" stroke="#8edafa" strokeOpacity=".45" strokeWidth=".35" />
          <circle cx="57.2" cy="70" r=".7" fill="#ff8a72" />
        </g>
        <circle cx="52" cy="52" r="46" fill="none" stroke="#8edafa" strokeOpacity=".18" strokeWidth=".5" />
        {Array.from({ length: 60 }, (_, i) => <line key={i} ref={el => { marks.current[i] = el; }} x1="52" y1="5.5" x2="52" y2={i % 5 === 0 ? 9 : 7.2} transform={`rotate(${i * 6} 52 52)`} stroke="#8edafa" strokeOpacity={i % 5 === 0 ? .7 : .24} strokeWidth=".65" />)}
        {numerals.map((numeral, i) => {
          const angle = i * Math.PI / 6 - Math.PI / 2;
          return <text key={numeral} x={52 + Math.cos(angle) * 35} y={52 + Math.sin(angle) * 35} textAnchor="middle" dominantBaseline="central" fill={i === 0 ? '#ff8a72' : '#cce4f8'} className="clock-numeral">{numeral}</text>;
        })}
        <path ref={hourHand} d="M50.6 54 52 29 53.4 54Z" fill={`url(#${gradient}-metal)`} />
        <path ref={minuteHand} d="M51 56 52 16 53 56Z" fill={`url(#${gradient}-metal)`} />
        <g ref={secondHand}>
          <line x1="52" y1="60" x2="52" y2="14" stroke="#ff8a72" strokeWidth=".8" />
          <circle cx="52" cy="64" r="1.6" fill="none" stroke="#ff8a72" strokeWidth=".6" />
          <circle cx="52" cy="14" r="1.1" fill="#ff8a72" className="clock-second-tip" />
        </g>
        <circle cx="52" cy="52" r="2.5" fill="#ff8a72" /><circle cx="52" cy="52" r="1" fill="#fff" />
        <circle cx="52" cy="52" r="49.5" fill={`url(#${gradient}-sheen)`} pointerEvents="none" />
      </svg>
      <div className="clock-digital"><span className="clock-date">TOKYO, JP <i>{day}</i></span><time dateTime={now.toISOString()}>{time.slice(0, 5)}<span key={time.slice(6)} className="clock-seconds">{time.slice(5)}</span></time><span className="clock-zone"><i />日本時間 JST</span></div>
    </div>
  );
}
