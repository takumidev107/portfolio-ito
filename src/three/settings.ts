export const POINT_COUNTS = { desktop: 110_000, compact: 55_000 } as const;
export const FORM_SCALES = [.93, .80, .86, .87, .79, .95, .84] as const;
export const MOTIONS = ['petal-wind', 'wingbeat', 'bloom', 'gallop', 'hinged-fan', 'heartbeat', 'snow-drift'] as const;
export const SHAPES = [
  { name: '桜', english: 'SAKURA', number: '壱', color: '#f4b3cf' },
  { name: '蝶', english: 'CHO', number: '弐', color: '#42b9fb' },
  { name: '薔薇', english: 'BARA', number: '参', color: '#fa456b' },
  { name: '馬', english: 'UMA', number: '肆', color: '#b7e5ff' },
  { name: '扇', english: 'OUGI', number: '伍', color: '#8edafa' },
  { name: '心', english: 'KOKORO', number: '陸', color: '#ff718b' },
  { name: '富士', english: 'FUJI', number: '漆', color: '#7dbdff' },
] as const;

export function particleBudget(width: number, height: number) {
  return Math.min(width, height) < 700 ? POINT_COUNTS.compact : POINT_COUNTS.desktop;
}
