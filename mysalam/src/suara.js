/* ===== SUARA ===== Rakam suara sambil video bermain, kemudian cantum. Semua berlaku dalam telefon. */
const V={file:null,url:'',dur:0,hasBg:false,voice:null,off:0,out:null,outUrl:'',st:'',msg:'',bg:'perlahan'};
const framed=(()=>{try{return self!==top}catch(e){return true}})();
let rec=null,tick=0,job=0;
const words=t=>(t.trim().match(/\S+/g)||[]).length;
const free=()=>{if(V.outUrl)URL.revokeObjectURL(V.outUrl);V.out=null;V.outUrl=''};
const pickF=(id,label,acc)=>`<label class="btn alt file" for="${id}">${label}<input type="file" id="${id}" accept="${acc}"></label>`;
function suara(){const n=words(S.vo),d=V.dur,ready=!!V.file,b=V.st==='bina';
 let h=`<section class="sec">${H('Masukkan suara anda')}<p class="lead">Rakam suara sambil video bermain. App akan cantumkan terus. Percuma, dan video anda tidak dihantar ke mana-mana.</p>`;
 if(framed)h+=`<div class="note"><b>Buka app di website</b><p>Rakaman dan simpan video tidak dibenarkan pada paparan ini. Buka app melalui alamat website anda di Chrome atau Safari.</p></div>`;
 h+=`<h3>1. Pilih video</h3>${ready?`<div class="note vf"><span><b>${esc(V.file.name)}</b>${Math.round(d)} saat</span>${pickF('vfile','Tukar','video/mp4,video/quicktime,.mp4,.mov')}</div>`:pickF('vfile','Pilih video MP4','video/mp4,video/quicktime,.mp4,.mov')}`;
 if(!ready)return h+(V.msg?`<p class="err" role="alert">${esc(V.msg)}</p>`:'')+'</section>';
 if(V.out)return h+`<h3 id="siap" tabindex="-1">Video anda dah siap</h3><video class="vv" id="vv" src="${V.outUrl}" controls playsinline></video>
 ${V.hasBg?`<div><span class="lb">Bunyi asal video</span>${chips('bg','Bunyi asal video',[['perlahan','Perlahankan'],['buang','Buang']],V.bg)}</div>`:''}
 ${V.msg?`<p class="hint">${esc(V.msg)}</p>`:''}
 <div class="row"><button class="btn" data-act="vsave">Simpan video</button><button class="btn alt" data-act="vredo">Rakam semula</button></div><p class="hint">Dengar sampai habis sebelum pos. Pastikan angka yang disebut betul.</p></section>`;
 h+=`<h3>2. Sediakan skrip</h3>${area('vo','Skrip suara (pilihan)','Tampal blok "Skrip suara" daripada Claude','Skrip akan bergerak di bawah video semasa anda bercakap.')}<p class="hint" id="vow">${voHint(n,d)}</p>
 <h3>3. Rakam suara</h3><div class="booth" id="booth"><video class="vv" id="vv" src="${V.url}" muted playsinline preload="auto"></video><div class="cue" id="cue" aria-hidden="true"></div><div class="count" id="count" role="status"></div></div>
 ${V.msg?`<p class="err" role="alert">${esc(V.msg)}</p>`:''}
 ${b?'<p class="hint" role="status">Mencantumkan suara. Jangan tutup halaman ini.</p>':`<button class="btn rec" data-act="vrec" id="vrec">Mula rakam</button><p class="hint">Cari tempat senyap dan dekatkan telefon. Rakaman berhenti sendiri bila video habis.</p>${pickF('afile','Dah ada rakaman? Pilih fail audio','audio/*,.m4a,.mp3,.wav,.aac')}`}`;
 return h+'</section>';}
const voHint=(n,d)=>{const m=Math.round(d*2.1);return !n?`Untuk video ${Math.round(d)} saat, skrip sekitar ${Math.round(d*1.7)} hingga ${m} perkataan.`:n>d*2.5?`${n} perkataan. Terlalu panjang untuk ${Math.round(d)} saat. Pendekkan kepada sekitar ${m}.`:`${n} perkataan. Sesuai untuk ${Math.round(d)} saat.`};
const vdraw=m=>{V.msg=m||'';if(S.tab==='suara')redraw()};

async function useVideo(f){stopRec(true);job++;free();if(V.url)URL.revokeObjectURL(V.url);Object.assign(V,{file:null,url:'',voice:null,st:''});
 if(f.size>3e8)return vdraw('Video terlalu besar. Guna video bawah 300MB.');
 try{const i=new MB.Input({formats:[MB.MP4,MB.QTFF],source:new MB.BlobSource(f)}),t=await i.getPrimaryVideoTrack();if(!t)throw 0;const d=await t.computeDuration()-Math.max(0,await t.getFirstTimestamp());
  if(d>180)return vdraw('Guna video bawah 3 minit.');Object.assign(V,{file:f,dur:d,url:URL.createObjectURL(f),hasBg:!!await i.getPrimaryAudioTrack()});i.dispose();vdraw()}
 catch(e){vdraw('Fail ini tidak dapat dibaca. Pilih video MP4 atau MOV.')}}

const mimeRec=aac=>{const o=aac?['audio/webm;codecs=opus','audio/mp4']:['audio/mp4','audio/webm;codecs=opus'];return o.find(x=>MediaRecorder.isTypeSupported(x))||''};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function startRec(){if(rec)return stopRec();if(!navigator.mediaDevices||!window.MediaRecorder)return vdraw('Browser ini tidak boleh merakam. Buka app di Chrome atau Safari, dan pastikan alamat bermula dengan https.');
 want=false;song.pause();V.msg='';const me=rec={stop:0};let ms;
 try{ms=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true}})}catch(e){rec=null;return vdraw(e.name==='NotAllowedError'?'Mikrofon belum dibenarkan. Benarkan mikrofon untuk website ini dalam tetapan browser, kemudian cuba lagi.':'Mikrofon tidak dapat digunakan. Tutup app lain yang sedang guna mikrofon.')}
 me.ms=ms;const off=()=>ms.getTracks().forEach(t=>t.stop());if(rec!==me)return off();
 const v=$('#vv'),c=$('#count'),q=$('#cue'),b=$('#vrec');document.body.classList.add('recording');b.textContent='Berhenti';b.classList.add('on');q.innerHTML=S.vo.trim()?`<p>${esc(S.vo.trim()).replace(/\n+/g,'<br>')}</p>`:'';$('#booth').scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'});
 v.muted=true;v.currentTime=0;
 for(const n of [3,2,1]){c.textContent=n;await wait(800);if(rec!==me)return off()}c.textContent='';
 const ch=[],r=me.r=new MediaRecorder(ms,{mimeType:mimeRec(await canAac()),audioBitsPerSecond:128000});let t0=0;
 r.ondataavailable=e=>e.data.size&&ch.push(e.data);r.onstart=()=>t0=performance.now();
 r.onstop=()=>{off();cancelAnimationFrame(tick);document.body.classList.remove('recording');v.pause();if(rec===me)rec=null;if(me.drop)return;const w=new Blob(ch,{type:r.mimeType});if(!w.size||me.off==null)return vdraw('Rakaman kosong. Cuba sekali lagi.');V.voice=w;V.off=me.off;build()};
 r.start();const s0=performance.now();
 try{await v.play()}catch(e){me.drop=1;r.stop();return vdraw('Video tidak dapat dimainkan pada browser ini. Cuba Chrome atau Safari.')}
 if(rec!==me)return;me.off=Math.max(0,(performance.now()-(t0||s0))/1000-v.currentTime);v.onended=()=>stopRec();
 const p=q.firstChild;(function f(){if(rec!==me)return;if(p){const k=Math.min(1,v.currentTime/V.dur);p.style.transform=`translateY(${-k*Math.max(0,p.offsetHeight-q.clientHeight*.55)}px)`}c.textContent='';b.textContent='Berhenti ('+Math.max(0,Math.ceil(V.dur-v.currentTime))+')';tick=requestAnimationFrame(f)})();}
function stopRec(drop){const m=rec;if(!m)return;if(drop)m.drop=1;if(m.r&&m.r.state!=='inactive')return m.r.stop();rec=null;m.ms?.getTracks().forEach(t=>t.stop());document.body.classList.remove('recording');if(!drop)vdraw()}

let aac;const canAac=()=>aac??=MB.canEncodeAudio('aac',{numberOfChannels:1,sampleRate:48000,bitrate:128000}).catch(()=>false);
const rms=b=>{const a=b.getChannelData(0),k=Math.floor(b.sampleRate/20),L=[];for(let i=0;i+k<=a.length;i+=k){let s=0;for(let j=i;j<i+k;j++)s+=a[j]*a[j];L.push(Math.sqrt(s/k))}L.sort((x,y)=>y-x);const n=Math.max(1,Math.floor(L.length*.4));return L.slice(0,n).reduce((x,y)=>x+y,0)/n};
/* Ratakan kuat suara, buang dengung rendah, campur bunyi asal di belakang */
async function mix(voice,off,file,dur,bg){const ac=new OfflineAudioContext(1,48000,48000),dec=async b=>ac.decodeAudioData(await b.arrayBuffer());const v=await dec(voice);let m=null;if(bg)try{m=await dec(file)}catch(e){}
 const lv=rms(v);if(lv<.0008)throw Error('senyap');const o=new OfflineAudioContext(1,Math.ceil(dur*48000),48000),s=o.createBufferSource(),hp=o.createBiquadFilter(),g=o.createGain(),c=o.createDynamicsCompressor();
 s.buffer=v;hp.type='highpass';hp.frequency.value=80;g.gain.value=Math.min(12,.16/lv);c.threshold.value=-16;c.ratio.value=3.5;c.attack.value=.004;c.release.value=.18;s.connect(hp).connect(g).connect(c).connect(o.destination);s.start(0,Math.min(off,v.duration));
 if(m){const n=o.createBufferSource(),q=o.createGain();n.buffer=m;q.gain.value=.16;n.connect(q).connect(o.destination);n.start()}
 const r=await o.startRendering(),a=r.getChannelData(0);let p=0;for(const x of a)p=Math.max(p,Math.abs(x));if(p>.94){const k=.94/p;for(let i=0;i<a.length;i++)a[i]*=k}return {buf:r,len:v.duration-off};}
/* Gambar disalin terus tanpa proses semula, jadi kualiti kekal */
async function mux(file,pcm,voice,off,dur){const i=new MB.Input({formats:[MB.MP4,MB.QTFF],source:new MB.BlobSource(file)}),t=await i.getPrimaryVideoTrack(),codec=await t.getCodec(),cfg=await t.getDecoderConfig(),z=Math.min(await t.getFirstTimestamp(),1e9),
  out=new MB.Output({format:new MB.Mp4OutputFormat({fastStart:'in-memory'}),target:new MB.BufferTarget()}),vs=new MB.EncodedVideoPacketSource(codec);out.addVideoTrack(vs,{rotation:await t.getRotation()});let as,ai;
 if(pcm){as=new MB.AudioBufferSource({codec:'aac',bitrate:128000});out.addAudioTrack(as)}
 else{ai=new MB.Input({formats:[MB.MP4,MB.QTFF,MB.ADTS],source:new MB.BlobSource(voice)});const at=await ai.getPrimaryAudioTrack();if(!at||await at.getCodec()!=='aac')throw Error('aac');as=new MB.EncodedAudioPacketSource('aac');as.t=at;out.addAudioTrack(as)}
 await out.start();
 const A=async()=>{if(pcm)await as.add(pcm);else{const c=await as.t.getDecoderConfig();let n=0;for await(const p of new MB.EncodedPacketSink(as.t).packets()){const x=p.timestamp-off;if(x<0)continue;if(x>=dur)break;await as.add(p.clone({timestamp:x}),n++?undefined:{decoderConfig:c})}if(!n)throw Error('senyap')}as.close()},
  G=async()=>{let n=0;for await(const p of new MB.EncodedPacketSink(t).packets())await vs.add(p.clone({timestamp:p.timestamp-z}),n++?undefined:{decoderConfig:cfg});vs.close()};
 try{await Promise.all([G(),A()]);await out.finalize()}finally{i.dispose();ai?.dispose()}
 return new Blob([out.target.buffer],{type:'video/mp4'});}
async function build(){const id=++job;free();V.st='bina';vdraw();let msg='';
 try{let m=null;if(await canAac())m=await mix(V.voice,V.off,V.file,V.dur,V.hasBg&&V.bg!=='buang');
  const o=await mux(V.file,m?.buf,V.voice,V.off,V.dur);if(id!==job)return;V.out=o;V.outUrl=URL.createObjectURL(o);
  if(m&&m.len>V.dur+.7)msg=`Suara lebih panjang ${Math.ceil(m.len-V.dur)} saat daripada video, jadi bahagian hujung dipotong.`;else if(!m&&V.hasBg)msg='Browser ini tidak boleh mencampur bunyi, jadi bunyi asal video dibuang.';
 }catch(e){if(id!==job)return;msg=e.message==='senyap'?'Tiada suara dikesan. Semak mikrofon dan cuba lagi.':'Suara tidak dapat dicantumkan pada browser ini. Kemas kini Chrome atau Safari, atau guna fail audio M4A.';console.warn(e)}
 V.st='';vdraw(msg);if(S.tab==='suara'&&$('#siap'))$('#siap').scrollIntoView()}
async function saveV(){const n='video-mySalam-suara.mp4',f=new File([V.out],n,{type:'video/mp4'});
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}
 const a=document.createElement('a');a.href=V.outUrl;a.download=n;document.body.append(a);a.click();a.remove();toast('Video disimpan dalam fail muat turun.')}
document.addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;if(e.target.id==='vfile')useVideo(f);if(e.target.id==='afile'){V.voice=f;V.off=0;build()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&rec){stopRec(true);vdraw('Rakaman dihentikan kerana app ditutup seketika. Cuba sekali lagi.')}});
