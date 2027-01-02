// MESIN HALAMAN SNBT. Dipakai bersama oleh semua topik di folder ini: tampilan, latihan, login, dan pencatatan ke admin.
// Isi materi ada di HTML tiap topik (window.BAB). Berkas ini tidak perlu diubah saat menambah topik.
(()=>{
const C={url:'https://defztalyrbgdbtfqohvk.supabase.co',kunci:'sb_publishable_rhN5v7xKYVBFI3bB355G7w_7w1-zQp-',program:'latihan'}; // kunci umum, sama dengan di web latihan
const LATIHAN='https://latihan.matematika15.com/#kerja/';
const gaya=document.createElement('style');gaya.textContent=String.raw`:root{--ungu:#b9a3ff;--limau:#c9f24b;--muda:#e9f8b5;--kabut:#f3efff;--ink:#111;--garis:#d9d2ee}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#fff;color:var(--ink);color-scheme:light;font:17px/1.6 Nunito,system-ui,sans-serif;overflow-x:clip}
.w{max-width:1040px;margin:auto;padding-inline:20px}
h1,h2,h3{line-height:1.12;letter-spacing:-.01em;margin:0;text-wrap:balance}h1{font-size:clamp(34px,6.4vw,52px);font-weight:900}h2{font-size:clamp(25px,4vw,32px);font-weight:900}h3{font-size:20px;font-weight:800}
p{margin:.5em 0;max-width:68ch}a{color:inherit}ul,ol{padding-left:1.25em;margin:.5em 0}li{margin:.35em 0;max-width:68ch}
section{padding-block:48px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:8px 20px;border:2px solid var(--ink);border-radius:10px;background:#fff;font:800 16px Nunito,sans-serif;color:var(--ink);text-decoration:none;cursor:pointer;text-align:center}
.btn.u{background:var(--ungu);border-color:var(--ungu)}.btn.l{background:var(--limau);border-color:var(--limau)}.btn:hover{border-color:var(--ink)}.btn:disabled{opacity:.45;cursor:default}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.baris{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.katex-display{overflow-x:auto;overflow-y:hidden;padding:4px 0;margin:.6em 0!important;text-align:left}.katex-display>.katex{text-align:left;display:inline-block}
.btn.kmb{background:#fff;border-color:var(--ink);font-size:16px;text-decoration:none}.btn.kmb::before{content:"";flex:none;width:9px;height:9px;border:solid var(--ink);border-width:0 0 3px 3px;transform:rotate(45deg);margin-right:9px}.btn.kmb:hover{background:var(--limau)}
[hidden]{display:none!important}
@media(max-width:480px){.katex-display{font-size:.86em}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}

.atas{background:var(--ungu)}.atas .w{display:flex;align-items:center;justify-content:space-between;min-height:68px;gap:12px}
.atas a{font-weight:800}.atas a:first-child{text-decoration:none;font-size:18px}

.judul{background:var(--muda);padding-block:28px 36px}.judul a{font-weight:800}.judul h1{margin-top:18px}
.konsep{display:grid;gap:6px 36px;padding-block:22px;border-bottom:2px solid var(--garis)}
@media(min-width:800px){.konsep{grid-template-columns:240px 1fr}}.konsep p:first-child{margin-top:0}
.contoh{background:var(--kabut);border-radius:14px;padding:22px;margin-top:18px}
.gbr{display:block;width:100%;max-width:300px;height:auto;margin:10px 0}
.awas{background:var(--ungu)}
fieldset{border:0;border-top:2px solid var(--garis);padding:20px 0;margin:0}legend{float:left;width:100%;font-weight:800;margin-bottom:10px}legend+*{clear:both}
.ops{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
.ops button{min-height:48px;padding:8px 14px;border:2px solid var(--ink);border-radius:10px;background:#fff;font:700 16px Nunito,sans-serif;color:var(--ink);text-align:left;cursor:pointer}
.ops button:hover{background:var(--kabut)}.ops .b{background:var(--limau)!important}.ops .s{background:#ffd3d3!important;border-style:dashed}
.ops button:disabled{cursor:default;color:var(--ink)}
.bahas{margin-top:12px}
.tb{border-collapse:collapse;margin:12px 0;width:100%;max-width:460px;font-variant-numeric:tabular-nums}.tb th,.tb td{border-bottom:2px solid var(--garis);padding:8px 4px;text-align:left}.tb td:last-child,.tb th:last-child{text-align:right}
.kaki{background:var(--ungu);padding-block:26px}.kaki .w{align-items:center;display:flex;flex-wrap:wrap;gap:10px 30px;justify-content:space-between}

#bab .kepala{background:var(--muda);padding-block:28px 40px}#bab .kepala>.w>a{font-weight:800}#bab h1{margin-top:18px;outline:0}
.petak{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,225px),1fr));gap:14px;margin-top:18px}
.petak a{display:grid;align-content:space-between;gap:16px;min-height:150px;padding:18px;border-radius:14px;background:var(--ungu);text-decoration:none;border:2px solid transparent}.petak a:hover{border-color:var(--ink)}.petak.p a{background:var(--limau)}.petak small{font-size:15px;font-weight:600}
.maju{display:block;height:9px;border:1.5px solid var(--ink);border-radius:6px;background:#fff;overflow:hidden;margin-bottom:5px}.maju i{display:block;height:100%;background:var(--ink)}
.kls{background:var(--kabut);min-height:80vh}.kls>.w{display:grid;gap:0 32px;padding-block:22px 44px}
.sisi{display:none}@media(min-width:900px){.kls>.w{grid-template-columns:250px 1fr}.sisi{display:block}.pilihs{display:none!important}}
.sisi button{display:flex;gap:10px;align-items:center;width:100%;min-height:42px;padding:6px 10px;border:2px solid transparent;border-radius:9px;background:none;font:700 15.5px/1.25 Nunito,sans-serif;color:inherit;text-align:left;cursor:pointer}.sisi button::before{content:'';flex:none;width:14px;height:14px;border:2px solid var(--ink);border-radius:50%;background:#fff}.sisi button.sd::before{background:var(--ink)}.sisi button:hover{background:#fff}.sisi [aria-current]{border-color:var(--ink);background:#fff}.sisi h2{font-size:19px;margin:10px 10px 8px}
.tabs{display:flex;gap:4px;border-bottom:2px solid var(--ink);margin-bottom:16px;overflow-x:auto}.tabs a{padding:10px 16px;text-decoration:none;font-weight:800;border-radius:10px 10px 0 0;white-space:nowrap}.tabs [aria-current]{background:var(--ink);color:#fff}
.sl{background:#fff;border-radius:16px;padding:clamp(18px,4vw,34px)}.sl .jn{display:inline-block;background:var(--limau);border-radius:7px;padding:2px 11px;font-weight:800;font-size:15px;margin-bottom:10px}.sl h2{margin-bottom:10px}.sl .konsep:last-child{border:0}
svg.pt{display:block;width:100%;max-width:440px;height:auto;max-height:330px;margin:10px auto}.pt text{font-family:Nunito,sans-serif}
.gs{display:grid;font-weight:800;margin:8px 0}.gs input{width:100%;height:44px;margin:0;accent-color:#6b46e5;cursor:pointer}.duag{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.simp{background:var(--muda);border-radius:12px;padding:12px 18px;margin-top:12px}.lkh{border-top:2px solid var(--garis);padding-block:14px}.lkh b:first-child{display:block}
.nav2 span{white-space:nowrap}@media(max-width:480px){.nav2 .btn{padding-inline:12px}}.nav2{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;font-weight:800}
.pilihs select,.isi input{width:100%;min-height:48px;border:2px solid var(--ink);border-radius:10px;background:#fff;color:var(--ink);font:700 16px Nunito,sans-serif;padding:8px 12px}.pilihs{display:block;margin-bottom:14px}
.op2{display:grid;gap:9px;margin-top:14px}.op2 button{display:grid;grid-template-columns:30px 1fr;align-items:center;min-height:50px;padding:8px 14px;border:2px solid #b9b2cc;border-radius:11px;background:#fff;color:var(--ink);font:700 16.5px Nunito,sans-serif;text-align:left;cursor:pointer}.op2 button:hover:enabled{border-color:var(--ink)}.op2 button:disabled{cursor:default;color:var(--ink)}
.pil{background:var(--ungu)!important;border-color:var(--ink)!important}.bnr{background:var(--limau)!important;border-color:var(--ink)!important}.slh{background:#ffd3d3!important;border:2px dashed var(--ink)!important}
.bsr{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;border-bottom:2px solid var(--garis);padding-block:10px}.bsr div{display:flex;gap:6px}.bsr button{min-height:44px;padding:4px 12px;border:2px solid #b9b2cc;border-radius:9px;background:#fff;color:var(--ink);font:800 15px Nunito,sans-serif;cursor:pointer}@media(max-width:480px){.bsr{grid-template-columns:1fr}}
.nmr{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 16px}.nmr button{width:44px;height:44px;border:2px solid var(--ink);border-radius:10px;background:#fff;color:var(--ink);font:800 16px Nunito,sans-serif;cursor:pointer;position:relative}.nmr .kn{outline:3px solid var(--ink);outline-offset:2px}.nmr .rg::after{content:'';position:absolute;top:-6px;right:-6px;width:14px;height:14px;border-radius:50%;background:#ff8a3c;border:2px solid var(--ink)}
.jam{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;font-weight:800}.jam b{font-size:30px;font-variant-numeric:tabular-nums;line-height:1}.skor{font-size:clamp(48px,9vw,76px);font-weight:900;line-height:1}
.pt{border:0;border-radius:14px;padding:0;width:min(400px,calc(100vw - 32px));max-height:calc(100dvh - 24px);overflow-y:auto;background:#fff;color:#2f2817;font:500 17px/1.55 "Nunito Variable",Nunito,system-ui,sans-serif}
.pt::backdrop{background:rgba(47,40,23,.55)}.pt form{padding:24px;display:grid;gap:14px}.pt h2{margin:0;font-size:1.45rem;line-height:1.2;font-weight:800}.pt p{margin:0}.pt label{display:grid;gap:6px;font-weight:700}
.pt select,.pt input{font:inherit;color:inherit;border:1.5px solid #a8987a;border-radius:8px;min-height:50px;padding:8px 14px;width:100%;background:#fff}.pt select:disabled{color:#6e6451;background:#f7f2e4}
.pt button{font:inherit;color:inherit;cursor:pointer}.pt .sl{color:#b3261e;font-weight:700}.pt .br{display:flex;gap:10px;margin:4px 0 0}.pt .br button{flex:1;min-height:50px;border-radius:8px;border:1.5px solid #e0a000;background:#fff;font-weight:800;padding:8px 14px;text-align:center;width:auto;display:block}
.pt .br .u{background:#00c8be;border-color:#00c8be;color:#06282b}.kl{display:grid;gap:14px}.pl{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pl button{border:1.5px solid #eddfb6;background:#fff;border-radius:8px;min-height:46px;font-weight:700}.pl [aria-pressed=true]{background:#fbb602;border-color:#fbb602}
.tk{border:0;background:none;padding:6px 0;font-weight:800!important;text-decoration:underline;color:#845500!important}
body .pt{color:#111}body .pt .tk{color:#111!important}body .pt select,body .pt input,body .pt .br button,body .pt .pl button{border-color:#111}body .pt select:disabled{background:#f3f0fb;color:#555}body .pt .br .u{background:#b9a3ff;color:#111}body .pt .pl [aria-pressed=true]{background:#c9f04d}body .pt::backdrop{background:rgba(0,0,0,.55)}
.pt .sl{background:none;border-radius:0;padding:0}.pt p{max-width:none}.akunku{display:flex;align-items:center;gap:10px;font-weight:800}.akunku span{max-width:38vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;document.head.append(gaya);
document.body.insertAdjacentHTML('afterbegin',String.raw`<header class="atas"><div class="w"><a href="https://latihan.matematika15.com/">Matematika15</a><span class="akunku"></span></div></header>
<main id="bab"></main>
<footer class="kaki"><div class="w"><span>Matematika15, SMAN 15 Bandung</span><a class="btn kmb" href="https://www.matematika15.com">Kembali ke Matematika15</a></div></footer>`);
const $=s=>document.querySelector(s);
const rumus=s=>s.replace(/\$\$([^]+?)\$\$|\$([^$]+?)\$/g,(m,d,i)=>window.katex?katex.renderToString(d||i,{displayMode:!!d,throwOnError:false}):(d||i));
const baca=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},tulis=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
const aman=t=>{const d=document.createElement('i');d.textContent=t??'';return d.innerHTML.replace(/"/g,'&quot;')};

// ---------- akun dan pencatatan ----------
// Akunnya sama dengan web latihan, jadi murid yang sudah masuk di sana langsung dikenali di sini.
const KS='portal-sesi',KM='portal-milik',KA='portal-antre',PG=C.program,web=/^https?:$/.test(location.protocol);
let sesi=baca(KS,null),INFO=[],NILAI={},TAHU=0,jeda,sibuk=false; // TAHU: 0 memuat, 1 sudah, -1 gagal
const hapus=()=>{try{Object.keys(localStorage).filter(k=>k.startsWith('m15-p')||k.startsWith('portal-')).forEach(k=>localStorage.removeItem(k))}catch{}};
const ingat=p=>{const {foto_baru,versi,status:_,...x}=p;sesi={...sesi,...x};tulis(KS,sesi)};
const lupa=()=>{sesi=null;tulis(KS,null);status()};
async function rpc(f,isi,x){const r=await fetch(C.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:C.kunci,'Content-Type':'application/json'},body:JSON.stringify(isi),...x});if(!r.ok)throw Error(r.status);const t=await r.text();return t?JSON.parse(t):null}
const topikku=()=>INFO.find(x=>x.kode===B.kode);
// Slide: nomor materi lalu nomor slide (12 = materi 1, slide 2). Latihan: level.materi+soal (2.13 = level 2, materi 1, soal 3).
const isiCatat=()=>{const s={},b={};B.materi.forEach((x,i)=>{for(const n in SM.s[i+1]||{})if(n<10)s[(i+1)*10+ +n]=1;for(const n in SM.l[i+1]||{}){const q=x.latihan[n],v=SM.l[i+1][n];if(q&&v.d&&benar(q[1],q[4],v.j))b[`${q[0]}.${i+1}${+n+1}`]=1}});return {s,b}};
async function kirim(){if(!sesi||sibuk||!web)return;const t=topikku();if(!t)return;const isi=isiCatat(),u=JSON.stringify(isi);if(u===SM.u)return;sibuk=true;const id=sesi.id;
try{const r=await rpc('catat',{p_token:sesi.token,p_program:C.program,p_no:t.no,p_slide:isi.s,p_latihan:isi.b,p_tes:null},{keepalive:true});if(r.status==='masuk_lagi')lupa();else if((r.status==='ok'||r.status==='ditutup')&&sesi?.id===id){SM.u=u;tulis(kunciku(),SM)}}catch{}finally{sibuk=false;ket()}
if(sesi&&SM.u===u&&JSON.stringify(isiCatat())!==u)jeda=setTimeout(kirim,1200)}
addEventListener('online',()=>TAHU>0?kirim():muat());document.addEventListener('visibilitychange',kirim);
async function muat(){if(!web){TAHU=-1;return segar()}
try{INFO=await rpc('info_program',{p_program:C.program});TAHU=1;const t=topikku();
if(sesi){const [r,n]=await Promise.all([rpc('progresku',{p_token:sesi.token,p_program:C.program}),rpc('nilai_saya',{p_token:sesi.token,p_program:C.program})]);
if(r.status!=='ok')lupa();else{const v=r.profil.versi;ingat(r.profil);
if(SM.v!==undefined&&SM.v!==v){SM={s:{},l:{}}}SM.v=v; // guru menghapus catatan murid ini
const p=t&&r.progres[t.no];if(p){for(const k in p.l||{}){const i=Math.floor(k/10),x=B.materi[i-1];if(x&&k%10<=x.slide.length)(SM.s[i]||={})[k%10]=1}
for(const k in p.b||{}){const [,lv,i,n]=k.match(/^(\d)\.(\d)(\d)$/)||[],q=n>0&&B.materi[i-1]?.latihan[n-1];if(q&&q[0]===+lv){const l=SM.l[i]||={};if(!l[n-1]?.d)l[n-1]={d:1,j:q[1]==='BS'?q[4].split(','):q[4]}}}}
if(n.status==='ok'){NILAI={};n.nilai.forEach(x=>{if(x.kegiatan==='latihan')NILAI[x.no]=+x.nilai})}simpan()}}}catch{if(!INFO.length)TAHU=-1}
segar();kirim()}
const segar=()=>{const h=location.hash;if(!/^#materi-/.test(h)||(h.endsWith('latihan')&&topikku()?.buka===false))rute();status()};
function ket(){const k=$('#ket');if(k)k.innerHTML=sesi?`Masuk sebagai <b>${aman(sesi.nama)}</b>. ${!web||TAHU<0||JSON.stringify(isiCatat())!==SM.u?'Kegiatanmu dicatat begitu tersambung ke server.':'Kegiatanmu sudah tercatat.'}`:'Kamu belum masuk. Materi dan latihan tetap bisa dikerjakan, tetapi belum tercatat.'}
function status(){const a=$('.akunku');a.innerHTML=sesi?`<span>${aman(sesi.nama)}</span><button type="button" class="btn">Keluar</button>`:'<button type="button" class="btn">Masuk</button>';a.querySelector('button').onclick=()=>sesi?keluar():login();ket()}
async function keluar(){await kirim();if(JSON.stringify(isiCatat())!==SM.u&&!confirm('Sebagian kegiatanmu belum terkirim karena tidak ada internet. Tetap keluar?'))return;const t=sesi?.token;hapus();sesi=null;if(t)await rpc('keluar',{p_token:t}).catch(()=>{});location.reload()}
// Kegiatan sebelum masuk ikut dipindahkan ke akun yang baru masuk.
const gantiAkun=()=>{const tamu=baca(AWAL+ID,null),x=ambil();if(tamu)for(const g of['s','l'])for(const i in tamu[g]||{})x[g][i]={...tamu[g][i],...x[g][i]};tulis(AWAL+ID,null);tulis(AWAL+'maju',null);SM=x;simpan();NILAI={}};
const dg=document.createElement('dialog');dg.className='pt';dg.setAttribute('aria-labelledby','ptj');document.body.append(dg);
  const PESAN = {
    tidak_ada: 'Nama pengguna ini belum terdaftar. Periksa lagi, atau tekan Daftar akun baru.',
    salah: 'Password belum cocok. Setelah 5 kali salah, login dikunci 10 menit. Lupa password? Hubungi gurumu.',
    terkunci: 'Terlalu banyak password yang salah. Coba lagi 10 menit lagi.',
    sandi_pendek: 'Password minimal 6 karakter.',
    data_kurang: 'Isi nama dan asal sekolah dulu.',
    akun_salah: 'Nama pengguna harus 4 sampai 20 karakter: huruf, angka, titik, atau garis bawah, tanpa spasi.',
    akun_dipakai: 'Nama pengguna itu sudah dipakai. Coba yang lain.',
    umum_tutup: 'Pendaftaran akun umum sedang ditutup.',
    penuh: 'Pendaftaran hari ini sudah penuh. Coba lagi besok.'
  };
  const PUTUS = 'Tidak tersambung ke server. Periksa internetmu, lalu coba lagi.';
  function info(judul, isi) {
    dg.innerHTML = `<form method="dialog"><h2 id="ptj">${judul}</h2><p>${isi}</p><p class="br"><button class="v u">Tutup</button></p></form>`;
    if (!dg.open) dg.showModal();
  }
  const isian = (id, nama, lain = '') => `<label>${nama}<input id="${id}" ${lain}></label>`;
  const sandi = (id, nama, baru) => isian(id, nama, `type="password" autocomplete="${baru ? 'new' : 'current'}-password" maxlength="60" required`);

  // mode: 'murid', 'umum', atau 'daftar'
  function login(lalu, mode = 'murid') {
    if (!C.url || !C.kunci) return info('Latihan belum siap', 'Login belum disambungkan ke server. Materi tetap bisa dibaca.');
    const isi = {
      murid: `<label>Kelas<select id="ptk" required><option value="">Memuat…</option></select></label><label>Nama<select id="ptn" required disabled><option value="">Pilih kelas dulu</option></select></label>
<div id="ptb" class="kl">${sandi('ptp', 'Password')}<p>${PG === 'smater' ? 'Pakai password yang diberikan gurumu.' : PG === 'latihan' ? 'Pakai password yang sama dengan situs belajar atau SMATER.' : 'Pakai password yang sama dengan portal Cek Kelengkapan Nilai.'} Belum punya? Kosongkan saja, lalu tekan Masuk.</p></div>`,
      umum: `${isian('pta', 'Nama pengguna', 'autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required')}${sandi('ptp', 'Password')}<p>Belum punya akun? <button type="button" class="tk" id="ptd">Daftar akun baru</button></p>`,
      daftar: `${isian('ptm', 'Nama lengkap', 'autocomplete="name" maxlength="80" required')}${isian('pts', 'Asal sekolah', 'maxlength="80" required')}${isian('pta', 'Nama pengguna', 'autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required')}${sandi('ptp', 'Password, minimal 6 karakter', 1)}${sandi('ptq', 'Ulangi password', 1)}`
    }[mode];
    dg.innerHTML = `<form novalidate><h2 id="ptj">${mode === 'daftar' ? 'Daftar akun umum' : 'Masuk untuk latihan'}</h2>
${mode === 'daftar' ? `<p>Untuk yang bukan murid ${PG === 'smater' ? 'SMA Terbuka ' : PG === 'latihan' ? '' : 'MtL '}SMAN 15 Bandung.</p>` : `<p>${PG === 'latihan' ? 'Siapa saja boleh ikut. Akun dipakai untuk menyimpan nilai dan poinmu.' : 'Materi bebas dibaca siapa saja. Latihan dan tes memerlukan akun.'}</p><div class="pl"><button type="button" data-m="murid" aria-pressed="${mode === 'murid'}">${PG === 'smater' ? 'Murid SMA Terbuka' : 'Murid SMAN 15'}</button><button type="button" data-m="umum" aria-pressed="${mode === 'umum'}">Umum</button></div>`}
${isi}<p class="sl" role="alert" hidden></p><p class="br"><button type="button" class="v tt">Kembali</button><button class="v u">${mode === 'daftar' ? 'Daftar' : 'Masuk'}</button></p></form>`;
    if (!dg.open) dg.showModal();
    const q = s => dg.querySelector(s), form = q('form'), sl = q('.sl'), salah = t => { sl.textContent = t; sl.hidden = !t };
    const masih = () => form.isConnected;
    let baru = false;
    q('.tt').onclick = () => mode === 'daftar' ? login(lalu, 'umum') : dg.close();
    dg.querySelectorAll('[data-m]').forEach(b => b.onclick = () => login(lalu, b.dataset.m));
    if (q('#ptd')) q('#ptd').onclick = () => login(lalu, 'daftar');
    if (mode === 'murid') {
      const K = q('#ptk'), N = q('#ptn'), opsi = (v, t) => `<option value="${v}">${aman(t)}</option>`, awal = q('#ptb').innerHTML;
      const biasa = () => { if (baru) { baru = false; q('#ptb').innerHTML = awal; q('.u').textContent = 'Masuk' } salah('') };
      rpc('daftar_kelas', PG === 'mtl' ? {} : { p_program: PG }).then(d => {
        if (!masih()) return;
        K.innerHTML = opsi('', d.length ? 'Pilih kelas' : 'Belum ada kelas') + d.map(k => `<option>${aman(k)}</option>`).join('');
      }).catch(() => { if (masih()) { K.innerHTML = opsi('', 'Belum termuat'); salah(PUTUS) } });
      K.onchange = async () => {
        biasa(); const k = K.value; N.disabled = true; N.innerHTML = opsi('', k ? 'Memuat…' : 'Pilih kelas dulu'); if (!k) return;
        try { const d = await rpc('daftar_nama', { p_kelas: k }); if (K.value !== k) return; N.innerHTML = opsi('', 'Pilih nama') + d.map(x => opsi(x.id, x.nama)).join(''); N.disabled = false }
        catch { N.innerHTML = opsi('', 'Belum termuat'); K.value = ''; salah(PUTUS) }
      };
      N.onchange = biasa;
    }
    form.onsubmit = async e => {
      e.preventDefault(); salah('');
      const v = i => q(i)?.value.trim() ?? '', p = v('#ptp');
      if (mode === 'murid' && !v('#ptn')) return salah('Pilih kelas dan namamu dulu.');
      if (mode === 'umum' && (!v('#pta') || !p)) return salah('Isi nama pengguna dan password dulu.');
      if (baru || mode === 'daftar') {
        if (p.length < 6) return salah(PESAN.sandi_pendek);
        if (p !== v('#ptq')) return salah('Kedua password belum sama.');
      }
      const t = q('.u'), tulisan = t.textContent; t.disabled = true; t.textContent = 'Memeriksa…';
      let akhir = tulisan;
      try {
        const r = mode === 'daftar'
          ? await rpc('daftar_umum', { p_nama: v('#ptm'), p_sekolah: v('#pts'), p_akun: v('#pta'), p_sandi: p })
          : await rpc('masuk', { p_id: mode === 'murid' ? +v('#ptn') : null, p_akun: mode === 'umum' ? v('#pta') : null, p_sandi: p, p_baru: baru });
        if (r.status === 'ok') {
          // HP dipakai bergantian: sisa kegiatan orang lain jangan ikut terbawa
          const lama = baca(KM, null); if (lama && lama !== r.id) hapus();
          tulis(KM, r.id); sesi = { token: r.token }; ingat(r); gantiAkun();
          try { await muat() } catch {}
          status(); dg.close(); lalu?.(); kirim(); return;
        }
        if (r.status === 'buat_sandi') {
          baru = true; akhir = 'Simpan password';
          const b = mode === 'murid' ? q('#ptb') : q('#ptp').closest('label');
          const isiBaru = `<p><b>Kamu belum punya password.</b> Buat sekarang, minimal 6 karakter, lalu ingat baik-baik.</p>${sandi('ptp', 'Password baru', 1)}${sandi('ptq', 'Ulangi password', 1)}`;
          if (mode === 'murid') b.innerHTML = isiBaru; else { const d = document.createElement('div'); d.className = 'kl'; d.innerHTML = isiBaru; b.replaceWith(d) }
          q('#ptp').focus();
        } else salah(PESAN[r.status] || 'Belum berhasil. Coba lagi.');
      } catch { salah(PUTUS) }
      t.disabled = false; t.textContent = akhir;
    };
  }
// ---------- halaman ----------
let B,ID,SM;
const AWAL='m15-snbt-',kunciku=()=>AWAL+ID+(sesi?'-'+sesi.id:'');
const simpan=()=>{tulis(kunciku(),SM);const k=AWAL+'maju'+(sesi?'-'+sesi.id:''),z=baca(k,{});z[ID]=B.materi.reduce((s,x,i)=>({a:s.a+nBuka(i+1)+nLat(i+1),b:s.b+x.slide.length+1+x.latihan.length}),{a:0,b:0});tulis(k,z);if(sesi&&JSON.stringify(isiCatat())!==SM.u){clearTimeout(jeda);jeda=setTimeout(kirim,1200)}};
const ambil=()=>Object.assign({s:{},l:{}},baca(kunciku(),{}));
const AE='ABCDE',angka=v=>String(v??'').trim().replace('−','-').replace(',','.');
const penuh=(t,o,j)=>t==='BS'?o.every((_,i)=>(j||[])[i]):!!(Array.isArray(j)?j.length:angka(j));
const benar=(t,k,j)=>t==='BS'?(j||[]).join(',')===k:t==='IS'?angka(j)!==''&&+angka(j)===+k:j===k;
const kunciTeks=(t,o,k)=>t==='BS'?k.split(',').map((x,i)=>`(${i+1}) ${x==='B'?'Benar':'Salah'}`).join(', '):t==='IS'?k:`${k}. ${o[AE.indexOf(k)]}`;
// satu soal: j = jawaban murid, buka = tampilkan kunci
const soalHtml=([t,s,o,k],j,bk)=>`<p style="font-size:18.5px">${s}</p>`+(t==='PG'?`<div class="op2">${o.map((x,i)=>`<button type="button" data-a="${AE[i]}" aria-pressed="${j===AE[i]}" ${bk?'disabled':''} class="${bk?AE[i]===k?'bnr':j===AE[i]?'slh':'':j===AE[i]?'pil':''}"><b>${AE[i]}</b><span>${x}</span></button>`).join('')}</div>`
:t==='BS'?o.map((x,i)=>`<div class="bsr"><span>${x}</span><div>${[['B','Benar'],['S','Salah']].map(([h,w])=>{const p=(j||[])[i]===h;return `<button type="button" data-i="${i}" data-h="${h}" aria-pressed="${p}" ${bk?'disabled':''} class="${bk?k.split(',')[i]===h?'bnr':p?'slh':'':p?'pil':''}">${w}</button>`}).join('')}</div></div>`).join('')
:`<label class="isi" style="display:block;max-width:240px;margin-top:14px"><b>Jawabanmu</b><input id="isian" inputmode="text" autocomplete="off" value="${String(j??'').replace(/[<>"&]/g,'')}" ${bk?'disabled':''}></label>`);
const pasangJawab=(el,t,o,get,set)=>{el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>set(b.dataset.a,`[data-a="${b.dataset.a}"]`));
el.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const j=[...(get()||o.map(()=>''))];j[+b.dataset.i]=b.dataset.h;set(j,`[data-i="${b.dataset.i}"][data-h=${b.dataset.h}]`)});
const n=el.querySelector('#isian');if(n)n.oninput=()=>set(n.value)};
const maju=(a,b)=>`<span class="maju"><i style="width:${b?a/b*100:0}%"></i></span>`;
const nBuka=m=>Object.keys(SM.s[m]||{}).length,nLat=m=>Object.values(SM.l[m]||{}).filter(x=>x.d).length;
const isi=h=>{$('#bab').innerHTML=rumus(h)};
const atur=(k,isiUtama,menu)=>isi(`<div class="kls"><div class="w"><nav class="sisi" aria-label="Daftar isi">${menu}</nav><div><div id="utama">${isiUtama}</div></div></div></div>`);

const berandaBab=()=>{const jl=(m,i)=>m.slide.length+1+m.latihan.length;
isi(`<section class="kepala"><div class="w"><a class="btn kmb" href="beranda.html#daftar-materi">Semua materi SNBT</a><h1 tabindex="-1">${B.nama}</h1><p>${B.info}</p></div></section>
<section><div class="w"><h2>Materi dan latihan</h2><p>Mulai dari materi interaktif, lihat contohnya, lalu kerjakan latihan tiga level.</p><div class="petak">${B.materi.map((m,i)=>{const a=nBuka(i+1)+nLat(i+1),b=jl(m);return `<a href="#materi-${i+1}"><span><small>Materi ${i+1}</small><h3>${m.judul}</h3></span><span>${maju(a,b)}<small>${!a?'Belum mulai':a>=b?'Selesai':Math.round(a/b*100)+'% selesai'}</small></span></a>`}).join('')}</div>
<h2 style="margin-top:48px">Paket tes ${B.nama}</h2><p>Soal campuran berwaktu dari semua materi. Kamu perlu masuk supaya nilainya tercatat.</p><div id="pkt">${kartuPaket()}</div><p id="ket" class="kecil" style="margin-top:28px"></p></div></section>`)};

const tabs=(m,k)=>`<nav class="tabs" aria-label="Bagian materi"><a href="#materi-${m}" ${k==='m'?'aria-current="page"':''}>Materi</a><a href="#materi-${m}-latihan" ${k==='l'?'aria-current="page"':''}>Latihan</a><a href="#paket" ${k==='p'?'aria-current="page"':''}>Paket tes</a></nav>`;
const halMateri=(m,n,fokus)=>{const D=B.materi[m-1],X=[{t:'Tujuan',j:'Pendahuluan'},...D.slide],N=X.length;n=Math.max(0,Math.min(n,N-1));const d=X[n];(SM.s[m]||={})[n]=1;simpan();
const menu=`<a class="btn kmb" href="#semua">Semua ${B.nama}</a><h2>${D.judul}</h2>${X.map((x,i)=>`<button type="button" data-n="${i}" class="${SM.s[m][i]?'sd':''}" ${i===n?'aria-current="step"':''}>${x.j}</button>`).join('')}<button type="button" data-lat class="${nLat(m)===D.latihan.length?'sd':''}">Latihan ${D.latihan.length} soal</button>`;
const badan=!n?`<p>${D.intro}</p><h3 style="margin-top:20px">Setelah materi ini, kamu bisa:</h3><ul>${D.tujuan.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>${N-1} slide dan ${D.latihan.length} soal latihan.</b> Siapkan buku dan pensil.</p>`
:(d.i||'')+(d.l?`<div id="lk">${d.l.map((x,i)=>`<div class="lkh" ${i?'hidden':''}><b>Langkah ${i+1}</b>${x}</div>`).join('')}</div>${d.l.length>1?'<button type="button" class="btn l" id="lanjutlk">Langkah berikutnya</button>':''}`:'')+(d.c?`<fieldset style="border:0;padding-top:0"><legend>${d.c[0]}</legend><div class="ops">${d.c[1].map((o,z)=>`<button type="button" data-z="${z}">${o}</button>`).join('')}</div><div class="bahas" aria-live="polite"></div></fieldset>`:'');
atur('m',`<div class="pilihs"><a class="btn kmb" href="#semua">Semua ${B.nama}</a></div>${tabs(m,'m')}<label class="pilihs"><select aria-label="Pilih slide">${X.map((x,i)=>`<option value="${i}" ${i===n?'selected':''}>${i+1}. ${x.j}</option>`).join('')}</select></label>
<article class="sl"><span class="jn">${n?d.t:'Materi '+m}</span><h2 tabindex="-1" style="outline:0">${n?d.j:D.judul}</h2>${badan}</article><div class="nav2"><button type="button" class="btn" data-g="-1" ${n?'':'disabled style="visibility:hidden"'}>Sebelumnya</button><span>${n+1} dari ${N}</span><button type="button" class="btn u" data-g="1">${n===N-1?'Ke latihan':n?'Berikutnya':'Mulai'}</button></div>`,menu);
const el=$('#bab'),ke=i=>{if(i>=N)return location.hash=`materi-${m}-latihan`;history.replaceState(null,'',`#materi-${m}${i?'-'+(i+1):''}`);halMateri(m,i,1)};
if(d.p)d.p(rumus,$('#utama'));
el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>ke(+b.dataset.n));el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>ke(n+ +b.dataset.g));
el.querySelector('[data-lat]').onclick=()=>ke(N);el.querySelector('select').onchange=e=>ke(+e.target.value);
const lk=$('#lanjutlk');if(lk)lk.onclick=()=>{$('#lk>[hidden]').hidden=false;if(!$('#lk>[hidden]'))lk.remove()};
if(d.c)$('#utama .ops').onclick=e=>{const b=e.target.closest('[data-z]');if(!b||b.disabled)return;const s=$('#utama .ops').children,z=+b.dataset.z;[...s].forEach(x=>x.disabled=true);s[d.c[2]].classList.add('b');if(z!==d.c[2])b.classList.add('s');$('#utama .bahas').innerHTML=rumus(`<b>${z===d.c[2]?'Benar.':'Belum tepat. Jawabannya '+d.c[1][d.c[2]]+'.'}</b>${d.c[3]}`)};
if(fokus){scrollTo(0,0);$('#utama h2').focus({preventScroll:true})}};

const halLatihan=(m,n,f)=>{const D=B.materi[m-1],Q=D.latihan;if(topikku()?.buka===false)return atur('l',`<div class="pilihs"><a class="btn kmb" href="#semua">Semua ${B.nama}</a></div>${tabs(m,'l')}<article class="sl"><h2 tabindex="-1" style="outline:0">Latihan sedang ditutup</h2><p>Gurumu belum membuka latihan ini. Materinya tetap bisa dibaca.</p></article>`,`<a class="btn kmb" href="#semua">Semua ${B.nama}</a>`);const S=SM.l[m]||={},q=Q[n],x=S[n]||={},[lv,...so]=q,ok=x.d&&benar(so[0],so[3],x.j),bnr=Object.keys(S).filter(i=>S[i].d&&benar(Q[i][1],Q[i][4],S[i].j)).length,sl=nLat(m);
const menu=`<a class="btn kmb" href="#semua">Semua ${B.nama}</a><h2>${D.judul}</h2>${Q.map((z,i)=>`<button type="button" data-n="${i}" class="${(S[i]||{}).d?'sd':''}" ${i===n?'aria-current="step"':''}>Level ${z[0]}, soal ${i+1}</button>`).join('')}`;
atur('l',`<div class="pilihs"><a class="btn kmb" href="#semua">Semua ${B.nama}</a></div>${tabs(m,'l')}<div class="nmr">${Q.map((z,i)=>{const y=S[i]||{};return `<button type="button" data-n="${i}" aria-label="Soal ${i+1}" class="${i===n?'kn':''} ${y.d?benar(z[1],z[4],y.j)?'bnr':'slh':''}">${i+1}</button>`}).join('')}</div>
<article class="sl"><span class="jn">Level ${lv}</span><h2 tabindex="-1" style="outline:0">Soal ${n+1}</h2>${soalHtml(so,x.j,x.d)}<div aria-live="polite">${x.d?`<div class="simp"><b>${ok?'Benar.':'Belum tepat. Jawabannya '+kunciTeks(so[0],so[2],so[3])+'.'}</b><div>${so[4]}</div></div>`:''}</div>${x.d?'':`<div class="baris"><button type="button" class="btn l" id="periksa" ${penuh(so[0],so[2],x.j)?'':'disabled'}>Periksa jawaban</button></div>`}</article>
${sl===Q.length?`<div class="simp"><b>Latihan selesai: ${bnr} dari ${Q.length} benar.</b><div class="baris" style="margin-top:10px"><button type="button" class="btn" id="ulang">Ulangi latihan</button>${B.materi[m]?`<a class="btn u" href="#materi-${m+1}">Materi ${m+1}</a>`:`<a class="btn u" href="#paket">Ke paket tes</a>`}</div></div>`:''}
<div class="nav2"><button type="button" class="btn" data-g="-1" ${n?'':'disabled style="visibility:hidden"'}>Sebelumnya</button><span>${n+1} dari ${Q.length}</span><button type="button" class="btn u" data-g="1" ${n===Q.length-1?'disabled style="visibility:hidden"':''}>Berikutnya</button></div>`,menu);
const el=$('#bab');simpan();
pasangJawab($('#utama'),so[0],so[2],()=>x.j,(v,c)=>{x.j=v;simpan();if(c)halLatihan(m,n,c);else $('#periksa').disabled=!penuh(so[0],so[2],v)});
const pr=$('#periksa');if(pr)pr.onclick=()=>{x.d=1;simpan();halLatihan(m,n,'h2')};
el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>halLatihan(m,+b.dataset.n,'h2'));el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>halLatihan(m,n+ +b.dataset.g,'h2'));
const u=$('#ulang');if(u)u.onclick=()=>{SM.l[m]={};halLatihan(m,0,'h2')};
if(f)$('#utama '+f)?.focus({preventScroll:true})};

// Paket tes ada di server: soal dan kuncinya dipasang dari admin, dikerjakan dan dinilai di web latihan.
const paketku=()=>INFO.filter(x=>x.tingkat==='SNBT'&&x.bab==='Paket tes '+B.nama&&x.tayang&&x.soal>0);
const kartuPaket=()=>{const P=paketku();return P.length?`<div class="petak p">${P.map(x=>{const n=NILAI[x.no];return `<a href="${x.buka?LATIHAN+encodeURIComponent(x.kode):'#paket'}"><span><small>${x.soal} soal${x.menit?`, ${x.menit} menit`:''}</small><h3>${aman(x.judul)}</h3></span><small>${!x.buka?'Sedang ditutup':n!==undefined?'Nilai terbaik '+String(n).replace('.',','):'Belum dikerjakan'}</small></a>`}).join('')}</div>`:`<div class="simp">${TAHU===0?'Memuat daftar paket…':TAHU<0?'Daftar paket belum bisa dimuat. Periksa internetmu, lalu buka lagi halaman ini.':'Paket tesnya sedang disiapkan.'}</div>`};
const halPaket=()=>atur('p',`<a class="btn kmb pilihs" style="display:inline-flex" href="#semua">Semua ${B.nama}</a>${tabs(1,'p')}<article class="sl"><span class="jn">Paket tes</span><h2 tabindex="-1" style="outline:0">Paket tes ${B.nama}</h2><p>Soal campuran dari semua materi, dengan tempo ${B.tempo||'Pengetahuan Kuantitatif'}. Kamu perlu masuk supaya nilainya tercatat. Boleh diulang, tetapi poin dihitung dari percobaan pertama.</p><div id="pkt">${kartuPaket()}</div></article>`,`<a class="btn kmb" href="#semua">Semua ${B.nama}</a><h2>Materi</h2>${B.materi.map((x,i)=>`<button type="button" data-m="${i+1}">${x.judul}</button>`).join('')}`);

const rute=()=>{const [a,b,c]=location.hash.slice(1).split('-');
if(a==='paket')halPaket();
else if(a==='materi'&&B.materi[b-1])c==='latihan'?halLatihan(+b,0):halMateri(+b,(+c||1)-1);
else berandaBab();
document.querySelectorAll('[data-m]').forEach(x=>{if(x.closest('.sisi'))x.onclick=()=>{location.hash='materi-'+x.dataset.m}});
ket();scrollTo(0,0);$('#bab h1,#bab h2[tabindex]')?.focus({preventScroll:true})};

// Isi topik boleh berbentuk window.BAB={id:...} atau window.BAB['nama-berkas']={...}
B=window.BAB;if(!B.materi){const [i,x]=Object.entries(B)[0];B=x;B.id=i}ID=B.id;SM=ambil();
addEventListener('hashchange',rute);rute();status();muat();
})();
