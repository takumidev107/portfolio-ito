/** Fine-line medallion illustrations matching the reference's six circular motifs. */
export function ReasonIcon({ index }: { index: number }) {
  return <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {index === 0 ? <>
      <circle cx="40" cy="33" r="23" /><circle cx="40" cy="33" r="18" /><circle cx="40" cy="33" r="13" />
      <path d="m40 23 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6ZM23 48l-12 15 10 1 4 9 13-17m19-8 12 15-10 1-4 9-13-17M27 51l-7 10m33-10 7 10M24 17l-3 5m36-5 3 5" />
    </> : index === 1 ? <>
      <circle cx="40" cy="20" r="14" /><circle cx="40" cy="20" r="10" /><path d="m35 20 4 4 7-8M20 10l-5-3m45 3 5-3M19 22h-7m49 0h7M19 32l-5 3m47-3 5 3" />
      <path d="m8 39 8 3-7 20-7-4 6-19Zm64 0-8 3 7 20 7-4-6-19ZM16 47l10-5 12 4m26 1-11-5-14 3-11 11c-3 4 2 7 5 4l8-7 15 13c5 4 8 0 5-3L47 52m-18 8-3-3m-7-6 7 6m34 4 7-8M24 60l-5 6c-2 3 2 6 4 4l5-6c3-3-1-7-4-4Zm5 4-6 7c-2 3 2 6 4 4l6-7c3-3-1-7-4-4Zm5 5-5 6c-2 3 2 5 4 3l5-5c3-3-1-7-4-4Zm5 4-3 4c-2 3 2 5 4 3l3-4c3-3-1-6-4-3Zm5 0 6 5c3 3 7-1 4-4m-3-7 7 6c3 3 7-1 4-4" />
    </> : index === 2 ? <>
      <rect x="8" y="8" width="64" height="46" rx="4" /><path d="M8 36h64M8 45h64M34 54l-3 11h-6m21-11 3 11h6M22 22l-4-4 4-4m11 0 4 4-4 4M44 17h5m-5 6h8M13 40h17m4 0h26" /><circle cx="59" cy="21" r="6" /><path d="M31 65h18" />
    </> : index === 3 ? <>
      <circle cx="23" cy="21" r="14" /><circle cx="57" cy="21" r="14" /><circle cx="23" cy="58" r="14" /><circle cx="57" cy="58" r="14" />
      <circle cx="23" cy="17" r="5" /><path d="M13 30c2-11 18-11 20 0M16 59l5 6 10-14" /><circle cx="57" cy="54" r="5" /><path d="M47 67c2-11 18-11 20 0" /><circle cx="57" cy="17" r="5" /><path d="M47 30c2-11 18-11 20 0M36 39h8M40 35v8" />
    </> : index === 4 ? <>
      <rect x="12" y="3" width="20" height="11" rx="4" /><path d="m26 14 3 5v-5M17 8h1m4 0h1m4 0h1" /><circle cx="39" cy="26" r="6" /><path d="M29 43v-7c0-8 20-8 20 0v7M39 14v-5h15v19m-5-2 5-5 5 5" />
      <ellipse cx="40" cy="49" rx="24" ry="7" /><path d="M16 49v5c0 9 48 9 48 0v-5M29 59v17m22-17v17M23 76h12m10 0h12" /><circle cx="13" cy="38" r="6" /><circle cx="67" cy="38" r="6" />
      <path d="M7 48v12c0 5 4 7 10 7h4v10m-18 0V56c0-8 5-9 10-9l8 6m-12 0v6h12m52-11v12c0 5-4 7-10 7h-4v10m18 0V56c0-8-5-9-10-9l-8 6m12 0v6H59" />
    </> : <>
      <path d="M9 16h27l-3 17H12L9 16Zm6 0L20 5m9 11L25 5m-7 15v8m9-8v8M10 38h30v30H10zM10 45h30M15 41h1m4 0h1m4 0h1m-7 9-5 5 5 5m10-10 5 5-5 5m-5-12-3 14" />
      <path d="m56 20 2-6h7l2 6 5 2 5-2 4 6-4 5v5l4 5-4 6-5-2-5 2-2 6h-7l-2-6-5-2-5 2-4-6 4-5v-5l-4-5 4-6 5 2 5-2Z" transform="translate(-4 1) scale(.95)" /><circle cx="54" cy="33" r="8" /><path d="M41 59h13V42m0 17v7m-3 0h6" />
    </>}
  </svg>;
}
