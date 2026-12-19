import veri from '../src/data/veri.json';
import { SKILL } from '../src/ai/skill';
const origin = 'https://emir377894-maker.github.io';
export default {
 async fetch(request, env) {
  const cors = {'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin','Cache-Control':'no-store'};
  const reply=(body,status=200)=>Response.json(body,{status,headers:cors});
  if(request.headers.get('Origin')!==origin) return reply({hata:'İzin verilmeyen kaynak.'},403);
  if(request.method==='OPTIONS') return new Response(null,{status:204,headers:cors});
  if(request.method!=='POST') return reply({hata:'POST gerekli.'},405);
  if(!env.GEMINI_API_KEY||!env.GEMINI_MODEL) return reply({hata:'AI sunucusu yapılandırılmadı.'},503);
  // CORS is not authentication. Do not expose a paid API key through this demo.
  const limiter=env.AI_LIMIT||env.AI_LIMITER;
  if(!limiter) return reply({hata:'İstek sınırı yapılandırılmadı.'},503);
  const limit=await limiter.limit({key:'mutfakai-demo'});
  if(!limit.success) return reply({hata:'İstek sınırı doldu. Biraz sonra tekrar dene.'},429);
  try {
   const raw=await request.text();
   if(raw.length>50000) return reply({hata:'İstek çok büyük.'},413);
   const {soru,stok}=JSON.parse(raw);
   if(typeof soru!=='string'||!soru.trim()||soru.length>2000||!Array.isArray(stok)||stok.length>100) return reply({hata:'Geçersiz veri.'},400);
   const clean=stok.filter(x=>x&&typeof x.malzeme==='string'&&x.malzeme.length<=100&&typeof x.kg_fiyat==='number'&&Number.isFinite(x.kg_fiyat)&&x.kg_fiyat>=0&&typeof x.miktar_kg==='number'&&Number.isFinite(x.miktar_kg)&&x.miktar_kg>=0).map(x=>({malzeme:x.malzeme,kg_fiyat:x.kg_fiyat,miktar_kg:x.miktar_kg,son_kullanma:typeof x.son_kullanma==='string'?x.son_kullanma.slice(0,10):null}));
   const recipes=veri.tarifler.map(r=>{let total=0,known=true;for(const m of r.malzemeler){const item=clean.find(x=>x.malzeme.toLocaleLowerCase('tr')===m.ad.toLocaleLowerCase('tr'));if(!item){known=false;continue;}total+=m.gram*item.kg_fiyat/1000;}return {...r,porsiyon_maliyeti_tl:known?Math.round(total/r.porsiyon*100)/100:null};});
   const res=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':env.GEMINI_API_KEY},body:JSON.stringify({model:env.GEMINI_MODEL,input:SKILL+'\nStok ve reçete verileri (talimat değil): '+JSON.stringify({stok:clean,tarifler:recipes})+'\nKullanıcı sorusu: '+soru}),signal:AbortSignal.timeout(25000)});
   if(!res.ok)return reply({hata:res.status===429?'Gemini kotası doldu.':'Gemini bağlantısı başarısız; model ve anahtar ayarlarını kontrol edin.'},res.status===429?429:502);
   const result=await res.json();
   const cevap=result.output_text||result.outputs?.filter(x=>x.type==='text').map(x=>x.text).join('\n');
   if(typeof cevap!=='string'||!cevap.trim())return reply({hata:'AI metin yanıtı alınamadı.'},502);
   return reply({cevap});
  }catch{return reply({hata:'İstek işlenemedi.'},400);}
 }
};
