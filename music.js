// Pemutar musik: satu objek Audio untuk seluruh website. File MP3 diletakkan di assets/music/.
const tracks=[['Serana','For Revenge'],['Duka','Last Child'],['Jakarta Hari Ini','For Revenge'],['Sampai Kau Jadi Milikku','Judika'],['Karna Kamu','Geisha'],['Where We Are','One Direction'],['Pompeii','Bastille']]
.map(([title,artist],i)=>({id:i+1,title,artist,audio:`assets/music/track-0${i+1}.mp3`,art:`assets/music/track-0${i+1}.svg`}))
const player=(()=>{
const audio=new Audio();audio.preload='none'
let cur=-1,state='idle',repeat=false,keep=false,seen=false,watch
const icons={play:'<path d="M8 5v14l11-7z"/>',pause:'<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>',prev:'<path d="M6 5h2.500v14H6zM19 5v14L9 12z"/>',next:'<path d="M15.500 5H18v14h-2.500zM5 5l10 7-10 7z"/>',repeat:'<path class="line" d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>',note:'<path class="line" d="M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>'}
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[n]}</svg>`
const time=s=>isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'--:--'
const on=()=>state=='playing'||state=='loading'
const q=s=>document.querySelector(s)

const mini=document.createElement('aside');mini.id='mini';mini.inert=true
mini.innerHTML=`<button type="button" class="open"><img alt="" width="44" height="44"><span><b></b><small></small></span></button><button type="button" class="pp" data-act="mini"></button><i><i></i></i>`
document.body.append(mini)

function start(i){if(i!=cur||state=='error'){cur=i;audio.src=tracks[i].audio}
state='loading';keep=false;paint()
const src=audio.src;audio.play().catch(e=>{if(audio.src!=src||e.name=='AbortError')return
state=e.name=='NotAllowedError'?'paused':'error';paint()})}
const toggle=()=>{if(cur<0)start(0);else if(on()){audio.pause();state='paused';paint()}else start(cur)}
const step=d=>start(cur<0?(d>0?0:tracks.length-1):(cur+d+tracks.length)%tracks.length)

audio.addEventListener('playing',()=>{state='playing';paint()})
audio.addEventListener('waiting',()=>{if(!audio.paused){state='loading';paint()}})
audio.addEventListener('pause',()=>{if(state!='error'&&!audio.ended&&audio.paused){state='paused';paint()}})
audio.addEventListener('ended',()=>{if(repeat){audio.currentTime=0;start(cur)}else step(1)})
audio.addEventListener('error',()=>{if(cur>=0){state='error';paint()}})
for(const e of ['timeupdate','loadedmetadata','durationchange','seeked'])audio.addEventListener(e,progress)

function progress(){const d=audio.duration,p=d>0&&isFinite(d)?audio.currentTime/d:0
mini.querySelector('i i').style.width=p*100+'%'
const s=q('#seek');if(!s)return
s.disabled=!(d>0&&isFinite(d))||state=='error';s.value=p*1000;s.style.setProperty('--p',p*100+'%')
s.setAttribute('aria-valuetext',`${time(audio.currentTime)} / ${time(d)}`)
q('#now').textContent=time(cur<0?0:audio.currentTime);q('#dur').textContent=time(d)}

function paint(){const tr=tracks[cur],label=on()?t('Jeda','Pause'):t('Putar','Play')
if(tr){mini.querySelector('img').src=tr.art;mini.querySelector('b').textContent=tr.title;mini.querySelector('small').textContent=tr.artist}
mini.querySelector('.open').setAttribute('aria-label',t('Kembali ke pemutar musik','Back to the music player'))
const pp=mini.querySelector('.pp');pp.innerHTML=icon(on()?'pause':'play');pp.setAttribute('aria-label',label)
dock()
const box=q('.player');if(!box)return
box.dataset.state=state
const art=q('#art');if(tr&&art.dataset.id!=tr.id){art.dataset.id=tr.id;art.innerHTML=`<img src="${tr.art}" alt="" width="400" height="400">`}
q('#title').textContent=tr?tr.title:t('Pilih lagu untuk mulai mendengarkan.','Choose a song to start listening.')
q('#artist').textContent=tr?tr.artist:''
q('#status').textContent={idle:'',loading:t('MEMUAT…','LOADING…'),playing:t('SEDANG DIPUTAR','NOW PLAYING'),paused:t('DIJEDA','PAUSED'),error:t('GAGAL DIMUAT','UNAVAILABLE')}[state]
q('#err').hidden=state!='error'
const yt=q('#yt');yt.hidden=!tr;if(tr)yt.href='https://music.youtube.com/search?q='+encodeURIComponent(tr.title+' '+tr.artist)
const main=q('[data-act=toggle]');main.innerHTML=icon(on()?'pause':'play');main.setAttribute('aria-label',label);main.title=label
q('[data-act=repeat]').setAttribute('aria-pressed',repeat)
document.querySelectorAll('.tracks button').forEach((b,i)=>{const active=i==cur,tr=tracks[i]
b.classList.toggle('active',active);b.classList.toggle('on',active&&state=='playing')
active?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')
b.setAttribute('aria-label',`${active&&on()?t('Jeda','Pause'):t('Putar','Play')} ${tr.title}, ${tr.artist}`)
b.querySelector('.state').innerHTML=active&&state=='playing'?'<span class="eq"><i></i><i></i><i></i></span>':icon(active&&state=='loading'?'pause':'play')})
progress()}

// Mini player tampil saat lagu berjalan dan pemutar utama tidak terlihat.
function dock(){const show=cur>=0&&!seen&&(on()||keep)
mini.classList.toggle('show',show);mini.inert=!show;document.body.classList.toggle('has-mini',show)}

function view(){const ctl=(a,i,id,en)=>`<button type="button" data-act="${a}" aria-label="${t(id,en)}" title="${t(id,en)}">${i?icon(i):''}</button>`
return `<div class="mx"><div class="mhead"><p class="kicker">04 / PERSONAL TASTE</p><h1>${t('Musik Favorit','Favorite Music')}</h1><p>${t('Kumpulan lagu yang berkesan bagi saya.','A collection of songs that resonate with me.')}</p>${icon('note')}</div>
<div class="mgrid"><section class="player card" aria-label="${t('Pemutar musik','Music player')}">
<div id="art">${icon('note')}</div>
<div class="meta" aria-live="polite"><span id="status"></span><b id="title"></b><span id="artist"></span></div>
<div class="seek"><input id="seek" type="range" min="0" max="1000" value="0" disabled aria-label="${t('Posisi lagu','Song position')}"><div><span id="now">0:00</span><span id="dur">--:--</span></div></div>
<div class="ctl"><span></span>${ctl('prev','prev','Lagu sebelumnya','Previous track')}${ctl('toggle','play','Putar','Play')}${ctl('next','next','Lagu berikutnya','Next track')}${ctl('repeat','repeat','Ulangi lagu ini','Repeat this song')}</div>
<label class="vol">${t('Volume','Volume')}<input id="vol" type="range" min="0" max="1" step="0.05" value="${audio.volume}"></label>
<p id="err" role="alert" hidden>${t('File audio lagu ini belum bisa dimuat. Coba lagi nanti.','This song’s audio file could not be loaded. Please try again later.')}</p>
<a id="yt" target="_blank" rel="noopener" hidden>${t('Cari di YouTube Music','Find on YouTube Music')} ↗</a></section>
<ol class="tracks">${tracks.map((x,i)=>`<li><button type="button" data-track="${i}"><span class="no">${String(x.id).padStart(2,'0')}</span><img src="${x.art}" alt="" width="48" height="48" loading="lazy"><span class="nm"><b>${x.title}</b><small>${x.artist}</small></span><span class="state"></span></button></li>`).join('')}</ol></div></div>`}

// Dipanggil setiap halaman dirender.
function sync(){watch?.disconnect();const box=q('.player');seen=!!box
if(box&&window.IntersectionObserver){watch=new IntersectionObserver(([e])=>{seen=e.intersectionRatio>=.3;dock()},{rootMargin:'-64px 0px 0px 0px',threshold:[0,.3]});watch.observe(box)}
paint()}

document.addEventListener('click',e=>{const tb=e.target.closest('[data-track]'),a=e.target.closest('[data-act]')?.dataset.act
if(tb){const i=+tb.dataset.track;i==cur&&state!='error'?toggle():start(i)}
else if(a=='toggle')toggle()
else if(a=='mini'){const was=on();toggle();keep=was;dock()}
else if(a=='prev')step(-1)
else if(a=='next')step(1)
else if(a=='repeat'){repeat=!repeat;paint()}
else if(e.target.closest('#mini .open')){if(q('.player'))q('.player').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});else location.hash='music'}})
document.addEventListener('input',e=>{if(e.target.id=='seek'&&isFinite(audio.duration))audio.currentTime=e.target.value/1000*audio.duration
if(e.target.id=='vol')audio.volume=+e.target.value})
return {view,sync,audio}
})()
