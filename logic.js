(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.CultLogic=v})(typeof window==='undefined'?globalThis:window,function(){
const norm=s=>String(s??'').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[‐‑–—]/g,'-').replace(/\s+/g,' ').trim();
const clamp=(v,min=1,max=9999)=>{const n=Math.trunc(Number(v));return Number.isFinite(n)?Math.min(max,Math.max(min,n)):min};
function aggregate(recipes,queue){const map=new Map(),byId=new Map(recipes.map(r=>[String(r.id),r]));let crafts=0;for(const [id,n] of Object.entries(queue)){const r=byId.get(id);if(!r||Number(n)<=0)continue;const count=clamp(n);crafts+=count;for(const i of r.items){const key=norm(i.name);const row=map.get(key)||{key,name:i.name,asset:i.asset,required:0};row.required+=Number(i.q)*count;if(!row.asset&&i.asset)row.asset=i.asset;map.set(key,row)}}const rows=[...map.values()].sort((a,b)=>a.name.localeCompare(b.name,'ru'));return {rows,crafts,units:rows.reduce((s,r)=>s+r.required,0)}}
function filter(recipes,query,category){const words=norm(query).split(' ').filter(Boolean);return recipes.filter(r=>(!category||r.category===category)&&words.every(w=>norm(r.title+' '+(r.aliases||[]).join(' ')+' '+r.items.map(i=>i.name).join(' ')).includes(w)))}
return {norm,clamp,aggregate,filter}
});
