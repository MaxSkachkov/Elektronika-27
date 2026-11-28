export const DAY=86400*32768;export const Q=32768;
export const mod=(a,b)=>((a%b)+b)%b;
export function decode(t){const s=Math.floor(mod(t,DAY)/Q);return {h:Math.floor(s/3600),m:Math.floor(s/60)%60,s:s%60,d512:mod(t,512),d64:Math.floor(mod(t,Q)/512),dots:mod(t,Q)<Q/2};}
export function localTicks(d=new Date()){return ((d.getHours()*3600+d.getMinutes()*60+d.getSeconds())*1000+d.getMilliseconds())*Q/1000;}
export function press(t,key){const {h,m,s}=decode(t);const f=mod(t,Q);if(key==='S1')return (h*3600+m*60)*Q+mod(t,512);if(key==='S2')return (h*3600+((m+1)%60)*60+s)*Q+f;if(key==='S3')return (((h+1)%24)*3600+m*60+s)*Q+f;return t;}
