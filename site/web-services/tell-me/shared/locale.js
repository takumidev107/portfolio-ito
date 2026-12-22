export const isEnglish=()=>globalThis.document?.documentElement?.lang==='en';
export const apiUrl=path=>isEnglish()?path+(path.includes('?')?'&':'?')+'lang=en':path;
export const assetBase=()=>isEnglish()?'/web-services/tell-me/':'../';
export const englishDate=value=>new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'Asia/Tokyo'}).format(new Date(value))+', '+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Tokyo'}).format(new Date(value))+' JST';
