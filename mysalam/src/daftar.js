/* ===== PENDAFTARAN =====
   DAFTAR_URL kosong = mod cuba: borang berfungsi tetapi tiada data dihantar. */
const DKEY='mysalam.daftar.v1',MEDAN=[
 ['nama','Nama penuh','Contoh: Siti Aminah binti Ahmad','text','name',80,v=>v.length>2,'Tulis nama penuh anda.'],
 ['email','Email','Contoh: siti@gmail.com','email','email',120,v=>/^[^\s@,;]+@[^\s@,;]+\.[^\s@.,;]{2,}$/.test(v),'Semak email anda. Contoh: siti@gmail.com'],
 ['wa','Nombor WhatsApp','Contoh: 012 345 6789','tel','tel',20,v=>!!nomborWA(v),'Semak nombor WhatsApp anda. Contoh: 012 345 6789'],
 ['lokasi','Lokasi bertugas','Contoh: Hospital Kuala Lumpur','text','off',120,v=>v.length>2,'Tulis lokasi anda bertugas.']];
function nomborWA(v){const n=String(v).replace(/[^\d+]/g,'').replace(/(?!^)\+/g,'');if(/^\+(?!60)[1-9]\d{7,14}$/.test(n))return n.slice(1);
 const d=n.replace(/^\+/,'').replace(/^0(?=1)/,'60').replace(/^600/,'60');return /^601\d{8,9}$/.test(d)?d:'';}
let D={};try{const x=JSON.parse(localStorage.getItem(DKEY)||'null');if(x&&typeof x==='object')D=x}catch(e){}
const simpanD=()=>{try{localStorage.setItem(DKEY,JSON.stringify(D))}catch(e){}};
const berdaftar=()=>!!D.id&&(!DAFTAR_URL||!D.cuba);
let hantarD=null;
/* Pulangkan true hanya jika Google Sheet mengesahkan data sudah disimpan */
function kirim(){if(!DAFTAR_URL||!D.id||D.cuba||D.sent)return Promise.resolve(!!D.sent);if(hantarD)return hantarD;
 const id=D.id,a=new AbortController(),t=setTimeout(()=>a.abort(),12000);
 return hantarD=fetch(DAFTAR_URL,{method:'POST',body:JSON.stringify({id,nama:D.nama,email:D.email,wa:D.wa,lokasi:D.lokasi}),signal:a.signal}).then(r=>r.json()).then(r=>{if(r.ok!==true)return false;if(D.id===id){D.sent=1;simpanD()}return true}).catch(()=>false).finally(()=>{clearTimeout(t);hantarD=null});}
addEventListener('online',kirim);setInterval(()=>{if(!document.hidden)kirim()},45000);
const borang=()=>`<div class="wrap"><form class="sec daftar" id="daftar" novalidate><h2 tabindex="-1">Daftar dahulu, kemudian terus mula</h2><p class="lead">Isi sekali sahaja di telefon ini.</p>
 ${DAFTAR_URL?'':'<p class="note"><b>Mod cuba.</b> Maklumat yang diisi belum dihantar ke mana-mana.</p>'}
 ${MEDAN.map(([k,l,ph,ty,ac,n])=>`<div><label for="d-${k}">${l}</label><input id="d-${k}" name="${k}" type="${ty}" autocomplete="${ac}" placeholder="${ph}" maxlength="${n}" aria-describedby="e-${k}"${ty==='email'?' autocapitalize="off" spellcheck="false"':''}><p class="salah" id="e-${k}"></p></div>`).join('')}
 <button class="btn" type="button" data-daftar>Daftar dan masuk</button><p class="hint">Maklumat ini dihantar kepada AMPAC Human Development Sdn Bhd untuk urusan program ini.</p></form></div>`;
const semakMedan=i=>{const m=MEDAN.find(x=>x[0]===i.name),ok=m[6](i.value.trim());i.setAttribute('aria-invalid',!ok);$('#e-'+i.name).textContent=ok?'':m[7];return ok};
document.addEventListener('focusout',e=>{if(e.target.closest?.('#daftar')&&e.target.name&&e.target.value.trim())semakMedan(e.target)});
/* Guna klik dan Enter, bukan submit: ada paparan tertutup yang menyekat submit */
document.addEventListener('submit',e=>{if(e.target.id==='daftar')e.preventDefault()});
document.addEventListener('click',e=>{if(e.target.closest?.('[data-daftar]'))daftar()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches?.('#daftar input')){e.preventDefault();daftar()}});
async function daftar(){const f=$('#daftar'),b=f.querySelector('.btn');if(b.disabled)return;
 const x=[...f.querySelectorAll('input')],bad=x.filter(i=>!semakMedan(i));if(bad.length)return bad[0].focus();
 b.disabled=true;b.textContent='Mendaftar...';const v=k=>f.elements[k].value.trim().replace(/\s+/g,' ');
 D={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),nama:v('nama'),email:v('email').toLowerCase(),wa:nomborWA(v('wa')),lokasi:v('lokasi'),...(DAFTAR_URL?{}:{cuba:1})};simpanD();
 const ok=await kirim();go({tab:'bina',step:1});toast(!DAFTAR_URL||ok?'Pendaftaran berjaya. Selamat datang!':'Internet perlahan. Anda boleh mula, pendaftaran akan dihantar semula.')}
