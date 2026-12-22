const ranges = Object.freeze([
  {name:'S',top:[78,86],under:[63,70]},
  {name:'M',top:[85,93],under:[68,75]},
  {name:'L',top:[92,100],under:[73,80]},
  {name:'LL',top:[99,107],under:[78,85]}
]);
export function matchingSizes(top,under) {
  if (top === '' || under === '') return [];
  top=Number(top);under=Number(under);
  if (!Number.isFinite(top)||!Number.isFinite(under)) return [];
  return ranges.filter(range=>top>=range.top[0]&&top<=range.top[1]&&under>=range.under[0]&&under<=range.under[1]).map(range=>range.name);
}
