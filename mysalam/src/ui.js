/* ===== ANTARA MUKA ===== */
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const fresh=()=>({tab:'bina',step:1,seg:'',cat:'salah',topic:'',ownMy:'',ownFl:'',out:'',part:'skrip',muzik:'tiada',foto:'ya',muka:'tidak',logo:'tidak',slides:'5',ai:'gpt',style:'real',gaya:'korporat',isi:'ringkas',first:'ya',aud:AUD[5],tone:TONE[0],lang:LANG[0],cta:'',dur:'30',name:'',place:'',role:'',spell:'jika dengar "my salam", tulis "mySalam"',story:'',post:'',plat:PLAT[0],link:'auto',comment:'',script:'',check:'',kind:'threads'});
let S=fresh(),checked=false;
try{const x=JSON.parse(localStorage.getItem(CONFIG.key)||'null');if(x&&typeof x==='object')for(const k in S)if(typeof x[k]==='string'||k==='step'&&x[k]>=1&&x[k]<=4)S[k]=x[k]}catch(e){}
const own=()=>S.seg==='fl'?'ownFl':'ownMy';
const okTopic=()=>S.seg==='join'||!!CTA[S.seg]&&(S.topic==='own'?S[own()].trim().length>5:!!topicOf(S));
if(S.seg==='join')S.out='join';else if(S.out==='join')S.out='';
if(!okTopic()){S.step=1;S.topic=''}if(!OUTS[S.out]){S.out='';S.step=Math.min(S.step,2)}if(!['bina','semak'].includes(S.tab))S.tab='bina';
if(!['bina','semak'].includes(S.tab))S.tab='bina';
const save=()=>{try{localStorage.setItem(CONFIG.key,JSON.stringify(S))}catch(e){}};
let tt;const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2400)};
async function copy(text,msg){let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch(e){const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();a.setSelectionRange(0,text.length);try{ok=document.execCommand('copy')}catch(_){}a.remove()}toast(ok?msg||'Prompt disalin. Tampal di Claude.':'Tidak dapat salin. Tekan lama pada teks untuk salin.');}

const sel=(k,l,o,v)=>`<div><label for="${k}">${l}</label><select id="${k}" data-k="${k}">${o.map(x=>`<option ${(v||S[k])===x?'selected':''}>${esc(x)}</option>`).join('')}</select></div>`;
const inp=(k,l,ph,n=60)=>`<div><label for="${k}">${l}</label><input id="${k}" data-k="${k}" value="${esc(S[k])}" placeholder="${esc(ph)}" maxlength="${n}" autocomplete="off"></div>`;
const area=(k,l,ph,h)=>`<div><label for="${k}">${l}</label><textarea id="${k}" data-k="${k}" placeholder="${esc(ph)}" maxlength="6000">${esc(S[k])}</textarea>${h?`<p class="hint">${h}</p>`:''}</div>`;
const chips=(a,l,o,v)=>`<div class="chips" role="group" aria-label="${l}">${o.map(([k,n])=>`<button class="chip" data-${a}="${k}" aria-pressed="${v===k}">${n}</button>`).join('')}</div>`;
const pick=(t,i)=>`<button class="pick" style="--i:${i}" data-topic="${t.id}" aria-pressed="${S.topic===t.id}"><b>${esc(t.q)}</b><small>${esc(t.p)}</small></button>`;

/* Logo sebenar didedahkan oleh satu garisan, seperti ditulis dengan pen */
const LINE='M430 335C468 292 474 246 474 216C474 90 380 21 247 21C110 21 21 110 21 216C21 290 60 346 134 346C180 346 215 322 240 308L340 248C358 238 358 214 340 203L212 130C190 118 162 126 162 156L162 300C162 370 195 418 250 418C290 418 315 405 335 407C360 412 395 445 420 444C430 440 425 425 408 388';
const mark=(id,full)=>`<svg ${full?'class="hlogo" viewBox="0 0 1000 384" role="img" aria-label="mySalam Creator Hub"':'viewBox="0 0 411 384" aria-hidden="true"'}><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="440" height="420"><g transform="scale(.8278)"><circle class="dt" cx="430" cy="335" r="36" fill="#fff"/><path class="dl" pathLength="1" d="${LINE}"/><rect class="pl" x="184" y="152" width="134" height="148" fill="#fff"/></g></mask>${full?`<clipPath id="c1"><rect x="455" y="-5" width="550" height="116"/></clipPath><clipPath id="c2"><rect x="455" y="111" width="550" height="140"/></clipPath><clipPath id="c3"><rect x="455" y="251" width="550" height="140"/></clipPath>`:''}<clipPath id="${id}c"><rect width="411" height="384"/></clipPath></defs><g mask="url(#${id})"><image href="${LOGO}" width="1000" height="384" clip-path="url(#${id}c)"/></g>${full?[1,2,3].map(i=>`<g class="w w${i}"><image href="${LOGO}" width="1000" height="384" clip-path="url(#c${i})"/></g>`).join(''):''}</svg>`;
const ECG='M0 23H92L104 12L116 36L130 4L144 42L154 23H';

/* ===== LAGU ===== */
const WAVE=[65,80,85,78,77,77,75,71,91,91,90,81,97,85,85,73,80,82,88,88,87,93,69,80,88,90,83,81,89,97,91,90,91,96,92,90,73,86,86,97,85,97,89,81,85,93,90,97,92,98,100,96,93,62,28,15];
const LEN=111,song=new Audio();song.preload='auto';let started=false;
const mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
/* Lagu dibenam di hujung fail. want = pengguna mahu lagu dimainkan, tries = cubaan pulih */
let b64='',want=false,tries=0,lastT=0,stuck=0;
function loadSong(){if(b64)return true;const e=document.getElementById('lagu');if(!e){toast('Lagu masih dimuatkan. Cuba sekejap lagi.');return false}
 const x=e.textContent.trim();if(x.length!==SONGLEN){toast(document.readyState==='complete'?'Fail app di server tidak lengkap. Muat naik semula index.html.':'Lagu masih dimuatkan. Cuba sekejap lagi.');return false}
 b64=x;e.remove();setSrc(0);return true;}
/* Selang-seli dua cara muat kerana ada telefon yang tersekat pada salah satu */
function setSrc(n){const old=song.src;if(n%2)song.src='data:audio/mpeg;base64,'+b64;else{const b=atob(b64),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);song.src=URL.createObjectURL(new Blob([a],{type:'audio/mpeg'}))}if(old.startsWith('blob:'))URL.revokeObjectURL(old);}
function recover(){if(!want)return;if(++tries>4){want=false;song.pause();return toast('Lagu terhenti. Tekan main sekali lagi.')}
 const t=lastT;stuck=0;setSrc(tries);song.addEventListener('loadedmetadata',()=>{song.currentTime=t},{once:true});song.play().catch(()=>{});}
setInterval(()=>{if(!want||song.paused||song.seeking&&stuck<1){stuck=0;return}const t=song.currentTime;if(Math.abs(t-lastT)>.05){lastT=t;stuck=0}else if(++stuck>=3)recover()},1000);
song.addEventListener('error',()=>{if(b64&&want)recover()});
/* Telefon menjeda lagu bila tukar app atau skrin terkunci; sambung bila kembali */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&want&&song.paused)song.play().catch(()=>{want=false;paintSong()})});
async function toggleSong(){if(!song.paused){want=false;return song.pause()}if(!loadSong())return;want=true;tries=0;stuck=0;try{await song.play();started=true;if('mediaSession'in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:'Lagu mySalam',artist:CONFIG.name})}catch(e){if(e.name!=='AbortError'){want=false;toast('Lagu tidak dapat dimainkan. Tekan sekali lagi.')}}paintSong();}
const ICO={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.6"/><rect x="14" y="4" width="5" height="16" rx="1.6"/></svg>'};
/* Warna gelombang mengikut gradient logo: biru, merah, jingga, kuning */
const HUE=[[0,45,54,143],[.5,203,33,40],[.78,245,138,31],[1,255,203,5]],hue=t=>{const i=Math.max(1,HUE.findIndex(x=>x[0]>=t)),a=HUE[i-1],b=HUE[i],k=(t-a[0])/(b[0]-a[0]);return `rgb(${[1,2,3].map(j=>Math.round(a[j]+(b[j]-a[j])*k)).join(',')})`};
const player=()=>`<div class="player" role="group" aria-label="Pemain lagu mySalam"><button class="pp" data-act="song"></button><div class="pbody"><div class="ptop"><b>Lagu mySalam</b><span class="ptime"></span></div><div class="wave2"><div class="bars" aria-hidden="true">${WAVE.map((h,i)=>`<i style="--h:${h/100};--i:${i%7};--c:${hue(i/55)}"></i>`).join('')}</div><input type="range" id="seek" min="0" max="${LEN}" step="1" aria-label="Kedudukan lagu"></div></div></div>`;
function paintSong(){const on=!song.paused,t=song.currentTime||0,d=isFinite(song.duration)?song.duration:LEN;
 for(const b of document.querySelectorAll('[data-act=song]')){if(b.dataset.on!==String(on)){b.dataset.on=on;b.innerHTML=on?ICO.pause:ICO.play;b.setAttribute('aria-label',on?'Jeda lagu':'Mainkan lagu mySalam')}}
 $('.mini').hidden=!started||document.body.classList.contains('home');
 const p=$('.player');if(!p)return;p.classList.toggle('on',on);p.querySelector('.ptime').textContent=mmss(t)+' / '+mmss(d);const s=$('#seek');s.value=t;s.setAttribute('aria-valuetext',mmss(t)+' daripada '+mmss(d));
 const n=t/d*WAVE.length;p.querySelectorAll('.bars i').forEach((x,i)=>x.classList.toggle('p',i<n));}
['play','pause','timeupdate','loadedmetadata'].forEach(e=>song.addEventListener(e,paintSong));song.addEventListener('ended',()=>{want=false;lastT=0;song.currentTime=0;paintSong()});
const hero=()=>`<section class="hero"><svg class="river" viewBox="0 0 400 520" preserveAspectRatio="none" aria-hidden="true">${['M-20 330C90 250 150 420 250 330S360 180 430 250','M-20 120C80 190 180 40 280 130S380 260 430 190'].map((d,i)=>`<path d="${d}"/><path class="run ${i?'b':''}" pathLength="1200" d="${d}"/>`).join('')}</svg><div class="wrap">${mark('mh',1)}<h1>Pilih topik.<span>Terus jadi content.</span></h1><p>Bantu rakyat faham mySalam dan lebih bijak urus duit.</p>${player()}</div></section>`;
const rail=()=>`<ol class="rail">${['Topik','Hasil','Gaya','Prompt'].map((n,i)=>{const k=i+1,can=k===1||k===2&&okTopic()&&S.seg!=='join'||k>2&&okTopic()&&S.out;return `<li class="${S.step===k?'on':k<S.step?'done':''}"><button data-step="${k}" ${can?'':'disabled'} aria-label="Langkah ${k}: ${n}" ${S.step===k?'aria-current="step"':''}>${k}</button>${n}</li>`}).join('')}</ol>`;
const H=t=>`<h2 tabindex="-1">${t}</h2>`;

function step1(){
 const seg=(k,n,d,ic)=>`<button class="seg" data-seg="${k}" aria-pressed="${S.seg===k}"><span class="jb ${k}" aria-hidden="true">${ic}</span><b>${n}</b><small>${d}</small></button>`;
 let h=`<section class="sec">${H('Nak buat content tentang apa?')}<div class="segs">${seg('my','mySalam','Manfaat, tuntutan, salah faham dan kisah krew','<svg viewBox="0 0 48 44"><path class="ht" d="M24 39C7 28 4 19 6 12C9 4 20 4 24 12C28 4 39 4 42 12C44 19 41 28 24 39Z"/><path class="ec" pathLength="1" d="M9 22H18L21 15L26 29L29 22H39"/></svg>')}${seg('fl','Financial Literacy','Bajet, hutang, scam dan dana kecemasan','<i></i><i></i><i></i><u></u>')}</div><button class="join" data-act="join"><span class="jb" aria-hidden="true"><i></i><i></i><i></i></span><span><b>Join Conversation</b><small>Komen pada post orang lain dengan cara yang real</small></span></button></section>`;
 if(!CTA[S.seg])return h;
 const o=own(),form=`${area(o,S.seg==='fl'?'Tulis topik financial literacy anda':'Tulis soalan yang anda dengar di booth',S.seg==='fl'?'Contoh: Macam mana nak berhenti beli barang masa stress?':'Contoh: Mak saya baru keluar wad semalam, macam mana nak claim?','Jangan tulis nama, nombor kad pengenalan atau butiran peribadi sesiapa.')}<button class="btn" data-act="own" ${S[o].trim().length>5?'':'disabled'}>Guna topik ini</button>`;
 h+=`<section class="sec" id="topik">`;
 if(S.seg==='my')h+=`<h3>Pilih topik mySalam</h3>${chips('cat','Kategori mySalam',CATS,S.cat)}${S.cat==='own'?form:`<div class="list">${TOPICS.filter(t=>t.c===S.cat).map(pick).join('')}</div>`}`;
 else h+=`<h3>Pilih topik financial literacy</h3>${chips('flown','Cara pilih topik',[['','10 cadangan'],['own','Tulis sendiri']],S.cat==='own'?'own':'')}${S.cat==='own'?form:`<div class="list">${FL.map(pick).join('')}</div>`}`;
 return h+'</section>';}

const PV={
 threads:'<i class="ln" style="left:22%;top:34px;width:56%"></i><i class="ln" style="left:22%;top:52px;width:46%;animation-delay:.25s"></i><i class="ln" style="left:22%;top:70px;width:30%;animation-delay:.5s"></i>',
 bersiri:'<i class="vl" style="left:26%;top:26px;height:62px"></i>'+[20,48,76].map((y,i)=>`<i class="nod" style="left:calc(26% - 6px);top:${y}px"></i><i class="ln" style="left:40%;top:${y+4}px;width:${[42,32,38][i]}%;animation-delay:${i*.35}s"></i>`).join(''),
 balas:'<i class="bb" style="left:16%;top:22px;width:46%;height:26px;border-bottom-left-radius:3px"></i><i class="bb" style="right:16%;top:60px;width:52%;height:30px;border-bottom-right-radius:3px;background:linear-gradient(135deg,#eb2127,#a81a20);animation-delay:.6s"></i>',
 talking:'<span class="ph"><i style="width:24px;height:24px;border-radius:50%;left:17px;top:18px"></i><i style="width:46px;height:46px;border-radius:50%;left:6px;top:46px"></i><i class="cap" style="left:7px;width:13px;bottom:14px;box-shadow:0 0 0 2px #1b1b52"></i><i class="cap" style="left:23px;width:13px;bottom:14px;animation-delay:-1s;box-shadow:0 0 0 2px #1b1b52"></i><i class="cap" style="left:39px;width:13px;bottom:14px;animation-delay:-.5s;box-shadow:0 0 0 2px #1b1b52"></i></span>',
 motion:'<span class="ph"><i class="ln" style="left:9px;top:14px;width:38px;animation-duration:2.8s"></i><i class="ln" style="left:9px;top:26px;width:25px;background:var(--gold);animation-duration:2.8s"></i><i class="bar" style="left:10px;height:20px;background:#6f7be6"></i><i class="bar" style="left:24px;height:32px;background:#eb2127;animation-delay:.15s"></i><i class="bar" style="left:38px;height:46px;background:var(--gold);animation-delay:.3s"></i></span>',
 carousel:'<span class="deck">'+['var(--gr)','var(--gk)','var(--gg)'].map((c,i)=>`<span class="cs c${i}" style="--c:${c};--i:${i}"><i></i><i></i></span>`).join('')+'</span>'};
const step2=()=>`<section class="sec">${H('Nak jadikan apa?')}<p class="lead">${esc(topicOf(S).q)}</p>${['Threads','Video','Carousel'].map(g=>`<h3>${{Threads:'Threads',Video:'Video AI',Carousel:'Carousel'}[g]}</h3><div class="outs ${g==='Threads'?'t':''}">${Object.entries(OUTS).filter(([,o])=>o.g===g).map(([k,o])=>`<button class="out ${k==='carousel'?'wide':''}" data-out="${k}" aria-pressed="${S.out===k}"><span class="pv" aria-hidden="true">${PV[k]}</span><span><b>${o.n}</b><small>${o.d}</small></span></button>`).join('')}</div>`).join('')}</section>`;

const stage=()=>{const q=topicOf(S).q,w=q.split(/\s+/).slice(0,14),long=[...w].sort((a,b)=>b.length-a.length)[0],t=S.out==='talking';return `<div class="stage"><div class="scr" aria-hidden="true"><div class="kin ${t||q.length>42||long.length>10?'s':''}">${w.map((x,i)=>`<span class="${x===long?'hi':''}" style="--i:${i}">${esc(x)}</span>`).join(' ')}</div>${t?'<svg class="man" viewBox="0 0 150 130"><circle cx="75" cy="38" r="27"/><path d="M18 130C18 92 42 76 75 76S132 92 132 130Z"/></svg><span class="wave">'+'<i></i>'.repeat(9)+'</span>':'<svg viewBox="0 0 150 84"><path pathLength="1" d="M0 60C30 60 34 20 60 34S90 78 112 40S140 10 150 14"/></svg>'}<i class="tl"></i></div><div><b>Bayangkan babak pertama</b><p class="hint">Contoh rasa sahaja. Video sebenar dibina oleh Claude.</p><button class="chip" data-act="replay" style="margin-top:12px">Main semula</button></div></div>`};
const swipe=()=>{const q=topicOf(S).q,n=+S.slides||5;return `<div class="stage"><div class="car" aria-hidden="true"><div class="trk">${Array.from({length:3},(_,i)=>`<div class="sl s${i}">${i?'<i></i><i></i><i></i>':`<b class="${q.length>42?'s':''}">${esc(q)}</b>`}<em>${i<2?i+1:n}/${n}</em></div>`).join('')}</div><span class="dots">${'<i></i>'.repeat(n)}</span></div><div><b>Slide 4:5, ${n} keping</b><p class="hint">Contoh rasa sahaja. ${isGPT(S)?'Gambar sebenar dijana oleh ChatGPT.':'Slide sebenar dibina oleh Claude.'}</p></div></div>`};
const stepJoin=()=>`<section class="sec">${H('Join Conversation')}<p class="lead">Nampak post yang menarik? Tampal di sini dan dapatkan 4 komen yang bunyi macam anda.</p>
 ${area('post','Post orang lain','Tampal ayat daripada post itu di sini','Buang nama dan maklumat peribadi. Jika post itu gambar atau video, terangkan isinya dalam satu dua ayat.')}
 <div><span class="lb">Post ini di mana?</span>${chips('plat','Platform',PLAT.map(x=>[x,x]),S.plat)}</div>
 <div><span class="lb">Nak kaitkan dengan apa?</span>${chips('link','Kaitan',LINKS,S.link)}<p class="hint">${{auto:'AI kaitkan hanya jika sesuai. Jika tidak, ia beri komen biasa.',my:'Kaitan dibuat secara halus dan guna fakta rasmi sahaja.',fl:'Kaitan dibuat secara halus, tanpa mengajar.',none:'Tiada kaitan. Sekadar berbual dan bina hubungan.'}[S.link]||''}</p></div>
 <div class="two">${sel('tone','Nada',TONE)}${sel('lang','Bahasa',LANG)}</div>
 ${area('story','Pengalaman atau pendapat anda (pilihan)','Contoh: Saya pun pernah jaga mak di wad','Inilah yang buat komen paling real. Tulis yang benar sahaja.')}
 <button class="btn" data-act="forge" ${S.post.trim().length>9?'':'disabled'}>Jana prompt</button></section>`;
const step3=()=>{if(S.seg==='join')return stepJoin();const t=topicOf(S),vid=['talking','motion'].includes(S.out);return `<section class="sec">${H('Bagi bunyi macam anda')}<p class="lead">${esc(OUTS[S.out].n)}: ${esc(t.q)}</p>
 ${vid?stage():''}
 ${S.out==='balas'?area('comment','Komen yang nak dibalas','Tampal komen di sini','Buang nama dan maklumat peribadi orang itu dahulu.'):''}
 ${S.out==='carousel'?`${swipe()}<div><span class="lb">Nak guna AI mana?</span>${chips('ai','Pilihan AI',AI,S.ai)}<p class="hint">${isGPT(S)?'Untuk gambar yang lawa dan hidup. Akaun percuma ada had bilangan gambar.':'Untuk slide ilustrasi ringkas dan infografik. Ejaan serta angka lebih tepat.'}</p></div><div><span class="lb">Berapa slide?</span>${chips('slides','Bilangan slide',SLIDES.map(x=>[x,x+' slide']),S.slides)}</div><div><span class="lb">Gaya ${isGPT(S)?'gambar':'visual'}</span>${isGPT(S)?chips('style','Gaya gambar',STYLE,S.style):chips('gaya','Gaya visual',GAYA,S.gaya)}</div><div><span class="lb">Teks pada slide</span>${chips('isi','Jumlah teks',ISI,S.isi)}<p class="hint">${S.isi==='penuh'?'Tajuk dan beberapa ayat pendek setiap slide.':'Tajuk besar dan satu penerangan pendek setiap slide.'}</p></div><div><span class="lb">Guna muka anda sendiri?</span>${chips('muka','Muka sendiri',[['ya','Ya, muka saya'],['tidak','Tanpa muka saya']],S.muka)}${S.muka==='ya'?`<p class="hint">Muka anda muncul di cover dan slide akhir. Sediakan 1 hingga 3 gambar muka yang jelas, terang dan menghadap kamera. ${isGPT(S)?S.style==='real'?'ChatGPT guna gambar asal anda dan tukar latar sahaja.':'ChatGPT jadikan anda watak ikut gaya yang dipilih.':'Claude letak gambar asal anda dalam slide.'}</p><p class="hint"><b>Guna muka sendiri sahaja.</b> Jangan guna gambar pesakit atau orang lain.</p>`:''}</div>${logoPick()}${area('script','Bahan anda (pilihan)','Tampal posting atau skrip yang nak dijadikan carousel','Jika kosong, AI guna topik yang dipilih.')}`:''}
 ${vid?`<div><span class="lb">Panjang video</span>${chips('dur','Panjang video dalam saat',['20','30','45','60'].map(d=>[d,d+' saat']),S.dur)}</div>${S.out==='motion'?`<div><span class="lb">Guna gambar anda sendiri?</span>${chips('foto','Gambar sendiri',[['ya','Ya, gambar saya'],['tidak','Tanpa gambar']],S.foto)}<p class="hint">${S.foto==='tidak'?'Video guna ikon, tipografi dan animasi sahaja.':'Digalakkan. Pilih 5 hingga 10 gambar yang jelas, tak perlu susun. Claude akan padankan dengan mesej. Contoh: anda di booth, kios, pasukan dan suasana kerja.'}</p>${S.foto==='tidak'?'':'<p class="hint"><b>Jaga privasi.</b> Jangan guna gambar pesakit, kad pengenalan atau dokumen. Minta izin orang yang ada dalam gambar.</p>'}</div>${logoPick()}<div><span class="lb">Muzik latar</span>${chips('muzik','Muzik latar',MUZIK,S.muzik)}<p class="hint">${S.muzik==='sendiri'?'Lampirkan fail lagu dalam chat Claude. Guna lagu yang anda ada hak untuk gunakan.':S.muzik==='tiada'?'Video senyap. Sesuai jika anda nak guna audio trending di TikTok atau IG.':'Claude cipta muzik asli dan ringkas. Volum perlahan supaya suara anda jelas.'}</p></div>`:logoPick()}<div><span class="lb">Pertama kali guna Claude untuk buat video?</span>${chips('first','Pertama kali guna Claude',[['ya','Ya, pertama kali'],['tidak','Dah pernah']],S.first)}<p class="hint">${S.first==='ya'?'Prompt akan suruh Claude pasang HyperFrames'+(S.out==='motion'?' dan FFmpeg':', FFmpeg dan Whisper')+' dahulu.':S.out==='talking'?'Prompt terus kepada kerja edit, tanpa arahan pemasangan.':'Claude akan semak dan guna alat yang sudah dipasang.'}</p></div>`:''}
 <div class="two">${sel('aud','Bercakap dengan siapa?',AUD)}${sel('tone','Nada',TONE)}${sel('cta','Penutup',CTA[S.seg],ctaOf(S))}${sel('lang','Bahasa',LANG)}</div>
 <details ${t.real||S.story||S.name?'open':''}><summary>Tambah diri anda (pilihan)</summary><div class="two">${inp('name','Nama panggilan','Contoh: Kak Ina')}${inp('place','Lokasi','Contoh: Hospital Kuantan')}</div><div>${area('story','Pengalaman sebenar anda',S.seg==='fl'?'Contoh: Dulu gaji saya selalu habis hari ke-15':'Contoh: Ada anak yang tak tahu ibunya layak claim','Cerita yang benar sahaja. Tanpa nama atau butiran yang boleh mengenal pasti orang.')}</div></details>
 <button class="btn" data-act="forge">Jana prompt</button></section>`};

const logoPick=()=>`<div><span class="lb">Letak logo mySalam di ${S.out==='carousel'?'slide akhir':'hujung video'}?</span>${chips('logo','Logo mySalam',[['ya','Ya, letak logo'],['tidak','Tanpa logo']],S.logo)}${S.logo==='ya'?logoBox():''}</div>`;
/* Fail yang perlu dilampirkan sebelum menampal prompt */
const lampir=()=>S.out==='motion'?[S.foto!=='tidak'&&'5 hingga 10 gambar anda',S.logo==='ya'&&'logo mySalam',S.muzik==='sendiri'&&'fail lagu']:S.out==='carousel'?[S.muka==='ya'&&'1 hingga 3 gambar muka anda',S.logo==='ya'&&'logo mySalam']:[];
const langkah=k=>{const f=lampir().filter(Boolean),n=[...(NEXT[k]||NEXT.x)];if(f.length)n.unshift(`Buka chat baru di ${k==='gpt'?'ChatGPT':'Claude'} dan lampirkan ${f.join(', ').replace(/, ([^,]*)$/,' dan $1')}.`,n.shift().replace('tampal di ','tampal dalam chat '));
 if(k==='edit'&&S.logo==='ya')n[0]='Buka chat baru di Claude dan lampirkan video rakaman anda bersama logo mySalam.';
 if(k==='gpt'&&S.logo==='ya')n.splice(3,0,'Semak logo di slide akhir. Jika jalurnya masih kosong, balas: "Tampal fail logo asal pada jalur putih guna Python".');return n};
const logoBox=()=>`<div class="note lg"><img src="${LOGOMS}" alt="Logo mySalam"><p>Simpan logo ini sekali sahaja. Kemudian lampirkan setiap kali mula chat baru.</p><button class="btn alt" data-act="logo">Simpan logo</button><p class="hint">Butang tak berfungsi? Tekan lama pada logo dan pilih simpan.</p></div>`;
async function saveLogo(){const n='logo-mySalam.png',b=atob(LOGOMS.split(',')[1]),a=Uint8Array.from(b,c=>c.charCodeAt(0)),f=new File([a],n,{type:'image/png'});
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}
 const l=document.createElement('a'),u=URL.createObjectURL(f);l.href=u;l.download=n;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),9000);toast('Logo disimpan dalam muat turun.')}
const NEXT={
 skrip:['Salin prompt dan tampal di Claude.','Salin blok "Skrip penuh", kemudian rakam secara menegak di tempat yang terang dan senyap.','Dah rakam? Tekan "2. Edit jadi video" di atas.'],
 edit:['Buka chat baru di Claude dan lampirkan video rakaman anda.','Salin prompt ini dan tampal dalam chat yang sama.','Tunggu sampai Claude beri fail MP4, kemudian tonton sampai habis.'],
 motion:['Salin prompt dan tampal di Claude.','Semak storyboard dan skrip. Jika betul, jawab "OK bina".','Simpan video MP4, kemudian salin blok "Skrip voice over".','Rakam suara anda membaca Skrip voice over.','Dalam chat yang sama, lampirkan rakaman suara bersama video MP4 tadi, kemudian tulis "Gabungkan".'],
 gpt:['Salin prompt dan tampal di ChatGPT.','Tunggu sampai semua gambar siap. Zoom setiap satu dan semak ejaan serta angka.','Ada yang salah? Balas, contohnya: "Betulkan slide 3, ejaan wad salah".','Simpan gambar ikut turutan, kemudian salin blok Kapsyen dan pos sebagai carousel.'],
 carousel:['Salin prompt dan tampal di Claude.','Tunggu sampai semua slide siap. Buka satu persatu dan semak ejaan serta angka.','Simpan gambar ikut nombor, kemudian salin blok Kapsyen dan pos sebagai carousel.'],
 join:['Salin prompt dan tampal di Claude.','Salin satu komen yang paling kena, kemudian ubah sikit ikut cara anda.','Jangan guna komen yang sama di banyak post.'],
 x:['Salin prompt dan tampal di Claude.','Cari label SALIN dan tekan butang salin pada blok itu.','Ubah sikit supaya bunyi macam anda sendiri.']};
const step4=()=>{const t=topicOf(S),pt=PARTS[S.out],gpt=S.out==='carousel'&&isGPT(S),k=pt?S.part:gpt?'gpt':S.out;return `<section class="sec">${H('Prompt anda dah siap')}<p class="lead">${esc(OUTS[S.out].n)}: ${esc(t.q)}</p>
 ${pt?chips('part','Bahagian prompt',pt,S.part):''}
 ${pt&&S.part==='edit'?`<div class="two">${inp('name','Nama panggilan (pilihan)','Contoh: Kak Ina')}${inp('role','Jawatan (pilihan)','Contoh: Krew mySalam')}</div>${inp('spell','Ejaan khas dalam subtitle (pilihan)','Contoh: jika dengar "Kak Ena", tulis "Kak Ina"',160)}`:''}
 <div class="row"><button class="btn" data-act="copy">Salin prompt</button><a class="btn navy" href="${gpt?'https://chatgpt.com/':'https://claude.ai/new'}" target="_blank" rel="noopener noreferrer">Buka ${gpt?'ChatGPT':'Claude'}</a></div>
 <div class="note"><b>Apa perlu buat</b><ol class="steps">${langkah(k).map(x=>`<li>${x}</li>`).join('')}</ol></div>
 ${S.logo==='ya'&&(['motion','carousel'].includes(S.out)||k==='edit')?logoBox():''}
 ${S.out==='carousel'?'<div class="note"><b>Slide tak cukup?</b><p>Kalau AI berhenti separuh jalan, tampal arahan ini dalam chat yang sama.</p><button class="btn alt" data-act="resume" style="margin-top:12px;width:100%">Salin arahan sambung</button></div>':''}
 <details><summary>Lihat prompt penuh</summary><div><pre id="prompt" tabindex="0">${esc(buildPrompt(S))}</pre></div></details>
 <button class="btn alt" data-act="new">Buat content baharu</button></section>`};

function semak(){let h=`<section class="sec">${H('Semak sebelum pos')}<p class="lead">Tampal hasil AI untuk cari angka salah, janji melampau, pautan palsu dan data peribadi.</p>${chips('kind','Jenis teks',[['threads','Threads'],['lain','Skrip atau kapsyen']],S.kind)}${area('check','Teks untuk disemak','Tampal posting, skrip atau kapsyen di sini')}<button class="btn" data-act="check" ${S.check.trim()?'':'disabled'}>Semak sekarang</button></section>`;
 if(checked){const F=checkText(S.check,S.kind),m=F.filter(x=>x.lv==='m').length,k=F.length-m,v=m?['m',`Jangan pos lagi. ${m} perkara perlu dibetulkan.`,'Betulkan semua yang merah, kemudian semak semula.']:k?['k',`${k} perkara perlu dilihat semula.`,'Baca satu persatu. Betulkan jika perlu.']:['h','Tiada isu dikesan.','Semakan ini tidak menangkap semua perkara. Minta seorang lagi baca sebelum pos.'];
  h+=`<section class="sec" id="hasil" tabindex="-1"><div class="verdict ${v[0]}"><svg viewBox="0 0 320 46" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="${m?'M0 23H60L72 6L88 42L100 10L116 40L128 4L144 38L156 23H320':ECG+'320'}"/></svg><h3>${v[1]}</h3><p>${v[2]}</p></div>${F.map(x=>`<div class="find ${x.lv}"><span class="tag">${x.lv==='m'?'Betulkan':'Semak'}</span><q>${esc(x.m)}</q><p>${esc(x.why)}</p>${x.f?`<a href="${src(x.f)}" target="_blank" rel="noopener noreferrer">Lihat sumber rasmi ↗</a>`:''}</div>`).join('')}${F.length?'<button class="btn navy" data-act="fix">Salin prompt pembetulan</button>':''}</section>`;}
 return h;}

/*DAFTAR*/
function render(top){const pintu=!berdaftar();document.body.classList.toggle('pintu',pintu);if(pintu){document.body.classList.add('home');$('#main').innerHTML=hero()+borang();paintSong();if(top)scrollTo(0,0);return}
 const b=S.tab==='bina',home=b&&S.step===1;document.body.classList.toggle('home',home);
 $('#main').innerHTML=(home?hero():'')+`<div class="wrap">${b?rail()+[step1,step2,step3,step4][S.step-1]():semak()}</div>`;
 document.querySelectorAll('.tabs button').forEach(x=>x.dataset.tab===S.tab?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));$('.again').hidden=!b;save();
 paintSong();
 if(top){scrollTo(0,0);if(!home)$('h2')?.focus({preventScroll:true})}}
/* Lukis semula tanpa hilang kedudukan skrin dan fokus */
function redraw(q){const y=scrollY;render();scrollTo(0,y);if(q)$(q)?.focus({preventScroll:true})}
function go(o){Object.assign(S,o);render(1)}

let fl0,ft;
function forge(){const t=topicOf(S),n=t.f.length,L=S.seg==='join'?['Post dimasukkan',n?`${n} fakta rasmi disediakan`:'Had fakta dipasang','Suara anda ditambah','4 gaya komen disusun']:['Topik dimasukkan',S.seg==='fl'?(n?'Statistik dan sumber dikunci':'Pagar financial literacy dipasang'):`${n} fakta rasmi dikunci`,'Gaya anda ditambah',S.out==='carousel'?`${S.slides} slide 4:5 disusun`:S.out==='talking'?'Dua prompt video disusun':S.out==='motion'?'Video dan skrip suara disusun':'Prompt disusun'];
 fl0=document.activeElement;S.part='skrip';if(calm())return done();
 $('#forge').hidden=false;$('#forge').className='';$('.fin').innerHTML=mark('mf')+`<ol role="status">${L.map((x,i)=>`<li style="--i:${i}">${x}</li>`).join('')}</ol>`;ft=setTimeout(done,2150);}
function done(){clearTimeout(ft);go({step:4});const f=$('#forge');if(f.hidden)return;f.classList.add('out');setTimeout(()=>{f.hidden=true;$('.fin').innerHTML=''},360)}
$('#forge').addEventListener('click',()=>{if(!$('#forge').classList.contains('out'))done()});
document.addEventListener('keydown',e=>{const f=$('#forge');if(!f.hidden&&!f.classList.contains('out')&&['Escape','Enter',' '].includes(e.key)){e.preventDefault();done()}});

let sure=0;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.tab)return go({tab:d.tab});
 if(d.step)return go({step:+d.step});
 if(d.seg){if(d.seg!==S.seg){if(S.out==='join')S.out='';S.topic='';S.cta='';S.story='';S.cat=d.seg==='my'?'salah':''}S.seg=d.seg;redraw(`[data-seg=${d.seg}]`);$('#topik').scrollIntoView({behavior:calm()?'auto':'smooth'});return}
 if(d.cat){S.cat=d.cat;return redraw(`[data-cat=${d.cat}]`)}
 if(d.flown!==undefined){S.cat=d.flown;return redraw(`[data-flown="${d.flown}"]`)}
 if(d.topic)return go({topic:d.topic,step:2});
 if(d.out)return go({out:d.out,step:3,part:'skrip'});
 for(const k of ['plat','link','dur','first','kind','part','slides','gaya','isi','ai','style','muzik','foto','logo','muka'])if(d[k]){S[k]=d[k];return redraw(`[data-${k}="${d[k]}"]`)}
 switch(d.act){
  case'own':return go({topic:'own',step:2});
  case'song':return toggleSong();
  case'join':return go({seg:'join',topic:'',out:'join',step:3,story:''});
  case'forge':return forge();
  case'replay':{const s=$('.scr');s.replaceWith(s.cloneNode(true));return}
  case'copy':return copy(buildPrompt(S),S.out==='carousel'&&isGPT(S)?'Prompt disalin. Tampal di ChatGPT.':'');
  case'resume':return copy(resumePrompt(S),'Arahan sambung disalin. Tampal dalam chat yang sama.');
  case'logo':return saveLogo();
  case'new':return go({tab:'bina',step:1,seg:'',topic:'',cat:'salah',ownMy:'',ownFl:'',out:'',cta:'',post:'',comment:'',script:'',story:''});
  case'check':checked=true;render();$('#hasil').scrollIntoView();$('#hasil').focus({preventScroll:true});return;
  case'fix':return copy(fixPrompt(S.check,checkText(S.check,S.kind)),'Prompt pembetulan disalin.');
  case'reset':if(!sure){sure=1;b.textContent='Pasti? Tekan sekali lagi';setTimeout(()=>{sure=0;b.textContent='Padam data dalam telefon ini'},4000);return}try{localStorage.removeItem(CONFIG.key);localStorage.removeItem(DKEY)}catch(_){}D={};S=fresh();checked=false;render(1);toast('Data dalam telefon ini dipadam.');
 }});
document.addEventListener('input',e=>{if(e.target.id==='seek'){if(loadSong()){const v=+e.target.value;lastT=v;if(song.readyState)song.currentTime=v;else{song.addEventListener('loadedmetadata',()=>{song.currentTime=v},{once:true});song.load()}}return}const k=e.target.dataset.k;if(!k)return;S[k]=e.target.value;save();
 if(k===own()&&$('[data-act=own]'))$('[data-act=own]').disabled=S[k].trim().length<=5;
 if(k==='post')$('[data-act=forge]').disabled=S.post.trim().length<10;
 if(k==='check'){$('[data-act=check]').disabled=!S.check.trim();checked=false;$('#hasil')?.remove()}
 if($('#prompt'))$('#prompt').textContent=buildPrompt(S)});
$('#asof').textContent=CONFIG.checked;render();kirim();
