import type { SVGProps } from 'react';

const paths: Record<string, string> = {
  spark: 'm16 3 2.7 8.3L27 14l-8.3 2.7L16 25l-2.7-8.3L5 14l8.3-2.7L16 3ZM26 22v8m-4-4h8M5 2v6M2 5h6',
  window: 'M4 5h24v22H4zM4 11h24M8 8h.1m3 0h.1m3 0h.1M8 16h9m-9 5h6m7-5h3v7h-3z',
  server: 'M5 4h22v9H5zM5 19h22v9H5zM9 8h.1m3 0h.1m-3 15h.1m3 0h.1M20 8h3m-3 15h3M16 13v6',
  mobile: 'M10 2h12a2 2 0 0 1 2 2v24a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM13 6h6m-4 20h2M8 10h16',
  data: 'M6 7c0-6 20-6 20 0S6 13 6 7Zm0 0v9c0 6 20 6 20 0V7M6 16v9c0 6 20 6 20 0v-9M10 15h.1m0 9h.1',
  cloud: 'M8 25a6 6 0 0 1-1-12A9 9 0 0 1 24 10a7.5 7.5 0 0 1 1 15M16 15v16m-5-5 5 5 5-5',
  shield: 'm16 3 11 4v8c0 7-6 11-11 15C11 26 5 22 5 15V7l11-4Zm-5 13 4 4 7-8',
  check: 'M26 10V5H5v22h21v-7M11 15l5 5L30 5M9 9h5',
  workflow: 'M12 3h8v8h-8zM2 22h8v8H2zM22 22h8v8h-8zM16 11v6M6 22v-5h20v5M16 17v10',
  compass: 'M29 16a13 13 0 1 1-26 0 13 13 0 0 1 26 0Zm-8-5-3 8-8 3 3-8 8-3ZM16 1v3m0 24v3M1 16h3m24 0h3',
  message: 'M4 5h24v18H13l-7 6v-6H4V5Zm6 7h12m-12 5h8',
  code: 'm11 9-7 7 7 7m10-14 7 7-7 7M18 5l-4 22',
  bag: 'M5 10h22l-2 20H7L5 10Zm6 0V7a5 5 0 0 1 10 0v3M11 15v1m10-1v1',
  mail: 'M3 6h26v20H3zM3 7l13 11L29 7',
  arrow: 'M5 16h22m-8-8 8 8-8 8',
  quote: 'M4 17h8v11H2V17c0-7 2-11 9-13M22 17h8v11H20V17c0-7 2-11 9-13',
};

export function LineIcon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name] ?? paths.code} /></svg>;
}
