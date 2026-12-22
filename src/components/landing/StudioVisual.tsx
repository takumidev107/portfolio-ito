import { useId } from 'react';

/** Original, decorative studio imagery. No client or team photographs. */
export function StudioVisual({ variant }: { variant: 'code' | 'network' | 'blueprint' }) {
  const id = useId().replace(/:/g, '');
  const gradient = `${id}-gradient`, glow = `${id}-glow`, clip = `${id}-clip`;
  return <svg className={`studio-visual studio-visual--${variant}`} viewBox="0 0 720 430" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={gradient} x1="0" y1="0" x2="720" y2="430" gradientUnits="userSpaceOnUse"><stop stopColor={variant === 'blueprint' ? '#e5f5fb' : '#061927'} /><stop offset="1" stopColor={variant === 'blueprint' ? '#a2c6e9' : '#0f4560'} /></linearGradient>
      <radialGradient id={glow}><stop stopColor={variant === 'network' ? '#ff8e66' : '#41d5f4'} stopOpacity=".8" /><stop offset="1" stopColor="#41d5f4" stopOpacity="0" /></radialGradient>
      <clipPath id={clip}><rect width="720" height="430" rx="8" /></clipPath>
    </defs>
    <g clipPath={`url(#${clip})`}>
      <rect width="720" height="430" fill={`url(#${gradient})`} />
      {variant === 'code' ? <>
        <ellipse cx="75" cy="270" rx="280" ry="280" fill={`url(#${glow})`} opacity=".35" />
        <g transform="translate(92 -15) rotate(-7 250 220) skewX(-7)">
          <rect width="550" height="490" rx="9" fill="#071a2b" stroke="#6695ac" strokeOpacity=".4" />
          <path d="M0 34h550M43 34v460" stroke="#49677d" strokeOpacity=".45" />
          {[0, 1, 2].map(n => <circle key={n} cx={18 + n * 14} cy="17" r="4" fill={['#ff827d', '#f8c96e', '#6ee2bd'][n]} />)}
          {Array.from({ length: 22 }, (_, row) => <g key={row} transform={`translate(0 ${57 + row * 19})`}>
            <path d="M20 0h9" stroke="#53718b" strokeWidth="3" />
            {Array.from({ length: 4 }, (_, col) => {
              const indent = row % 5 === 0 ? 0 : 15 + row % 3 * 12;
              const x = 64 + indent + col * 102;
              return <path key={col} d={`M${x} 0h${[52, 76, 39, 88][(row + col) % 4]}`} stroke={['#d1a4eb', '#68cde1', '#ebc877', '#82ceb4', '#e792a8'][(row + col) % 5]} strokeWidth="4" strokeLinecap="round" opacity={col === 3 ? .45 : .9} />;
            })}
          </g>)}
        </g>
        <path d="M0 390 720 300v130H0Z" fill="#06131f" fillOpacity=".3" />
      </> : variant === 'network' ? <>
        <ellipse cx="370" cy="340" rx="235" ry="210" fill={`url(#${glow})`} opacity=".7" />
        <g stroke="#70dbf2" strokeOpacity=".25">
          {Array.from({ length: 12 }, (_, n) => <path key={n} d={`M${n * 74 - 130} 430 360 34 ${n * 74 + 40} 430`} />)}
          {[72, 125, 185, 253, 330, 410].map(y => <path key={y} d={`M0 ${y}h720`} />)}
        </g>
        <g stroke="#79d9ef" transform="translate(360 230)">
          <circle r="152" fill="#0b385c" fillOpacity=".45" />
          {[38, 78, 118, 151].map(r => <ellipse key={r} rx={r} ry="152" strokeOpacity=".45" />)}
          {[-112, -67, 0, 67, 112].map(y => <ellipse key={y} cy={y} rx={Math.sqrt(152 ** 2 - y ** 2)} ry={23 + (152 - Math.abs(y)) / 6} strokeOpacity=".4" />)}
          <ellipse rx="196" ry="71" transform="rotate(-26)" strokeOpacity=".8" />
          <ellipse rx="186" ry="65" transform="rotate(31)" strokeOpacity=".3" />
        </g>
        {[[92, 108], [154, 329], [293, 90], [473, 148], [600, 311], [514, 350], [640, 93], [268, 354]].map(([x, y], n) => <g key={n}>
          <path d={`M${x} ${y} 360 230`} stroke="#94dbed" strokeOpacity=".5" />
          <circle cx={x} cy={y} r="17" fill="#75e1ec" fillOpacity=".12" /><circle cx={x} cy={y} r="5" fill="#c7faff" />
        </g>)}
        <path d="m296 192 17-21 28 3 11 21-13 13 16 20-9 31-19 3-12-24-18-9ZM374 123l27 8 16 18-16 25-29 1-13-23ZM391 245l20-21 33 6 16 28-29 11-12 29-24-10Z" fill="#6bcbdc" fillOpacity=".5" />
      </> : <>
        <g stroke="#638fa8" strokeOpacity=".15">{Array.from({ length: 20 }, (_, n) => <path key={n} d={`M${n * 44} 0v430M0 ${n * 37}h720`} />)}</g>
        <g transform="translate(111 18) rotate(8 260 200)">
          <rect x="-27" y="28" width="515" height="346" rx="7" fill="#739bc6" fillOpacity=".25" />
          <rect width="515" height="346" rx="7" fill="#fff" stroke="#a0c1d9" />
          <path d="M0 36h515M141 36v310" stroke="#cadde9" />
          <circle cx="20" cy="19" r="4" fill="#f78d86" /><circle cx="35" cy="19" r="4" fill="#f0ca6a" /><circle cx="50" cy="19" r="4" fill="#66d4b6" />
          <rect x="18" y="60" width="104" height="67" rx="5" fill="#d7ebf5" /><path d="M21 153h80m-80 23h62m-62 23h85m-85 23h73m-73 23h47" stroke="#c1d6e5" strokeWidth="7" strokeLinecap="round" />
          <rect x="165" y="60" width="322" height="123" rx="5" fill="#d6edf5" /><circle cx="424" cy="121" r="44" fill="#78ccd5" />
          <path d="M184 86h128m-128 23h88m-88 23h107" stroke="#6398b3" strokeWidth="7" strokeLinecap="round" />
          {[0, 1, 2].map(n => <g key={n} transform={`translate(${165 + n * 112} 205)`}><rect width="97" height="76" rx="4" fill={['#c3d8f0', '#d8e7ef', '#ccebe6'][n]} /><path d="M0 92h92m-92 13h64" stroke="#becfdf" strokeWidth="5" /></g>)}
        </g>
        <path d="m550 360 83-204 13 6-83 204-16 20Z" fill="#eab875" stroke="#f9e6bb" strokeWidth="3" /><path d="m547 386 16-20-13-6Z" fill="#29485b" />
      </>}
    </g>
  </svg>;
}
