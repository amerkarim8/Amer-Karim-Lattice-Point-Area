(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Lattice=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const cross=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
function point(a,b,p){return cross(a,b,p)===0&&p.every((v,i)=>v>=Math.min(a[i],b[i])&&v<=Math.max(a[i],b[i]));}
function contact(a,b,c,d){return point(a,b,c)||point(a,b,d)||point(c,d,a)||point(c,d,b)||(cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0);}
function analyse(raw){
 const lines=String(raw).trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<1776?1632:1776))).split(/\r?\n/).filter(s=>s.trim());
 if(lines.length<3||lines.length>12)throw Error('أدخل من 3 إلى 12 رأسًا.');
 const v=lines.map(s=>{const m=s.trim().match(/^(-?\d{1,2})\s*[,،]\s*(-?\d{1,2})$/);if(!m||Math.abs(+m[1])>8||Math.abs(+m[2])>8)throw Error('اكتب كل رأس بصيغة x,y، بإحداثيات صحيحة من −8 إلى 8.');return [+m[1],+m[2]];});
 if(new Set(v.map(p=>p.join(','))).size!==v.length)throw Error('لا تكرّر أي رأس.');
 const edges=v.map((p,i)=>[p,v[(i+1)%v.length]]);
 for(let i=0;i<v.length;i++){const [a,b]=edges[i],c=edges[(i+1)%v.length][1];if(point(a,b,c)||point(b,c,a))throw Error('الأضلاع تتقاطع أو تتداخل. رتّب الرؤوس على المحيط.');for(let j=i+2;j<v.length;j++)if(!(i===0&&j===v.length-1)&&contact(a,b,...edges[j]))throw Error('الأضلاع تتقاطع أو تتداخل. رتّب الرؤوس على المحيط.');}
 const grid=[];let inside=0,boundary=0;
 for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){
 const p=[x,y];let state='outside';if(edges.some(([a,b])=>point(a,b,p))){state='boundary';boundary++;}else{let odd=false;for(const [a,b] of edges){if((a[1]>y)!==(b[1]>y)&&((cross(a,b,p)>0)===(b[1]>a[1])))odd=!odd;}if(odd){state='inside';inside++;}}
 grid.push({x,y,state});}
 return {v,grid,inside,boundary,area:inside+boundary/2-1};
}
return {analyse};
}));
