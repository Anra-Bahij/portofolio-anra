let L=localStorage.lang||'id';const $=s=>document.querySelector(s),t=(i,e)=>L=='id'?i:e
const R='https://github.com/Anra-Bahij/',pages=['home','about','projects','stats','music','contact']
const names=()=>[t('Beranda','Home'),t('Tentang','About'),t('Proyek','Projects'),t('Statistik','Statistics'),t('Musik','Music'),t('Kontak','Contact')]
// Ubah publik menjadi true hanya jika nomor/alamat memang boleh tampil.
const contacts=[
{n:'GitHub',u:R.slice(0,-1),c:'#333a4d',i:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',publik:true},
{n:'Telegram',u:'https://t.me/bahijkece',c:'#229ED9',i:'<path d="M21 4 3 11l6 2 2 6 3-4 5 4zM9 13l12-9"/>',publik:true},
{n:'WhatsApp',u:'https://wa.me/6287722011556',c:'#1faa53',i:'<path d="M4 20l1.5-4A8 8 0 1 1 8 18.5zM9 9c0 3 3 6 6 6"/>',publik:false},
{n:'Email',u:'mailto:anrasyauqiybahij@gmail.com',c:'#d94335',i:'<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',publik:false}]
const projects=()=>[
{id:'pmr',n:'PMR 33',d:t('Aplikasi Android pendukung organisasi PMR.','Android app supporting a youth Red Cross organisation.'),s:t('Status belum diverifikasi','Status unverified'),parts:[['Android','Kotlin, Jetpack Compose, Supabase, Firebase',t('Cakupan: anggota, pengurus, jadwal, absensi, informasi organisasi, petugas jaga.','Scope: members, officers, schedules, attendance, organisation info, duty roster.'),R+'pmr-33']]},
{id:'bnb',n:'BnB Cemilan',d:t('Satu ekosistem dengan tiga implementasi.','One ecosystem, three implementations.'),s:t('Tiga subproyek','Three subprojects'),parts:[
['Warung: Website','',t('Website pemesanan umum. Repository belum dicantumkan.','Public ordering website. Repository not listed yet.')],
['SMAN 33 Jakarta: Web & PWA','PWA',t('Website dan PWA untuk sekolah.','School website and PWA.'),R+'BnB-Cemilan','https://bnb-cemilan.vercel.app'],
['SMAN 33 Jakarta: Android','Android',t('Aplikasi Android. Repository belum dicantumkan.','Android app. Repository not listed yet.')]]}]
const meta={pmr:[t=>t('Aplikasi Android','Android app'),['Kotlin','Compose','Supabase','Firebase'],'P33'],bnb:[t=>t('Web, PWA & Android','Web, PWA & Android'),['Web','PWA','Android'],'BnB']}
const chips=a=>`<ul class="chips">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`
const card=p=>{const [cat,tech,mark]=meta[p.id];return `<a class="card project ${p.id}" href="#projects/${p.id}"><div class="cover" aria-hidden="true">${mark}</div><div class="body"><p class="cat">${cat(t)}</p><h3>${p.n}</h3><p>${p.d}</p><span class="badge">${p.s}</span>${chips(tech)}<b class="more">${t('Lihat detail','View details')}</b></div></a>`}
const views={
home:()=>`<section class="hero"><div><p class="who"><b>Anra Syauqiy Bahij</b></p><h1>${t('Menjelajahi teknologi, menciptakan peluang.','Exploring technology, creating possibilities.')}</h1><p>${t('Belajar, membangun, dan berinovasi lewat aplikasi Android dan website.','Learning, building, and innovating through Android apps and websites.')}</p><div class="cta"><a class="btn primary" href="#projects">${t('Jelajahi proyek','Explore projects')}</a><a class="btn" href="#contact">${t('Hubungi saya','Contact me')}</a></div></div><div class="art" aria-hidden="true"><i class="ring ring1"><svg viewBox="0 0 32 32"><path d="M8 25 16 6l8 19M11 19h10"/></svg></i><i class="ring ring2"></i><span class="orbit orbit1"><b class="dot"></b></span><span class="orbit orbit2"><b class="dot"></b></span></div></section>
<h2>${t('Proyek unggulan','Featured projects')}</h2><div class="grid work">${projects().map(card).join('')}</div>
<h2>Terminal</h2><div class="card term"><pre id="out" aria-live="polite">${t('Ketik "help"','Type "help"')}\n</pre><input id="cmd" aria-label="Terminal" autocomplete="off" placeholder="$"></div>`,
about:()=>`<h1>${t('Tentang saya','About me')}</h1><p>${t('Saya gemar mencoba hal baru yang menantang. Bagi saya, kegigihan lebih berharga daripada hasil instan, karena proses membentuk pribadi yang lebih kuat.','I enjoy trying challenging new things. Persistence matters more to me than instant results, because the process makes you stronger.')}</p><h2>${t('Hobi','Hobbies')}</h2><p>${t('Sepak bola, game online, dan mengembangkan website.','Football, online games, and building websites.')}</p><h2>${t('Cita-cita','Goal')}</h2><p>${t('Menjadi pebisnis sukses yang memadukan teknologi dan kewirausahaan.','To become a successful entrepreneur combining technology and business.')}</p>`,
projects:id=>{const p=projects().find(x=>x.id==id);return p?`<h1>${p.n}</h1><p>${p.d}</p><div class="grid">${p.parts.map(([n,tech,d,repo,web])=>`<article class="card"><h3>${n}</h3><p>${d}</p><p>${tech}</p>${repo?`<a class="btn" href="${repo}">Repository</a> `:''}${web?`<a class="btn" href="${web}">${t('Buka situs','Open site')}</a>`:''}</article>`).join('')}</div>`:`<h1>${t('Proyek','Projects')}</h1><div class="grid work">${projects().map(card).join('')}</div>`},
stats:()=>`<h1>${t('Statistik','Statistics')}</h1><div id="gh" aria-live="polite">${t('Memuat data GitHub…','Loading GitHub data…')}</div>`,
music:()=>`<h1>${t('Musik favorit','Favorite music')}</h1><div class="grid">${[['Serana','For Revenge'],['Duka','Last Child'],['Jakarta Hari Ini','For Revenge'],['Sampai Kau Jadi Milikku','Judika'],['Karna Kamu','Geisha'],['Where We Are','One Direction'],['Pompeii','Bastille']].map(([s,a])=>`<article class="card"><h3>${s}</h3><p>${a}</p><a class="btn" target="_blank" rel="noopener" href="https://music.youtube.com/search?q=${encodeURIComponent(s+' '+a)}">${t('Cari di YouTube Music','Find on YouTube Music')}</a></article>`).join('')}</div>`,
contact:()=>`<h1>${t('Hubungi saya','Contact me')}</h1><div class="grid">${contacts.filter(c=>c.publik).map(c=>`<a class="card contact" href="${c.u}" target="_blank" rel="noopener"><span class="ico" style="--br:${c.c}"><svg viewBox="0 0 24 24" aria-hidden="true">${c.i}</svg></span><b>${c.n}</b></a>`).join('')}</div>`}
async function github(){const el=$('#gh');try{let c=JSON.parse(localStorage.gh||'null')
if(!c||Date.now()-c.at>36e5){const r=await fetch('https://api.github.com/users/Anra-Bahij/repos?per_page=100');if(!r.ok)throw 0;c={at:Date.now(),d:(await r.json()).map(x=>({n:x.name,l:x.language,u:x.html_url}))};localStorage.gh=JSON.stringify(c)}
const esc=s=>String(s).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`)
el.innerHTML=`<h2>${c.d.length} ${t('repositori publik','public repositories')}</h2><div class="grid">${c.d.map(x=>`<a class="card" href="${esc(x.u)}">${esc(x.n)}<br>${esc(x.l||'')}</a>`).join('')}</div>`}catch{el.textContent=t('Data GitHub gagal dimuat. Coba muat ulang nanti.','Could not load GitHub data. Try reloading later.')}}
const history_=[];let hi=0
function run(c){const o=$('#out');if(c=='clear')return o.textContent=''
const m={help:'help about projects skills contact github resume clear',about:'Anra Syauqiy Bahij | ANRA',projects:projects().map(p=>p.n).join(', '),skills:'Kotlin, Jetpack Compose, Supabase, Firebase, Web/PWA',contact:contacts.filter(x=>x.publik).map(x=>x.n+': '+x.u).join('\n'),github:R,resume:t('CV belum tersedia.','CV not available yet.')}
o.textContent+=`$ ${c}\n${Object.hasOwn(m,c)?m[c]:t('Perintah tidak dikenal. Ketik help.','Unknown command. Type help.')}\n`;o.scrollTop=o.scrollHeight}
function menu(o){$('#nav').classList.toggle('open',o);$('#menu').setAttribute('aria-expanded',o);$('#menu').textContent=o?'✕':'☰'}
function render(){const [p,id]=(location.hash.slice(1)||'home').split('/');document.documentElement.lang=L;$('#lang').innerHTML=['id','en'].map(x=>`<span class="${x==L?'on':''}">${x.toUpperCase()}</span>`).join('');$('#lang').setAttribute('aria-label',t('Ganti bahasa ke English','Switch language to Indonesian'));$('#find').setAttribute('aria-label',t('Cari','Search'));$('#theme').setAttribute('aria-label',t('Ganti tema','Toggle theme'));menu(false)
$('#nav').innerHTML=pages.map((x,i)=>`<a href="#${x}" ${x==p?'aria-current="page"':''}>${names()[i]}</a>`).join('')
$('#app').innerHTML=views[p]?views[p](id):`<h1>404</h1><p>${t('Halaman tidak ditemukan.','Page not found.')}</p><a class="btn" href="#home">${t('Ke beranda','Back home')}</a>`
if(p=='stats')github();scrollTo(0,0)
const i=$('#cmd');if(i)i.onkeydown=e=>{if(e.key=='Enter'&&i.value.trim()){const c=i.value.trim().toLowerCase();history_.push(c);hi=history_.length;run(c);i.value=''}else if(e.key=='ArrowUp'||e.key=='ArrowDown'){e.preventDefault();hi=Math.max(0,Math.min(history_.length,hi+(e.key=='ArrowUp'?-1:1)));i.value=history_[hi]||''}}}
const toggleTheme=()=>{const d=document.documentElement.dataset;d.theme=localStorage.theme=d.theme=='dark'?'light':'dark'},toggleLang=()=>{L=localStorage.lang=L=='id'?'en':'id';render()}
function search(){const q=$('#q').value.toLowerCase()
const items=[...pages.map((x,i)=>[names()[i],()=>location.hash=x]),...projects().map(p=>[p.n,()=>location.hash='projects/'+p.id]),[t('Ganti tema','Toggle theme'),toggleTheme],[t('Ganti bahasa','Switch language'),toggleLang]]
$('#results').replaceChildren(...items.filter(([n])=>n.toLowerCase().includes(q)).map(([n,f])=>{const li=document.createElement('li'),b=document.createElement('button');b.textContent=n;b.onclick=()=>{$('#palette').close();f()};li.append(b);return li}))}
function openPalette(){const d=$('#palette');if(d.open)return d.close();$('#q').value='';$('#q').placeholder=t('Cari halaman, proyek, perintah','Search pages, projects, actions');search();d.showModal()}
$('#q').oninput=search;$('#q').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('#results button')?.click()}}
$('#find').onclick=openPalette;$('#theme').onclick=toggleTheme;$('#lang').onclick=toggleLang
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();openPalette()}})
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
$('#nav').onclick=e=>{if(e.target.closest('a'))menu(false)}
addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)})
addEventListener('hashchange',render);render()
