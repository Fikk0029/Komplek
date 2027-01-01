"use strict";
funds.komunitas="Kas Komunitas";
rtSections.pemekaran="Pemekaran RT";
let rev="",token=sessionStorage.getItem("pengurus")||"",offline=false,archiveTab="Kegiatan",saving=false;
const defaults={...initial,...info,
 settings:{name:slug,rt:"RT 026",fee:25000,color:"#087652",logo:"assets/logo.webp",split:false,hidden:[]},
 transactions:[...transactions,{id:"kom1",dana:"komunitas",tanggal:"2026-12-05",jenis:"masuk",uraian:"Kontribusi klub olahraga",jumlah:300000},{id:"kom2",dana:"komunitas",tanggal:"2026-12-06",jenis:"keluar",uraian:"Air minum latihan",jumlah:75000}],
 contacts:[{id:"c1",title:"Sekretariat RT",contact:"pengurus@example.org"}],
 announcements:[{id:"a1",title:"Kerja bakti bersama",body:"Minggu, 27 Desember 2026 · 07.00 WIB · Taman Blok A"}],
 banners:[{id:"b1",title:"Bersama Membangun Lingkungan Lebih Baik",body:"Temukan kegiatan, informasi RT, dan laporan keuangan warga Puri Asri 3 - Sukamanah.",image:"komplek"},{id:"b2",title:"Satu Lapangan, Banyak Cerita",body:"Lihat keseruan turnamen bulu tangkis antarwarga di Lapangan Utama.",image:"bulu-tangkis"},{id:"b3",title:"Berbagi dengan Tetangga",body:"Cerita warga menyiapkan paket sembako bersama di balai warga.",image:"sosial"}],
 dues:[{id:"i1",title:"Blok A",period:"2026-12",jumlah:1000000},{id:"i2",title:"Blok B",period:"2026-12",jumlah:1200000}],
 pemekaran:[{id:"p1",title:"Usulan pembagian wilayah",body:"Pengurus mengumpulkan masukan tentang batas pelayanan dan akses fasilitas bersama.",status:"Musyawarah"}],
 docs:[{id:"d1",title:"LPJ Kerja Bakti Taman",jenis:"LPJ",tanggal:"2026-12-13",body:"Pembelian sapu dan sekop kecil Rp175.000. Pengadaan sarung tangan Rp100.000. Total pengeluaran Rp275.000 dari Kas Umum."},{id:"d2",title:"Panduan peminjaman inventaris",jenis:"Dokumen",tanggal:"2026-11-10",body:"Hubungi sekretariat untuk mengecek ketersediaan. Catat jumlah dan kondisi barang saat meminjam dan mengembalikan."}],
 progres:info.progres.map((a,i)=>({...a,pct:a.status==="Selesai"?100:45+i*10,before:i===1?"komplek":"",after:i===1?"taman":""}))
};
for(const k of Object.keys(info))defaults[k]=defaults[k].map(a=>({...a,id:String(a.id)}));
const visible=k=>!data.settings.hidden.includes(k);
const safePic=s=>/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(s)?s:"assets/logo.webp";
function applySettings(){
 slug=data.settings.name;
 document.documentElement.style.setProperty("--green",data.settings.color);
 $('link[rel="icon"]').href="assets/favicon.png?v=3";
}
function supabaseConfig(){
 const c=window.PURI_ASRI_CONFIG||{};
 return c.SUPABASE_URL&&c.SUPABASE_ANON_KEY?c:null;
}
function supabaseHeaders(){
 const c=supabaseConfig();
 return {apikey:c.SUPABASE_ANON_KEY,Authorization:"Bearer "+c.SUPABASE_ANON_KEY,"Content-Type":"application/json"};
}
async function supabaseData(){
 const c=supabaseConfig();
 const table=encodeURIComponent(c.SUPABASE_TABLE||"portal_data");
 const resp=await fetch(`${c.SUPABASE_URL}/rest/v1/${table}?id=eq.1&select=data`,{headers:supabaseHeaders(),cache:"no-store"});
 if(!resp.ok)throw Error("Supabase "+resp.status);
 const rows=await resp.json();
 return rows[0]?.data||null;
}
async function supabaseSave(next){
 const c=supabaseConfig();
 const table=encodeURIComponent(c.SUPABASE_TABLE||"portal_data");
 const resp=await fetch(`${c.SUPABASE_URL}/rest/v1/${table}?id=eq.1`,{method:"PATCH",headers:{...supabaseHeaders(),Prefer:"return=minimal"},body:JSON.stringify({data:next,updated_at:new Date().toISOString()})});
 if(!resp.ok)throw Error("Supabase "+resp.status);
 return {rev:"supabase"};
}
async function api(name,obj){
 try{
  if(name==="data"&&supabaseConfig()){
   const remote=await supabaseData();
   return {rev:"supabase",data:remote&&Object.keys(remote).length?remote:null};
  }
  if(name==="save"&&supabaseConfig())return await supabaseSave(obj.data);
  const apiUrl=window.PURI_ASRI_CONFIG&&window.PURI_ASRI_CONFIG.API_URL;
  if(name==="data"&&apiUrl){
   const publicResp=await fetch(apiUrl+"?action=public",{cache:"no-store"});
   const publicResult=await publicResp.json();
   if(publicResult.ok)return {rev:"apps-script",data:publicResult.data};
  }
  const resp=await fetch("/api/"+name,obj?{method:"POST",headers:{"Content-Type":"application/json","X-Portal-Session":token},body:JSON.stringify(obj)}:{cache:"no-store"});
  if(!resp.ok)throw Error(String(resp.status));
  return resp.json();
 }catch(error){
  if(name==="data")return {rev:"local",data:readData("puri-asri-reference-data",defaults)};
  if(name==="login")return {token:"local-demo"};
  if(name==="check"||name==="logout")return {ok:true};
  if(name==="save"){writeData("puri-asri-reference-data",obj.data);return {rev:"local"};}
  throw error;
 }
}
function clearSession(){token="";sessionStorage.removeItem("pengurus")}
async function boot(){
 try{
  const result=await api("data");rev=result.rev;data=result.data||defaults;
 if(token)try{await api("check",{})}catch{clearSession()}
 }catch{data=defaults;offline=true;clearSession()}
 upgrade(data);expand(data);window.addEventListener("hashchange",route);route();
 if(offline)notify("Penyimpanan belum tersedia. Menampilkan contoh saja.");
}
async function commit(next,message,keep=true){
 if(saving||!token)return;
 saving=true;
 const y=scrollY;
 try{
 const result=await api("save",{rev,data:next});rev=result.rev;data=next;
 dialog.close();draw();window.scrollTo({top:keep?y:0,behavior:"instant"});notify(message);
 }catch(e){
 if(e.message==="401"){clearSession();dialog.close();draw();notify("Sesi berakhir. Masuk kembali.");return}
 const msg=e.message==="409"?"Data telah berubah di perangkat lain. Muat ulang sebelum menyimpan.":e.message==="413"?"Penyimpanan demo penuh. Kurangi ukuran berkas.":"Belum tersimpan. Periksa koneksi dan coba kembali.";
 if(dialog.open)$("#form-error").textContent=msg;else notify(msg)
 }finally{saving=false}
}
function announcement(){
 const a=data.announcements.find(a=>!sessionStorage.getItem("dismiss-"+a.id+"-"+a.body));
 return a?`<aside class="notice"><div class="wrap">${icon("bell",18)}<div><b>${p(a.title)}</b> <span>${p(a.body)}</span></div><button data-dismiss="${p(a.id)}" aria-label="Tutup pengumuman">${icon("close",19)}</button></div></aside>`:""
}
function shortcuts(){
 const links=pages.slice(1).filter(([r])=>visible(r));
 return links.length?`<nav class="wrap quick" aria-label="Akses cepat">${links.map(([r,n,i])=>`<a href="#/${r}"><span>${icon(i,22)}</span>${n}</a>`).join("")}</nav>`:""
}
function progress(a){
 return `${workDetails(a)}<div class="percent"><progress max="100" value="${Number(a.pct)}"></progress><b>${Number(a.pct)}%</b></div><div class="compare">${["before","after"].map((k,i)=>a[k]?`<figure><img class="zoomable" src="${imageUrl(a[k],false)}" alt="${i?"Sesudah":"Sebelum"}"><figcaption>${i?"Sesudah":"Sebelum"}</figcaption></figure>`:"").join("")}</div>`
}
function summary(){
 const r=computeLedger(data.transactions,freshFilters());
 const work=data.progres.filter(a=>data.settings.split||!/pemekaran/i.test(a.nama_urusan));
 return `<section class="wrap content-page">${pageTitle("Ringkasan Warga","Kondisi lingkungan dan kas berdasarkan data fiktif.")}
 ${visible("keuangan")&&sectionOn("transactions")?`<div class="money-grid">${moneyPanel("Saldo semua dana",r.balance,"total","wallet","Sejak awal pencatatan")}${moneyPanel("Pemasukan",r.incoming,"in","plus","Seluruh periode")}${moneyPanel("Pengeluaran",r.outgoing,"out","file","Seluruh periode")}</div>
 <div class="panel balances">${Object.entries(funds).map(([k,n])=>`<div>${n}<strong>${V(computeLedger(data.transactions,{fund:k}).balance)}</strong></div>`).join("")}</div>`:""}
 ${visible("informasi")?`<div class="rt-grid"><div class="panel"><h3>Progres lingkungan</h3>${work.map(a=>`<p>${p(a.nama_urusan)}</p><div class="percent"><progress max="100" value="${+a.pct}"></progress>${+a.pct}%</div>`).join("")||"<p>Belum ada pekerjaan.</p>"}</div>
 <div class="panel"><h3>Inventaris RT</h3><p>${data.inventaris.reduce((v,a)=>v+Number(a.jumlah),0)} unit dalam ${data.inventaris.length} jenis</p>${data.inventaris.map(a=>`<div class="pair">${p(a.nama)}<b>${fa(a.jumlah)}</b></div>`).join("")}</div></div>`:""}${shortcuts()}</section>`
}
function archive(){
 return `<section class="wrap content-page">${pageTitle("Arsip Warga","Dokumentasi kegiatan, laporan pertanggungjawaban, dan dokumen contoh.")}
 <div class="chips">${tabs(["Kegiatan","Acara","LPJ","Dokumen"].map(t=>[t,t]),archiveTab,"data-archive")}</div>
 ${yearPicker()}${archiveTab==="Acara"?pastEvents():archiveTab==="Kegiatan"?`<div class="activity-filter">${activityFilter(publicView,true)}</div><div id="results">${galleryResults()}</div>`:`<div class="rt-grid">${sortBy(data.docs,"tanggal").filter(a=>a.jenis===archiveTab&&yearOK(a.tanggal)).map(a=>`<article class="panel"><div class="tag">${icon("file",18)} ${ke(a.tanggal)}</div><h3>${p(a.title)}</h3><p class="pre">${p(a.body)}</p><button class="link" data-document="${p(a.id)}">${icon("download",18)} Unduh ${a.pdf?"PDF":"teks"}</button>${v3Actions("docs",a)}</article>`).join("")||"Belum ada dokumen."}</div>`}</section>`
}
const months=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
function periodControls(){
 let years=[...new Set([today(),filter.from,filter.to,...data.transactions.map(t=>t.tanggal)].filter(Boolean).map(d=>d.slice(0,4)))].sort().reverse();
 return `<div class="period"><label>Tahun<select id="year"><option value="">Semua tahun</option>${years.map(y=>`<option>${y}</option>`).join("")}</select></label><label>Bulan<select id="month"><option value="">Semua bulan</option>${months.map((m,i)=>`<option value="${String(i+1).padStart(2,'0')}">${m}</option>`).join("")}</select></label></div>`
}
function syncPeriod(){
 if(!$("#year"))return;
 $("#year").value=(filter.from||filter.to).slice(0,4);
 $("#month").value=filter.from&&filter.to&&filter.from.slice(0,7)===filter.to.slice(0,7)?filter.from.slice(5,7):"";
 animateMoney()
}
let span27=12;
function series27(entries,scope,count){
 const rows=computeLedger(entries,scope).rows;
 const end=(scope.to||rows[0]?.tanggal||scope.from||today()).slice(0,7);
 const bins=[];
 for(let i=count-1;i>=0;i--){
 const dt=new Date(+end.slice(0,4),+end.slice(5)-1-i,1);
 const key=dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0");
 if(key<"1900-01"||scope.from&&key<scope.from.slice(0,7))continue;
 bins.push({key,label:months[dt.getMonth()]+" "+key.slice(2,4),masuk:0,keluar:0})
 }
 const map=new Map(bins.map(a=>[a.key,a]));
 for(const row of rows){const a=map.get(row.tanggal.slice(0,7));if(a)a[row.jenis]+=row.jumlah}
 return bins
}
function chart(){
 const items=series27(data.transactions,filter,span27);
 const max=Math.max(1,...items.flatMap(a=>[a.masuk,a.keluar]));
 const bar=(v,key)=>v?`<i class="${key}" style="height:${v/max*100}%"></i>`:`<b class="${key}">Rp0</b>`;
 return `<section class="panel graph graph27" aria-label="Arus kas bulanan">
 <div class="table-title"><h2>Arus kas bulanan</h2><div class="range27" role="group" aria-label="Rentang grafik">${[3,6,12].map(n=>`<button type="button" data-range27="${n}" aria-pressed="${n===span27}">${n} bulan</button>`).join("")}</div></div>
 <div class="key27"><span>Pemasukan</span><span>Pengeluaran</span></div>
 <div class="strip27"><div class="plot27" style="--n:${items.length}">
 ${items.map((a,i)=>`<button type="button" data-month27="${a.key}" data-in27="${a.masuk}" data-out27="${a.keluar}" aria-pressed="${i===items.length-1}" aria-label="${a.label}, pemasukan ${V(a.masuk)}, pengeluaran ${V(a.keluar)}, selisih ${V(a.masuk-a.keluar)}"><span>${bar(a.masuk,"credit27")}${bar(a.keluar,"debit27")}</span>${a.label}</button>`).join("")}
 </div></div><div class="tip27" role="tooltip" hidden></div>
 <p>${items.length<span27?"Rentang mengikuti filter tanggal. ":""}${items.length>1?items[0].label+" – "+items.at(-1).label+" · ":""}Pilih bulan untuk melihat rincian kas.</p></section>`
}
function show27(b){
 const graph=b.closest(".graph27"),tip=$(".tip27",graph);
 graph.querySelectorAll("[data-month27]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
 const income=+b.dataset.in27,expense=+b.dataset.out27,k=b.dataset.month27;
 tip.innerHTML=`<strong>${months[+k.slice(5)-1]} ${k.slice(0,4)}</strong>${[income,expense,income-expense].map((n,i)=>`<div>${["Pemasukan","Pengeluaran","Selisih kas"][i]}<b>${V(n)}</b></div>`).join("")}`;
 tip.hidden=false;
 const x=b.getBoundingClientRect(),g=graph.getBoundingClientRect();
 tip.style.left=Math.max(5,Math.min(g.width-tip.offsetWidth-7,x.left+x.width/2-g.left-tip.offsetWidth/2))+"px";
 tip.style.top=x.top-g.top-10+"px"
}
function hide27(){const tip=$(".tip27");if(tip)tip.hidden=true}
app.addEventListener("pointerover",e=>{const b=e.target.closest("[data-month27]");if(b&&e.pointerType==="mouse")show27(b)});
app.addEventListener("pointerout",e=>{const b=e.target.closest("[data-month27]");if(b&&e.pointerType==="mouse"&&!b.contains(e.relatedTarget))hide27()});
app.addEventListener("focusin",e=>{if(e.target.matches("[data-month27]"))show27(e.target)});
app.addEventListener("focusout",e=>{if(e.target.matches("[data-month27]"))hide27()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-month27]");if(b)show27(b);else hide27()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")hide27()});
document.addEventListener("scroll",e=>{if(e.target.matches?.(".strip27"))hide27()},true);
function duesReport(){
 const months=[['01','Jan'],['02','Feb'],['03','Mar'],['04','Apr'],['05','Mei'],['06','Jun'],['07','Jul'],['08','Agu'],['09','Sep'],['10','Okt'],['11','Nov'],['12','Des']];
 const houses=['A-01','A-02','A-03','A-04','A-05','B-01','B-02','B-03','B-04','B-05'];
 const paid=(house,mm)=>{const n=(house.charCodeAt(0)+parseInt(house.slice(2))+parseInt(mm))%5;return n!==0&&!(house==='B-05'&&+mm>9)};
 const rows=houses.map((house,i)=>{const vals=months.map(([mm])=>paid(house,mm));const total=vals.filter(Boolean).length*(+data.settings.fee||25000);const paidCount=vals.filter(Boolean).length,totalMonths=vals.length;const status=paidCount===totalMonths?'Lunas':paidCount?'Sebagian':'Belum';return {house,vals,total,status,paidCount,totalMonths}});
 return `<section class="panel dues"><div class="subhead"><div><h3>Rekap iuran warga</h3><p>Contoh data per rumah/blok. Nama warga tidak ditampilkan.</p></div><span class="tag">${rows.length} rumah contoh</span></div>${editMode()?`<div class="dues-admin-tools"><a class="btn green" href="#/admin/dues">Kelola iuran: tambah / edit / hapus</a></div>`:""}<div class="dues-months">${months.map(([,m])=>`<button type="button" class="chip" data-dues-month="${m}">${m}</button>`).join('')}<button type="button" class="chip active" data-dues-month="all">Semua</button></div><div class="table-box dues-table"><table data-dues-fee="${+data.settings.fee||25000}"><thead><tr><th>No</th><th>Rumah / Blok</th>${months.map(([,m])=>`<th>${m}</th>`).join('')}<th>Total</th><th>Status</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${i+1}</td><td><strong>${r.house}</strong></td>${r.vals.map(v=>`<td><span class="dues-dot ${v?'paid':'unpaid'}">${v?'✓':'—'}</span></td>`).join('')}<td><strong>${V(r.total)}</strong></td><td><span class="status-pill ${r.status.toLowerCase()}">${r.status} ${r.paidCount}/${r.totalMonths}</span></td></tr>`).join('')}</tbody></table></div><p class="hint">Iuran per rumah ${V(data.settings.fee)} per bulan · Data ini fiktif untuk contoh tampilan.</p></section>`;
}
const sections={agenda:"Agenda",layanan:"Layanan warga",
 activities:"Kegiatan",transactions:"Transaksi kas",dues:"Iuran",banners:"Banner",announcements:"Pengumuman",program:"Program RT",rapat:"Hasil rapat",progres:"Progres warga",inventaris:"Inventaris",pemekaran:"Pemekaran RT",docs:"Dokumen & LPJ",contacts:"Kontak pengurus",settings:"Pengaturan"
};
const fields={agenda:["title|Nama agenda","tanggal|Tanggal|date","time|Jam WIB|time","place|Lokasi"],layanan:["group|Kelompok layanan","title|Nama layanan","body|Keterangan|textarea","detail|Jadwal atau nomor telepon"],
 banners:["title|Judul","body|Deskripsi|textarea","image|Gambar|picture"],
 announcements:["title|Judul","body|Isi pengumuman|textarea"],
 dues:["title|Blok","period|Periode|month","jumlah|Jumlah diterima (Rp)|money"],
 program:["program|Nama program","bidang|Bidang","uraian|Uraian|textarea","status|Status"],
 rapat:["judul|Judul rapat","tanggal|Tanggal|date","kategori|Kategori","ringkasan|Ringkasan|textarea","dampak|Keputusan|textarea"],
 progres:["nama_urusan|Nama pekerjaan","pct|Penyelesaian (%)|number","progres_terakhir|Progres terakhir|textarea","rencana_lanjutan|Tindak lanjut","before|Foto sebelum|photo","after|Foto sesudah|photo"],
 inventaris:["nama|Nama barang","jumlah|Jumlah unit|number","kategori|Kategori","kondisi|Kondisi"],
 pemekaran:["title|Judul","status|Status","body|Rincian|textarea"],
 docs:["title|Judul","jenis|Jenis|doc","tanggal|Tanggal|date","body|Isi dokumen|textarea","pdf|Lampiran PDF|pdf"],
 contacts:["title|Jabatan","contact|Kontak contoh"],
 settings:["name|Nama komplek","rt|RT / RW","fee|Iuran per bulan (Rp)|money","color|Warna utama|color","logo|Logo|logo"]
};
function recordTitle(k,a){if(k==="rapat")return "Rapat ke-"+a.rapat+" · "+a.judul;return a.title||a.uraian&&k==="transactions"&&a.uraian||a.program||a.judul||a.nama_urusan||a.nama||"Data"}
function admin(){
 if(!token)return `<section class="wrap content-page login"><form id="login" method="post" class="panel"><img src="${safePic(data.settings.logo)}" width="62" alt=""><h1>Masuk Admin</h1><p>Khusus pengurus ${p(slug)}. Gunakan akun demo.</p><label>ID Admin<input required name="adminId" autocomplete="username" autocapitalize="none" maxlength="80"></label><label>Kata sandi<input required name="password" type="password" autocomplete="current-password" maxlength="128"></label><div class="error" role="alert"></div><button class="btn green">${icon("lock",18)} Masuk</button><a href="#/beranda" class="link">Kembali ke beranda</a></form></section>`;
 const k=Object.hasOwn(sections,S.id)?S.id:"activities";
 return `<section class="wrap content-page dashboard"><div class="subhead"><h1>Panel Admin <span class="demo">Demo</span></h1><button data-logout class="btn line">${icon("logout",18)}Keluar</button></div>
 <p class="muted">Data fiktif saja. Perubahan tersimpan di server demo dan berlaku untuk seluruh pengunjung V2.</p>
 <div class="admin-layout"><label class="admin-picker">Bagian<select id="section">${options(sections,k)}</select></label>
 <nav class="side">${Object.entries(sections).map(([id,name])=>`<a href="#/admin/${id}" class="${id===k?'chosen':''}">${icon(({agenda:"calendar",layanan:"phone",activities:"calendar",transactions:"wallet",dues:"chart",banners:"image",announcements:"bell",program:"book",rapat:"users",progres:"trend",inventaris:"box",pemekaran:"map",docs:"archive",contacts:"phone",settings:"settings"})[id],17)} ${name}</a>`).join("")}</nav>
 <div class="work">${k==="activities"?manageActivities():k==="transactions"?finance(true):k==="settings"?settingsPage():manageOther(k)}</div></div>
 <div class="footnote">${icon("notice",20)}<p>Google Sheets belum terhubung. Akses produksi dan sinkronisasi Google Sheets memerlukan persetujuan dan konfigurasi terpisah.</p></div></section>`
}
function manageOther(k){
 return `<div class="subhead"><h2>${sections[k]}</h2><button class="btn green" data-add="${k}">${icon("plus",19)}Tambah</button></div>
 ${k==="rapat"?"<p>Tambah satu agenda per entri. Gunakan nomor dan tanggal yang sama untuk mengelompokkan beberapa topik dalam satu rapat.</p>":""}
 ${k==="dues"?"<p>Rekap per blok untuk pengecekan. Catat penerimaan kas di Transaksi kas.</p>":""}
 ${k==="pemekaran"?`<p>Menu ${data.settings.split?"aktif":"disembunyikan"}. Atur melalui <a class="link" href="#/admin/settings">Pengaturan</a>.</p>`:""}
 <ul class="table-box manage">${data[k].map(a=>`<li>${a.image?`<span class="thumb"><img src="${imageUrl(a.image)}" alt=""></span>`:""}<div class="post-detail"><strong>${p(recordTitle(k,a))}</strong><p>${p([a.tanggal&&ke(a.tanggal),a.time,a.place,a.detail,a.jenis,a.period,a.contact,a.status,a.kondisi,k==="dues"?V(a.jumlah):a.jumlah,a.body?.slice(0,90)].filter(Boolean).join(" · "))}</p></div>${editButtons(k,a.id,recordTitle(k,a))}</li>`).join("")||"<li>Belum ada data.</li>"}</ul>`
}
function settingsPage(){
 return `<section class="panel"><h2>Identitas & menu</h2><p>${p(slug)} · ${p(data.settings.rt)} · ${V(data.settings.fee)} per bulan</p><p>Menu aktif: ${pages.filter(([k])=>visible(k)).map(a=>a[1]).join(", ")}.</p><p>Pemekaran RT ${data.settings.split?"aktif":"disembunyikan"}.</p><button class="btn green" data-add="settings">${icon("settings",18)}Edit pengaturan</button></section>`
}
function inputFor(def,a){
 const [k,label,type="text"]=def.split("|"),v=a[k]??(type==="date"?today():"");
 if(type==="pick")return pickLink(k,label,v);if(type==="textarea")return `<label>${label}<textarea name="${k}" required rows="4" maxlength="8000">${p(v)}</textarea></label>`;
 if(type==="doc")return `<label>Jenis<select name="jenis">${options({LPJ:"LPJ",Dokumen:"Dokumen"},v)}</select></label>`;
 if(["picture","photo","pdf","logo"].includes(type)){
 const file=type==="pdf";
 return `<fieldset><legend>${label}</legend>${file||type==="logo"?"":`<select aria-label="${label}" name="${k}">${options({...type==="photo"?{"":"Tanpa foto"}:{},...String(v).startsWith("data:")?{keep:"Pertahankan foto"}:{},komplek:"Jalan komplek",...pictures},String(v).startsWith("data:")?"keep":v)}</select>`}
 <label>${file?"PDF opsional, maks. 1 MB":"Unggah gambar opsional, maks. 3 MB"}<input type="file" name="file_${k}" accept="${file?"application/pdf":"image/png,image/jpeg,image/webp"}"></label>${v&&(file||type==="logo")?`<label class="tick"><input type="checkbox" name="clear_${k}">${file?"Hapus lampiran":"Pakai logo awal"}</label>`:""}</fieldset>`
 }
 return `<label>${label}<input name="${k}" type="${["money","amount"].includes(type)?"text":type}" value="${p(v)}" required maxlength="150" ${type==="money"?'inputmode="numeric"':type==="number"?`min="0" max="${k==="pct"?100:100000}"`:""}></label>`
}
function encode(file){
 return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error("Gagal membaca berkas."));r.readAsDataURL(file)})
}
async function media(file,pdf=false){
 if(file.size>(pdf?1:3)*1024*1024)throw Error("Berkas terlalu besar.");
 if(pdf){
 if(file.type!=="application/pdf"||await file.slice(0,5).text()!=="%PDF-")throw Error("Pilih berkas PDF.");
 return encode(file)
 }
 if(!["image/jpeg","image/png","image/webp"].includes(file.type))throw Error("Pilih gambar PNG, JPEG, atau WebP.");
 const img=await createImageBitmap(file),c=document.createElement("canvas"),ratio=Math.min(1,1440/Math.max(img.width,img.height));
 c.width=Math.max(1,img.width*ratio);c.height=Math.max(1,img.height*ratio);c.getContext("2d").drawImage(img,0,0,c.width,c.height);img.close();
 return c.toDataURL("image/webp",.82)
}
function extraEditor(k,id){
 const config=k==="settings",a=config?data.settings:data[k].find(t=>t.id===id)||{};
 let html=fields[k].map(d=>inputFor(d,a)).join("");
 if(config)html+=visibilityFields();
 if(config)html+=`<fieldset><legend>Tampilkan menu</legend>${pages.slice(1).map(([r,n])=>`<label class="tick"><input name="${r}" type="checkbox" ${visible(r)?"checked":""}>${n}</label>`).join("")}<label class="tick"><input name="split" type="checkbox" ${a.split?"checked":""}>Pemekaran RT di Informasi RT</label></fieldset>`;
 const form=baseModal((id||config?"Edit ":"Tambah ")+sections[k],html,"Simpan");
 form.onsubmit=async e=>{
 e.preventDefault();const values=new FormData(form),item={};
 try{
 for(const def of fields[k]){
 const [name,label,type]=def.split("|"),v=String(values.get(name)||"").trim();
 const file=values.get("file_"+name);
 if(file){item[name]=file.size?await media(file,type==="pdf"):values.has("clear_"+name)?name==="logo"?"assets/logo.webp":"":values.has(name)&&v!=="keep"?v:a[name]||"";continue}
 if(type==="pick"){item[name]=v;continue}if(!v)throw Error("Lengkapi "+label+".");
 if(type==="amount"){item[name]=v==="0"?0:parseAmount(v);if(v!=="0"&&!item[name])throw Error("Periksa nominal "+label);continue}item[name]=type==="money"?parseAmount(v):type==="number"?Number(v):v;
 if(type==="money"&&!item[name])throw Error("Nominal harus berupa rupiah bulat positif.");
 }
 if(config){
 item.hiddenSections=Object.keys(sectionNames).filter(k=>!values.has("show-section-"+k));
 item.hiddenRecords=Object.keys(sectionNames).filter(k=>!["transactions","dues"].includes(k)).flatMap(k=>(data[k]||[]).filter(a=>!values.has("show-record-"+k+"-"+a.id)).map(a=>k+":"+a.id));
 item.hidden=pages.slice(1).filter(([r])=>!values.has(r)).map(([r])=>r);item.split=values.has("split");
 return commit({...data,settings:item},"Pengaturan disimpan.")
 }
 validatePlus(k,item);item.id=id||crypto.randomUUID();
 if(k==="progres")item.status=item.pct===100?"Selesai":"Proses";
 if(k==="dues"&&data.dues.some(x=>x.id!==id&&x.period===item.period&&x.title.toLowerCase()===item.title.toLowerCase()))throw Error("Rekap blok dan bulan ini sudah ada. Edit entri sebelumnya.");
 await commit({...data,[k]:id?data[k].map(x=>x.id===id?item:x):[item,...data[k]]},"Data disimpan.");
 }catch(e){$("#form-error").textContent=e.message}
 }
}
function attachPreview(form){
 const submit=$('[type="submit"]',form);
 submit.textContent="Terbitkan";
 submit.insertAdjacentHTML("beforebegin",`<button type="button" class="btn line" id="preview">Pratinjau</button>`);
 $("#preview").onclick=()=>{
 if(!form.reportValidity())return;
 const a=Object.fromEntries(new FormData(form));
 const preview=document.createElement("dialog");preview.className="article-preview";
 preview.innerHTML=`<div class="modal-head"><b>Pratinjau artikel</b><button aria-label="Tutup pratinjau">${icon("close")}</button></div><article class="form-body">${badge(a)}<h2>${p(a.title)}</h2>${meta(a,true)}${album({...a,photos:form.photos})}<p class="pre">${p(a.body)}</p></article>`;
 document.body.append(preview);$("button",preview).onclick=()=>preview.close();preview.onclose=()=>preview.remove();preview.showModal()
 }
}

const reduced=matchMedia("(prefers-reduced-motion: reduce)");
function animateMoney(){
 if(reduced.matches)return;
 document.querySelectorAll(".money strong").forEach(el=>{
 const full=el.textContent,n=Number(full.replace(/[^\d-]/g,"")),start=performance.now();
 function frame(t){if(!el.isConnected)return;const x=Math.min(1,Math.max(0,(t-start)/390));el.textContent=x===1?full:V(n*(1-(1-x)**3));if(x<1)requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
 })
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("reveal");observer.unobserve(e.target)}}));
function polish(){refreshPlus();themeButton();resetSlides();
 document.querySelectorAll(".activity-card,.panel").forEach(el=>observer.observe(el));
 if($("#year"))syncPeriod();else animateMoney();
 document.querySelectorAll(".zoomable").forEach(el=>{el.tabIndex=0;el.role="button"});
}
window.addEventListener("scroll",()=>document.body.classList.toggle("scrolled",scrollY>12),{passive:true});
document.addEventListener("keydown",e=>{if(e.target.matches(".zoomable")&&["Enter"," "].includes(e.key)){e.preventDefault();e.target.click()}});
app.addEventListener("submit",async e=>{
 if(!e.target.matches("form#login"))return;
 e.preventDefault();const f=e.target;
 const b=$("button",f);b.disabled=true;
 try{
 const fields=new FormData(f);
 const result=await api("login",{id:fields.get("adminId").trim(),password:fields.get("password")});
 token=result.token;sessionStorage.setItem("pengurus",token);draw()
 }catch(err){$(".error",f).textContent=err.message==="429"?"Terlalu banyak percobaan. Tunggu 5 menit.":err.message==="403"?"Buka V2 dengan akun ChatGPT yang punya akses, lalu coba lagi.":err.message==="401"?"ID atau kata sandi salah.":"Login belum tersedia. Periksa koneksi server."}
 finally{b.disabled=false}
});
app.addEventListener("change",e=>{
 const id=e.target.id;
 if(id==="section")location.hash="/admin/"+e.target.value;
 if(id==="year"||id==="month"){
 const y=$("#year").value||(id==="month"?$("#year").options[1].value:""),m=$("#month").value;
 const fields=$("#dates").elements;
 fields.from.value=y?y+"-"+(m||"01")+"-01":"";
 fields.to.value=y?y+"-"+(m||"12")+"-"+new Date(+y,Number(m||12),0).getDate():"";
 runFilters()
 }
});
app.addEventListener("click",async e=>{
 const el=e.target.closest("button,a,img");if(!el)return;
 const d=el.dataset;
 if(d.duesMonth){
  const buttons=[...document.querySelectorAll('[data-dues-month]')], monthButtons=buttons.filter(x=>x.dataset.duesMonth!=='all'), allBtn=buttons.find(x=>x.dataset.duesMonth==='all');
  if(d.duesMonth==='all'){const turnOn=!monthButtons.every(x=>x.classList.contains('active'));monthButtons.forEach(x=>x.classList.toggle('active',turnOn));}
  else {el.classList.toggle('active');}
  const active=monthButtons.filter(x=>x.classList.contains('active')).map(x=>x.dataset.duesMonth); allBtn?.classList.toggle('active',active.length===monthButtons.length);
  const table=document.querySelector('.dues-table table');
  if(table){const months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];const fee=+(table.dataset.duesFee||25000);table.querySelectorAll('tbody tr').forEach(tr=>{let count=0;months.forEach((m,i)=>{const cell=tr.cells[i+2],on=active.includes(m),paid=cell?.querySelector('.paid');if(cell){cell.style.opacity=on?'1':'0.22';if(on&&paid)count++;}});const total=tr.cells[14],status=tr.cells[15];if(total)total.innerHTML=`<strong>${V(count*fee)}</strong>`;if(status){const denom=active.length,label=count===denom&&denom>0?'Lunas':count?'Sebagian':'Belum';status.innerHTML=`<span class="status-pill ${label.toLowerCase()}">${label} ${count}/${denom}</span>`;}});}
 }
 if(d.archive){location.hash="/arsip/"+d.archive;archiveTab=d.archive;draw()}
 if(el.getAttribute("href")==="#/arsip"){archiveTab="Kegiatan";if(S.route==="arsip")draw()}
 if(d.dismiss){
 const a=data.announcements.find(x=>x.id===d.dismiss);sessionStorage.setItem("dismiss-"+a.id+"-"+a.body,"1");el.closest(".notice").remove()
 }
 if(d.logout!==undefined){
 const request=api("logout",{});clearSession();draw();try{await request}catch{notify("Sesi lokal ditutup. Sesi server kedaluwarsa dalam satu jam.")}
 }
 if(d.range27){
 span27=+d.range27;
 el.closest(".graph27").outerHTML=chart();
 $('.range27 [aria-pressed="true"]').focus({preventScroll:true});
 }
 if(d.document){
 const a=data.docs.find(x=>x.id===d.document),link=document.createElement("a");
 const pdf=a.pdf?.startsWith("data:application/pdf;base64,");
 link.href=pdf?a.pdf:URL.createObjectURL(new Blob(["DOKUMEN FIKTIF\n"+a.title+"\n"+a.tanggal+"\n\n"+a.body],{type:"text/plain"}));
 link.download=a.title+(pdf?".pdf":".txt");link.click();if(!pdf)setTimeout(()=>URL.revokeObjectURL(link.href),5000)
 }
 if(el.matches(".zoomable:not(.album-img)")){
 dialog.className="zoom";dialog.innerHTML=`<button data-action="cancel" aria-label="Tutup gambar">${icon("close",26)}</button><img id="dialog-title" alt="${p(el.alt)}">`;
 $("img",dialog).src=el.src;dialog.showModal()
 }
});
