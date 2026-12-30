/* ===== ANTARA MUKA ===== */
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fresh=()=>({tab:'bina',step:1,cat:'salah',topic:'',own:'',out:'',aud:AUD[0],tone:TONE[0],lang:LANG[0],cta:CTA[0],dur:'30',name:'',place:'',story:'',comment:'',script:'',check:'',kind:'threads',checked:false,q:'',start:'',per:5,plan:[]});
let S=fresh(),canSave=true;try{const x=JSON.parse(localStorage.getItem(CONFIG.key)||'null');if(x&&typeof x==='object')S={...S,...x,checked:false};if(S.topic&&S.topic!=='own'&&!TOPICS.some(t=>t.id===S.topic))S.topic='';if(S.out&&!OUTS[S.out])S.out='';if(!Array.isArray(S.plan))S.plan=[];S.plan=S.plan.filter(p=>TOPICS.some(t=>t.id===p.t)&&OUTS[p.o]);}catch(e){canSave=false}
const save=()=>{try{localStorage.setItem(CONFIG.key,JSON.stringify(S))}catch(e){canSave=false}};
let tt;const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2400)};
async function copy(text,msg){let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch(e){const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();a.setSelectionRange(0,text.length);try{ok=document.execCommand('copy')}catch(_){}a.remove()}toast(ok?msg||'Prompt disalin. Tampal di Claude.':'Tidak dapat salin. Tekan lama pada teks untuk salin.');}
const okTopic=()=>S.topic&&(S.topic!=='own'||S.own.trim().length>5);
const sel=(k,l,o)=>`<div><label for="${k}">${l}</label><select id="${k}" data-k="${k}">${o.map(x=>`<option ${S[k]===x?'selected':''}>${esc(x)}</option>`).join('')}</select></div>`;
const inp=(k,l,ph,h)=>`<div><label for="${k}">${l}</label><input id="${k}" data-k="${k}" value="${esc(S[k])}" placeholder="${esc(ph)}" maxlength="80" autocomplete="off">${h?`<p class="hint">${h}</p>`:''}</div>`;
const area=(k,l,ph,h)=>`<div><label for="${k}">${l}</label><textarea id="${k}" data-k="${k}" placeholder="${esc(ph)}" maxlength="6000">${esc(S[k])}</textarea>${h?`<p class="hint">${h}</p>`:''}</div>`;
const link=k=>`<a href="${src(k)}" target="_blank" rel="noopener noreferrer">Lihat sumber rasmi ↗</a>`;
const rail=()=>`<ol class="thread">${['Soalan','Hasil','Gaya','Prompt'].map((n,i)=>{const k=i+1,can=k===1||(k===2&&okTopic())||(k>2&&okTopic()&&S.out);return `<li class="${S.step===k?'on':k<S.step?'done':''}"><button data-step="${k}" ${can?'':'disabled'} aria-label="Langkah ${k}: ${n}" ${S.step===k?'aria-current="step"':''}>${k}</button>${n}</li>`}).join('')}</ol>`;
const pick=(a,v,on,ic,b,sm)=>`<button class="pick" data-${a}="${v}" aria-pressed="${on}">${ic?`<span class="ic" aria-hidden="true">${ic}</span>`:''}<span><b>${esc(b)}</b>${sm?`<small>${esc(sm)}</small>`:''}</span></button>`;
const foot=()=>`<footer class="foot"><p>Fakta disemak pada ${CONFIG.checked} di ${CONFIG.site}. ${CONFIG.yearNote}</p><p>BENANG ialah alat latihan oleh AMPAC, bukan laman rasmi mySalam. Semua content perlu disemak oleh manusia sebelum disiarkan.</p><p>Apa yang anda taip kekal dalam telefon ini sehingga anda tampal sendiri ke aplikasi lain.</p></footer>`;

function vBina(){
 let h=S.step===1?`<section class="hero"><div><h1>Rakyat tanya.<br><em>Kita jawab.</em></h1><p>Pilih satu soalan dari booth. BENANG tukar jadi arahan AI yang dikunci dengan fakta rasmi.</p></div><img src="${CHIBI}" alt="Ilustrasi Abg Badr" width="170" height="170"></section>`:'';
 h+=rail();
 if(S.step===1){h+=`<section class="sec"><h2>Soalan apa anda nak jawab?</h2><div class="chips" role="group" aria-label="Kategori">${[...CATS,['own','Soalan sendiri']].map(([k,n])=>`<button class="chip" data-cat="${k}" aria-pressed="${S.cat===k}">${n}</button>`).join('')}</div>`;
  h+=S.cat==='own'?area('own','Tulis soalan yang anda dengar di booth','Contoh: Mak saya baru keluar wad semalam, macam mana nak claim?','Jangan tulis nama, nombor kad pengenalan atau butiran pesakit.')+`<button class="btn" data-act="own" ${S.own.trim().length>5?'':'disabled'}>Guna soalan ini</button>`:`<div class="list">${TOPICS.filter(t=>t.c===S.cat).map(t=>pick('topic',t.id,S.topic===t.id,'',t.q,t.p)).join('')}</div>`;
  h+='</section>';}
 if(S.step===2)h+=`<section class="sec"><h2>Nak jadikan apa?</h2><p class="lead">${esc(topicOf(S).q)}</p><div class="list">${Object.entries(OUTS).map(([k,o])=>pick('out',k,S.out===k,o.i,o.n,o.d)).join('')}</div></section>`;
 if(S.step===3){const t=topicOf(S),vid=['talking','motion'].includes(S.out);h+=`<section class="sec"><h2>Bagi bunyi macam anda</h2><p class="lead">Boleh terus ke prompt, atau ubah dahulu.</p>
  ${S.out==='balas'?area('comment','Komen yang nak dibalas','Tampal komen di sini','Buang nama dan maklumat peribadi orang itu dahulu.'):''}
  ${S.out==='pek'?area('script','Skrip atau isi video anda','Tampal skrip video yang dah siap','Pilihan. Jika kosong, AI guna soalan yang dipilih.'):''}
  ${vid?`<div><span class="lb">Panjang video (saat)</span><div class="chips" role="group" aria-label="Panjang video">${['20','30','45','60'].map(d=>`<button class="chip" data-dur="${d}" aria-pressed="${S.dur===d}">${d}</button>`).join('')}</div></div>`:''}
  <div class="two">${sel('aud','Bercakap dengan siapa?',AUD)}${sel('tone','Nada',TONE)}${sel('cta','Penutup',CTA)}${sel('lang','Bahasa',LANG)}</div>
  <details ${t.real||S.story?'open':''}><summary>Tambah diri anda (pilihan)</summary><div class="two">${inp('name','Nama panggilan','Contoh: Kak Ina')}${inp('place','Lokasi booth','Contoh: Kuantan')}</div><div>${area('story','Pengalaman sebenar anda','Contoh: Semalam ada anak yang tak tahu ibunya layak claim','Cerita yang benar sahaja. Tanpa nama, umur, penyakit atau nombor wad.')}</div></details>
  <button class="btn" data-step="4">Jana prompt</button></section>`;}
 if(S.step===4){const t=topicOf(S),p=buildPrompt(S);h+=`<section class="sec"><h2>Prompt anda dah siap</h2><p class="lead">${esc(OUTS[S.out].n)}: ${esc(t.q)}</p>
  <div class="row"><button class="btn" data-act="copy">Salin prompt</button><a class="btn navy" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">Buka Claude</a></div>
  <div class="lock"><h3>🔒 ${t.f.length} fakta dikunci dalam prompt ini</h3><ol>${t.f.map(k=>`<li>${esc(FACTS[k].t)}</li>`).join('')}</ol></div>
  <div class="note"><b>Lepas ini</b><ol class="steps"><li>Salin prompt dan tampal di Claude.</li>${S.out==='motion'?'<li>Semak teks dalam storyboard. Jika betul, jawab "OK bina".</li>':''}<li>Salin hasilnya dan bawa balik ke sini.</li><li>Tekan butang di bawah sebelum pos.</li></ol></div>
  <button class="btn alt" data-act="tosemak">Semak hasil AI</button>
  <details><summary>Lihat prompt penuh</summary><div><pre id="prompt" tabindex="0">${esc(p)}</pre></div></details>
  <button class="btn alt" data-act="new">Buat content baharu</button></section>`;}
 return h+foot();}

function vSemak(){let h=`<section class="sec"><h2>Semak sebelum pos</h2><p class="lead">Tampal hasil AI. BENANG cari angka salah, janji melampau, pautan palsu dan data peribadi.</p>
 <div class="chips" role="group" aria-label="Jenis teks">${[['threads','Threads'],['lain','Skrip atau kapsyen']].map(([k,n])=>`<button class="chip" data-kind="${k}" aria-pressed="${S.kind===k}">${n}</button>`).join('')}</div>
 ${area('check','Teks untuk disemak','Tampal posting, skrip atau teks storyboard di sini')}
 <button class="btn" data-act="check" ${S.check.trim()?'':'disabled'}>Semak sekarang</button></section>`;
 if(S.checked){const F=checkText(S.check,S.kind),m=F.filter(x=>x.lv==='m').length,k=F.length-m;
  const v=m?['m',`Jangan pos lagi. ${m} perkara perlu dibetulkan.`,'Betulkan semua yang merah, kemudian semak semula.']:k?['k',`${k} perkara perlu dilihat semula.`,'Baca satu persatu. Betulkan jika perlu.']:['h','Tiada isu dikesan.','Semakan automatik tidak menangkap semua perkara. Minta Fact Checker baca sebelum pos.'];
  h+=`<section class="sec" id="hasil" tabindex="-1"><div class="verdict ${v[0]}"><h3>${v[1]}</h3><p>${v[2]}</p></div>${F.map(x=>`<div class="find ${x.lv}"><span class="tag">${x.lv==='m'?'Betulkan':'Semak'}</span><q>${esc(x.m)}</q><p>${esc(x.why)}</p>${x.f?link(x.f):''}</div>`).join('')}
  ${F.length?'<button class="btn navy" data-act="fix">Salin prompt pembetulan</button>':''}</section>`;}
 return h+foot();}

function vFakta(){const g=[...new Set(Object.values(FACTS).map(f=>f.g))],q=S.q.trim().toLowerCase();let n=0;
 const body=g.map(x=>{const r=Object.entries(FACTS).filter(([,f])=>f.g===x&&(!q||(f.t+' '+f.g).toLowerCase().includes(q)));n+=r.length;return r.length?`<h3 class="grp">${x}</h3>${r.map(([k,f])=>`<div class="fact">${f.y?`<span class="yr">Khusus tahun kelayakan ${CONFIG.year}</span>`:''}<p>${esc(f.t)}</p>${link(k)}</div>`).join('')}`:''}).join('');
 return `<section class="sec"><h2>Bank Fakta</h2><p class="lead">Ini sahaja fakta yang AI dibenarkan guna.</p><div class="note y"><b>Belum disahkan untuk 2027</b>${CONFIG.yearNote}</div>
 <div><label for="q">Cari fakta</label><input id="q" data-k="q" type="search" value="${esc(S.q)}" placeholder="Contoh: discaj, akaun, kanser"></div><div class="list" id="facts">${body||'<p class="note">Tiada fakta dijumpai. Jangan teka. Tanya talian '+CONFIG.hotline+'.</p>'}</div></section>${foot()}`;}

const fmt=d=>{const [y,m,a]=d.split('-').map(Number),x=new Date(y,m-1,a);return ['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'][x.getDay()]+', '+a+' '+['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'][m-1]};
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
function vPelan(){const done=S.plan.filter(p=>p.x).length;let h=`<section class="sec"><h2>Pelan 30 hari</h2><p class="lead">Supaya semangat hari ini tak habis di Genting.</p>
 <div class="two"><div><label for="start">Mula pada</label><input type="date" id="start" data-k="start" value="${esc(S.start||today())}"></div><div><span class="lb">Berapa kali seminggu?</span><div class="chips" role="group" aria-label="Kekerapan">${[3,5,7].map(n=>`<button class="chip" data-per="${n}" aria-pressed="${S.per===n}">${n} kali</button>`).join('')}</div></div></div>
 <button class="btn ${S.plan.length?'alt':''}" data-act="plan">${S.plan.length?'Bina semula pelan':'Bina pelan saya'}</button></section>`;
 if(S.plan.length)h+=`<section class="sec"><h3>${done} daripada ${S.plan.length} siap</h3><div class="bar" role="progressbar" aria-label="Kemajuan pelan" aria-valuemin="0" aria-valuemax="${S.plan.length}" aria-valuenow="${done}"><i style="width:${done/S.plan.length*100}%"></i></div>
 <div class="list">${S.plan.map((p,i)=>{const t=TOPICS.find(x=>x.id===p.t);return `<div class="day ${p.x?'x':''}"><label><input type="checkbox" data-done="${i}" ${p.x?'checked':''} aria-label="Tanda siap: ${esc(t.q)}"></label><button data-go="${i}"><small>${fmt(p.d)} · ${esc(OUTS[p.o].n)}</small><b>${esc(t.q)}</b></button></div>`}).join('')}</div>
 <button class="btn navy" data-act="cplan">Salin pelan</button></section>`;
 return h+`<section class="sec"><button class="btn alt" data-act="reset">Padam semua data saya</button></section>`+foot();}

function render(top){$('#main').innerHTML={bina:vBina,semak:vSemak,fakta:vFakta,pelan:vPelan}[S.tab]();document.querySelectorAll('.tabs button').forEach(b=>b.dataset.tab===S.tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));save();if(top)scrollTo(0,0);}
let sure=0;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.tab){S.tab=d.tab;return render(1)}
 if(d.step){S.step=+d.step;return render(1)}
 if(d.cat){S.cat=d.cat;return render()}
 if(d.topic){S.topic=d.topic;S.step=2;return render(1)}
 if(d.out){S.out=d.out;S.step=3;return render(1)}
 if(d.dur){S.dur=d.dur;return render()}
 if(d.kind){S.kind=d.kind;return render()}
 if(d.per){S.per=+d.per;return render()}
 if(d.go){const p=S.plan[+d.go];Object.assign(S,{tab:'bina',topic:p.t,cat:TOPICS.find(t=>t.id===p.t).c,out:p.o,step:3});return render(1)}
 switch(d.act){
  case'own':S.topic='own';S.step=2;return render(1);
  case'copy':return copy(buildPrompt(S));
  case'tosemak':S.tab='semak';S.check='';S.checked=false;S.kind=['threads','bersiri','balas'].includes(S.out)?'threads':'lain';return render(1);
  case'new':Object.assign(S,{step:1,topic:'',own:'',out:'',comment:'',script:'',story:''});return render(1);
  case'check':S.checked=true;render();$('#hasil').scrollIntoView();$('#hasil').focus({preventScroll:true});return;
  case'fix':return copy(fixPrompt(S.check,checkText(S.check,S.kind)),'Prompt pembetulan disalin.');
  case'plan':if(S.plan.some(p=>p.x)&&sure!=='plan'){sure='plan';b.textContent='Kemajuan akan hilang. Tekan sekali lagi.';return}sure=0;S.start=S.start||today();S.plan=makePlan(S.start,S.per);return render();
  case'cplan':return copy('PELAN CONTENT 30 HARI\n'+S.plan.map(p=>`${fmt(p.d)}: ${TOPICS.find(t=>t.id===p.t).q} (${OUTS[p.o].n})`).join('\n'),'Pelan disalin.');
  case'reset':if(sure!=='reset'){sure='reset';b.textContent='Pasti? Tekan sekali lagi untuk padam.';return}sure=0;try{localStorage.removeItem(CONFIG.key)}catch(_){}S=fresh();render(1);toast('Semua data dipadam.');
 }});
document.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;S[k]=e.target.value;save();
 if(k==='own')$('[data-act=own]').disabled=S.own.trim().length<=5;
 if(k==='check'){$('[data-act=check]').disabled=!S.check.trim();S.checked=false;$('#hasil')?.remove()}
 if(k==='q'){const t=document.createElement('div');t.innerHTML=vFakta();$('#facts').innerHTML=t.querySelector('#facts').innerHTML}});
document.addEventListener('change',e=>{const i=e.target.dataset.done;if(i===undefined)return;S.plan[+i].x=e.target.checked;const y=scrollY;render();scrollTo(0,y);document.querySelector(`[data-done="${i}"]`)?.focus({preventScroll:true})});
render();
