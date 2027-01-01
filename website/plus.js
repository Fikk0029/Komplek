"use strict";
const more={events:"Acara khusus",polls:"Hasil polling",shops:"UMKM warga",rules:"AD / ART",places:"Peta fasilitas"};
Object.assign(sections,more);Object.assign(rtSections,more);
Object.assign(fields,{
 events:["title|Nama acara","tanggal|Tanggal mulai|date","time|Jam mulai WIB|time","end|Tanggal terakhir|date","place|Lokasi","image|Banner|picture","body|Susunan acara|textarea","goal|Target dana (Rp)|money","raised|Dana terkumpul (Rp)|amount","spent|Pengeluaran (Rp)|amount","notes|Catatan pengeluaran dan LPJ|textarea","story|Dokumentasi kegiatan|pick","report|Lampiran LPJ|pick"],
 polls:["title|Pertanyaan","tanggal|Tanggal rekap|date","body|Satu pilihan per baris, contoh Taman = 25|textarea"],
 shops:["title|Nama usaha","group|Jenis usaha","body|Produk dan jam buka|textarea","place|Lokasi atau cara pesan","image|Gambar|picture"],
 rules:["title|Judul ketentuan","group|Bab","body|Isi|textarea"],
 places:["title|Nama fasilitas","body|Keterangan lokasi|textarea","x|Posisi dari kiri (%)|number","y|Posisi dari atas (%)|number"]
});
fields.dues.push("units|Jumlah rumah wajib iuran|number","rate|Tarif per rumah (Rp)|money");
fields.progres.push("start|Mulai|date","end|Target selesai|date","budget|Anggaran (Rp)|amount","cost|Realisasi (Rp)|amount","log|Riwayat pekerjaan|textarea");
function yearDemo28(d){
 if(d.fullYear28)return;
 const samples=[
 [43,41,420,250,175,780,"Perbaikan saluran air",0],
 [42,44,450,300,200,450,"Pembelian lampu jalan",500],
 [46,45,490,350,315,1250,"Paket berbagi Ramadan",0],
 [39,43,410,200,150,650,"Perawatan taman",0],
 [44,45,470,275,190,920,"Pengecatan pos keamanan",600],
 [45,42,460,325,250,560,"Servis pompa air",0],
 [47,46,510,400,300,1150,"Penambalan jalan lingkungan",0],
 [48,47,520,650,580,2100,"Perayaan kemerdekaan",500],
 [40,45,450,300,180,750,"Pengadaan tempat sampah",0],
 [40,42],[43,41]
 ];
 samples.forEach(([a,b,social,club,gear,cost,name,aid],i)=>{
 const period="2026-"+String(i+1).padStart(2,"0"),month=month26[i];
 const old=d.transactions.filter(t=>t.tanggal.startsWith(period));
 const hasDues=d.dues.some(t=>t.period===period);
 const add=(day,dana,jenis,uraian,amount)=>d.transactions.push({id:"demo28-"+period+"-"+day,tanggal:period+"-"+day,dana,jenis,uraian,jumlah:amount*1000});
 if(i<9&&!old.length&&!hasDues){
 add("01","kas","masuk","Iuran lingkungan "+month,(a+b)*25);
 add("04","kematian","masuk","Iuran dana kematian "+month,social);
 add("07","komunitas","masuk","Kontribusi olahraga "+month,club);
 add("10","kas","keluar","Kebersihan dan pengangkutan sampah",550);
 add("15","kas","keluar",name,cost);
 add("19","komunitas","keluar","Perlengkapan olahraga "+month,gear);
 if(aid)add("22","kematian","keluar","Santunan duka",aid);
 }else if(i<9||hasDues||!old.some(t=>t.uraian==="Iuran lingkungan "+month&&t.jumlah===(a+b)*25000))return;
 [a,b].forEach((paid,j)=>d.dues.push({id:"demo28-"+period+"-"+j,title:j?"Blok B":"Blok A",period,units:50,rate:25000,jumlah:paid*25000}))
 });
 d.fullYear28=true
}
function expand(d){expandBase(d);yearDemo28(d)}
function expandBase(d){
 seedMeetings(d);if(d.v22)return;
 d.v22=true;
 d.agenda=d.agenda.filter(a=>!(a.id==="ag25"&&a.title==="Natal bersama"&&a.tanggal==="2026-12-25"&&a.time==="16:00"&&a.place==="Balai Warga"||a.id==="ag31"&&a.title==="Malam keakraban"&&a.tanggal==="2026-12-31"&&a.time==="19:00"&&a.place==="Lapangan Utama"));
 d.dues.forEach(a=>{a.units=50;a.rate=d.settings.fee});
 d.progres.forEach(a=>Object.assign(a,{start:"2026-11-01",end:"2026-12-31",budget:3000000,cost:Math.round(a.pct*25000),log:"November · Pembahasan bersama pengurus\nDesember · "+a.progres_terakhir}));
 d.events=[
 ["natal","Natal bersama","12-25","16:00","Balai Warga","fest0","natal26",2500000,1900000,800000,"16.00 · Sambutan\n16.30 · Berbagi bingkisan\n17.30 · Ramah tamah","Bingkisan dan dekorasi. LPJ menyusul."],
 ["baru","Malam Tahun Baru 2027","12-31","19:00","Lapangan Utama","fest3","tahun27",4000000,3000000,1200000,"19.00 · Bazar makanan\n20.00 · Pentas seni\n23.45 · Hitung mundur","Sewa panggung. LPJ menyusul."],
 ["bakti","Kerja bakti taman","12-13","07:00","Taman Blok A","taman","kebun",300000,300000,275000,"07.00 · Bersih taman\n09.00 · Evaluasi","Sapu dan sekop Rp175.000, sarung tangan Rp100.000. Sisa Rp25.000."]
 ].map(([id,title,date,time,place,image,story,goal,raised,spent,body,notes])=>({id,title,tanggal:"2026-"+date,end:"2026-"+date,time,place,image,story,goal,raised,spent,body,notes,report:id==="bakti"?"d1":""}));
 d.polls=[{id:"p22",title:"Fasilitas mana yang perlu dibenahi lebih dulu?",tanggal:"2026-12-15",body:"Lampu jalan = 44\nTaman = 28\nLapangan = 8"}];
 d.shops=[{id:"s22",group:"Kuliner",title:"Dapur Kenanga",body:"Nasi kotak dan jajanan pasar. Senin–Sabtu, 07.00–15.00.",place:"Kios taman · Pesan di tempat",image:"bazar"},{id:"s23",group:"Tanaman",title:"Kebun Seruni",body:"Bibit, pot dan media tanam. Minggu, 08.00–12.00.",place:"Bazar lapangan",image:"taman"}];
 d.rules=[{id:"r22",title:"Pemakaian fasilitas bersama",group:"ART · Bab I",body:"Koordinasikan jadwal penggunaan dengan pengurus. Kembalikan inventaris dalam keadaan bersih."},{id:"r23",title:"Tujuan organisasi",group:"AD · Bab I",body:"Menjaga lingkungan yang aman dan mendukung gotong royong antarwarga."}];
 d.places=[["Gerbang utama","Di ujung selatan jalan utama",50,88],["Balai Warga","Sebelah barat taman",23,24],["Taman Blok A","Utara lapangan",76,24],["Lapangan Utama","Sisi timur jalan utama",76,72],["Pos keamanan","Dekat gerbang",25,72]].map(([title,body,x,y],i)=>({id:"f"+i,title,body,x,y}));
}
function pickLink(k,label,v){
 const entries=k==="story"?data.activities:data.docs.filter(x=>k==="minutes"||x.jenis==="LPJ");
 return `<label>${label}<select name="${k}"><option value="">Belum ada</option>${entries.map(x=>`<option value="${p(x.id)}" ${x.id===v?"selected":""}>${p(x.title)}</option>`).join("")}</select></label>`
}
function votes(a){return a.body.trim().split(/\n/).map(line=>{const m=line.match(/^([^=]+?)\s*=\s*(\d{1,7})\s*$/);if(!m||!m[1].trim())throw Error("Gunakan format pilihan = jumlah suara.");return [m[1].trim(),+m[2]]})}
function validatePlus(k,a){
 if(k==="rapat"&&a.rapat<1)throw Error("Nomor rapat minimal 1.");
 if(a.end&&a.end<(a.start||a.tanggal))throw Error("Tanggal akhir mendahului tanggal mulai.");
 if(k==="polls"&&votes(a).length<2)throw Error("Isi setidaknya dua pilihan.");
 if(k==="places"&&Math.max(a.x,a.y)>100)throw Error("Posisi maksimal 100%.");
 if(k==="dues"&&(!a.units||!Number.isSafeInteger(a.units*a.rate)))throw Error("Periksa jumlah rumah dan tarif.");
}
const fillBar=(v,total)=>`<div class="percent"><progress max="100" value="${total?Math.min(100,v/total*100):0}"></progress><b>${total?Math.round(v*1000/total)/10+"%":"—"}</b></div>`;
function targets(rows){
 return [...new Set(rows.map(a=>a.period))].sort().reverse().map(m=>{
 const group=rows.filter(a=>a.period===m),target=group.reduce((n,a)=>n+a.units*a.rate,0),paid=group.reduce((n,a)=>n+a.jumlah,0);
 return `<div class="tile22"><strong>${p(m)} · ${V(paid)} dari ${V(target)}</strong>${fillBar(paid,target)}<small>Target ${group.reduce((n,a)=>n+a.units,0)} rumah · ${paid>target?"Lebih":"Sisa"} ${V(Math.abs(target-paid))}</small></div>`
 }).join("")
}
function workDetails(a){return `<div class="tile22">${shortDate(a.start)} – ${shortDate(a.end)}<p>Biaya ${V(a.cost)} dari ${V(a.budget)}</p>${fillBar(a.cost,a.budget)}<details><summary>Riwayat pekerjaan</summary><p class="pre">${p(a.log)}</p></details></div><strong>Progres pekerjaan</strong>`}
const startOf=a=>Date.parse(a.tanggal+"T"+a.time+":00+07:00");
const statusOf=a=>a.end<today()?"Selesai":startOf(a)>Date.now()?"Mendatang":"Berlangsung";
const eventList=()=>[...data.events].sort((a,b)=>startOf(a)-startOf(b));
const additional={
 events:a=>[statusOf(a),a.title,shortDate(a.tanggal)+" · "+a.time+" WIB",a.place],
 polls:a=>["Rekap pengurus",a.title,shortDate(a.tanggal),"Hasil polling fiktif"],
 shops:a=>[a.group,a.title,a.body,a.place],rules:a=>[a.group,a.title,a.body,"Dokumen contoh"],
 places:a=>["Fasilitas "+(data.places.indexOf(a)+1),a.title,a.body,"Denah ilustratif"]
};
function extras(k,a){
 if(k==="shops")return `<img class="shop22 zoomable" src="${imageUrl(a.image,false)}" alt="${p(a.title)}">`;
 if(k==="events")return `<a class="btn green" href="#/acara/${p(a.id)}">Detail acara →</a>`;
 if(k==="polls"){const rows=votes(a),total=rows.reduce((n,r)=>n+r[1],0);return rows.map(([label,v])=>`<p>${p(label)} · ${v} suara</p>${fillBar(v,total)}`).join("")+`<strong>Total ${total} suara</strong>`}
 return ""
}
const officialMapDownload22="assets/peta-lokasi.pdf";
function plan22(){return `<div class="official-map22"><div class="official-map-head"><div><strong>Peta lokasi resmi Puri Asri 3</strong><small>Referensi lokasi yang sama · diperbarui 2026</small></div><a class="btn line" href="${officialMapDownload22}" target="_blank" rel="noopener">Unduh peta PDF</a></div><div class="official-map-frame"><img class="official-map-image22" src="assets/peta-lokasi.webp" alt="Peta lokasi resmi Puri Asri 3" loading="lazy"></div><p class="map-note">Peta resmi sudah disimpan di portal agar dapat tampil langsung tanpa bergantung pada Google Drive.</p></div><div class="facility-list22"><h3>Fasilitas yang ditampilkan di portal</h3>${data.places.map((a,i)=>`<button data-pin="${p(a.id)}"><span>${i+1}</span><span><b>${p(a.title)}</b><small>${p(a.body)}</small></span></button>`).join("")}<p id="pinText" aria-live="polite">Pilih fasilitas untuk melihat keterangannya.</p></div>`}

function toolsBar(){return `<div class="wrap bar22"><button data-find>${icon("search",18)} Cari di portal</button><button data-tour>Panduan</button><button data-install>Pasang di HP</button></div>`}
function countdown(a){
 const n=Math.ceil((startOf(a)-Date.now())/60000);
 return n<=0?statusOf(a):[Math.floor(n/1440)+" hari",Math.floor(n%1440/60)+" jam",n%60+" menit"].join(" ")
}
function featured(){
 if(!visible("informasi"))return "";
 const live=eventList().filter(a=>a.end>=today());
 return `<section class="wrap feature22">${live.slice(0,2).map(a=>`<a href="#/acara/${p(a.id)}"><img src="${imageUrl(a.image,false)}" alt=""><div><small>${shortDate(a.tanggal)} · ${p(a.time)} WIB</small><h3>${p(a.title)}</h3><strong data-clock="${p(a.id)}">${countdown(a)}</strong></div></a>`).join("")}</section><div class="wrap smart22"><a href="#/informasi/rapat">Timeline rapat →</a><a href="#/informasi/${live.length?"events":"places"}">${live.length?"Semua acara":"Peta fasilitas"} →</a><a href="#/informasi/shops">UMKM →</a></div>`
}
function eventView(){
 const a=data.events.find(x=>x.id===S.id);if(!a||!visible("informasi"))return missing();
 const story=data.activities.find(x=>x.id===a.story),report=data.docs.find(x=>x.id===a.report&&x.jenis==="LPJ");
 return `<section class="wrap content-page"><a class="link" href="#/informasi/events">← Semua acara</a>${pageTitle(p(a.title),p(shortDate(a.tanggal)+" · "+a.time+" WIB · "+a.place))}<p class="tag">${statusOf(a)} · Hingga ${shortDate(a.end)} · Data fiktif</p><div class="rt-grid"><article class="panel"><img class="shop22 zoomable" src="${imageUrl(a.image,false)}" alt="${p(a.title)}"><h3>Susunan acara</h3><p class="pre">${p(a.body)}</p></article><article class="panel"><h3>Dana acara</h3><p>${V(a.raised)} dari ${V(a.goal)}</p>${fillBar(a.raised,a.goal)}<p>Pengeluaran · ${V(a.spent)}</p><h3>Sisa dana ${V(a.raised-a.spent)}</h3><small>Rekap terpisah dari saldo kas.</small><h3>Catatan & LPJ</h3><p class="pre">${p(a.notes)}</p>${visible("arsip")&&report?`<button class="link" data-document="${p(report.id)}">Unduh ${p(report.title)}</button>`:""}<p>${visible("arsip")&&story?`<a class="link" href="#/artikel/${p(story.id)}">Buka dokumentasi →</a>`:""}</p><button class="btn green" data-share>Bagikan acara</button></article></div></section>`
}
let archiveYear="";
const yearOK=date=>!archiveYear||date.startsWith(archiveYear);
function yearPicker(){
 const dates=[...data.docs.map(x=>x.tanggal),...data.activities.map(x=>x.date),...data.events.map(x=>x.end)];
 return `<select aria-label="Tahun arsip" id="archiveYear"><option value="">Semua tahun</option>${[...new Set(dates.map(x=>x.slice(0,4)))].sort().reverse().map(y=>`<option ${y===archiveYear?"selected":""}>${p(y)}</option>`).join("")}</select>`
}
function pastEvents(){return `<div class="rt-grid">${visible("informasi")&&eventList().reverse().filter(a=>a.end<today()&&yearOK(a.end)).map(a=>`<article class="panel"><small>Selesai · ${shortDate(a.end)}</small><h3>${p(a.title)}</h3>${extras("events",a)}</article>`).join("")||"Belum ada acara selesai."}</div>`}
function results22(term){
 const links=[],add=(label,url,text="")=>{if((label+" "+text).toLowerCase().includes(term.trim().toLowerCase()))links.push(`<a href="#/${p(url)}">${p(label)} →</a>`)};
 pages.filter(([k])=>visible(k)).forEach(([k,n])=>add(n,k));
 if(visible("informasi"))for(const [key,name] of Object.entries(rtSections)){
 if(key==="pemekaran"&&!data.settings.split)continue;
 add(name,"informasi/"+key);
 for(const a of data[key]){
 const label=recordTitle(key,a);
 if(!data.settings.split&&/pemekaran/i.test(label))continue;
 add(name+" · "+label,key==="events"?"acara/"+a.id:"informasi/"+key,Object.entries(a).filter(([k,v])=>typeof v==="string"&&!v.startsWith("data:")&&k!=="id").map(x=>x[1]).join(" "))
 }}
 if(visible("arsip")){
 data.activities.forEach(a=>add(a.title,"artikel/"+a.id,[a.category,a.location,a.body].join(" ")));
 data.docs.forEach(a=>add(a.title,"arsip/"+a.jenis,a.body))
 }
 return links.join("")||"Tidak ada hasil."
}
function find22(){
 const f=baseModal("Cari di portal",`<input type="search" id="query22" aria-label="Pencarian" placeholder="Coba ronda, Natal, LPJ…"><div id="hits22">${results22("")}</div>`,"Tutup");
 f.onsubmit=e=>{e.preventDefault();dialog.close()};
 $("#query22").oninput=e=>$("#hits22").innerHTML=results22(e.target.value);
 $("#hits22").onclick=e=>{if(e.target.closest("a")){archiveYear="";dialog.close();if(e.target.closest("a").hash===location.hash)route()}};
 $("#query22").focus()
}
let tourTimer,tourSeen=false;
function autoGuide(){
 clearTimeout(tourTimer);
 if(S.route!=="beranda"||tourSeen||token)return;
 tourTimer=setTimeout(()=>{
 if(!dialog.open&&!tourSeen&&S.route==="beranda"&&window.scrollY<80&&!document.activeElement?.closest("button,a,input"))guide22()
 },850)
}
function guide22(i=0,installOnly=false){
 clearTimeout(tourTimer);
 if(installOnly){
 const f=baseModal("Pasang di HP","<p>Di Chrome Android buka menu ⋮ lalu pilih Instal aplikasi atau Tambahkan ke layar utama. Di Safari iPhone pilih Bagikan lalu Tambahkan ke Layar Utama. Akses privat tetap memerlukan izin dan koneksi internet.</p>","Selesai");
 f.onsubmit=e=>{e.preventDefault();dialog.close()};return
 }
 walkPortal()
}
let activeTour;
function walkPortal(){
 if(activeTour||dialog.open)return;
 const nav=key=>`.top-nav a[href="#/${key}"],.tabbar a[href="#/${key}"]`;
 const target=selector=>Array.from(document.querySelectorAll(selector)).find(el=>el.getClientRects().length);
 const steps=[
 [nav("keuangan"),"Cek kas warga","Tekan Keuangan, lalu pilih bulan dan jenis dana untuk melihat transaksi."],
 ['.smart22 a[href="#/informasi/rapat"]',"Lihat hasil rapat","Tekan Timeline rapat untuk membaca keputusan warga per tahun dan topik."],
 ['button[data-calendar=""]',"Cek jadwal kegiatan","Tekan Agenda warga, lalu pilih tanggal yang ditandai di kalender."],
 ['.agenda a[href="#/informasi/layanan"]',"Cari jadwal ronda","Tekan Layanan warga untuk melihat jadwal ronda, pengangkutan sampah, dan kontak darurat."],
 [nav("arsip"),"Temukan dokumen","Tekan Arsip, lalu pilih LPJ, dokumen, atau foto kegiatan."],
 ["[data-find]","Cari informasi","Tekan Cari di portal dan ketik kata kunci, misalnya “ronda”."]
 ].filter(([selector])=>target(selector));
 if(!steps.length)return;
 tourSeen=true;
 clearInterval(slideTimer);
 const origin=window.scrollY,previous=document.activeElement;
 const ring=document.createElement("div"),box=document.createElement("aside");
 ring.className="spot24";box.className="coach24";
 ring.setAttribute("aria-hidden","true");
 box.setAttribute("role","dialog");box.setAttribute("aria-labelledby","heading24");
 document.body.append(ring,box);
 document.documentElement.classList.add("walking24");
 let index=0,el,frame,desc;
 const ctrl=new AbortController(),opts={signal:ctrl.signal};
 function unmark(){
 if(!el)return;
 if(desc===null)el.removeAttribute("aria-describedby");else el.setAttribute("aria-describedby",desc)
 }
 function finish(restore=true){
 ctrl.abort();cancelAnimationFrame(frame);unmark();activeTour=null;
 box.remove();ring.remove();document.documentElement.classList.remove("walking24");
 try{localStorage.setItem("walk24","1")}catch{}
 if(restore){window.scrollTo({top:origin,behavior:"instant"});previous?.focus({preventScroll:true})}
 resetSlides()
 }
 activeTour=finish;
 function place(){
 const next=target(steps[index][0]);
 if(!next)return finish();
 if(next!==el){unmark();el=next;desc=el.getAttribute("aria-describedby");el.setAttribute("aria-describedby","copy24")}
 const w=document.documentElement.clientWidth,h=window.innerHeight;
  if(el.closest(".top-nav,.tabbar")){
  // Navigasi berada di bagian paling atas. Tutorial mengunci scroll,
  // jadi posisi harus dipindahkan otomatis sebelum elemen diberi highlight.
  window.scrollTo({top:0,behavior:"instant"});
  }else el.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"});
 const r=el.getBoundingClientRect(),mid=r.left+r.width/2;
 const pad=el.closest("nav")?3:6;
 const y=Math.max(3,r.top-pad),bottom=Math.min(h-3,r.bottom+pad);
 Object.assign(ring.style,{left:r.left-pad+"px",top:y+"px",width:r.width+2*pad+"px",height:bottom-y+"px"});
 const below=h-bottom>=y;
 box.classList.toggle("above24",!below);
 const left=Math.max(12,Math.min(mid-box.offsetWidth/2,w-box.offsetWidth-12));
 box.style.left=left+"px";
 box.style.setProperty("--tip",Math.max(16,Math.min(box.offsetWidth-16,mid-left))+"px");
 $(".inside24",box).style.maxHeight=Math.max(70,(below?h-bottom:y)-30)+"px";
  const wantedTop=below?bottom+16:y-16-box.offsetHeight;
  const safeTop=Math.max(16,Math.min(wantedTop,h-box.offsetHeight-16));
  box.style.top=safeTop+"px"
 }
 function show(){
 const [,title,copy]=steps[index];
 box.innerHTML=`<div class="inside24"><small>Panduan singkat · ${index+1} dari ${steps.length}</small><h2 tabindex="-1" id="heading24">${title}</h2><p id="copy24">${copy}</p><div class="row24"><button data-end>Lewati</button>${index?'<button data-back>Kembali</button>':""}<button class="btn green" data-forward>${index===steps.length-1?"Selesai":"Lanjut →"}</button></div></div>`;
 place();$("#heading24",box).focus({preventScroll:true})
 }
 box.onclick=e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.hasAttribute("data-end")||b.hasAttribute("data-forward")&&index===steps.length-1)return finish();
 index+=b.hasAttribute("data-back")?-1:1;show()
 };
 document.addEventListener("click",e=>{
 if(box.contains(e.target))return;
 if(el.contains(e.target)){finish(false);return}
 e.preventDefault();e.stopImmediatePropagation()
 },{...opts,capture:true});
 document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){e.preventDefault();return finish()}
 if(e.key!=="Tab")return;
 const items=[el,...box.querySelectorAll("button")],i=items.indexOf(document.activeElement);
 e.preventDefault();items[i<0?0:(i+(e.shiftKey?-1:1)+items.length)%items.length].focus({preventScroll:true})
 },opts);
 const reposition=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(place)};
  window.addEventListener("resize",reposition,opts);
  window.addEventListener("scroll",reposition,opts);
  window.addEventListener("hashchange",()=>finish(false),opts);
  window.scrollTo({top:0,behavior:"instant"});
  show()
 }
let prompt22;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt22=e});
function refreshPlus(){
 if(activeTour)activeTour(false);
 autoGuide();
 const active=$("[data-info].active");
 if(active)active.parentElement.scrollLeft=Math.max(0,active.offsetLeft-90);
 if(!window.clock22)window.clock22=setInterval(()=>{
 if(dialog.open||!data)return;
 if(window.day22!==today()){window.day22=today();if(["beranda","arsip","acara","informasi"].includes(S.route))draw()}
 document.querySelectorAll("[data-clock]").forEach(el=>{const a=data.events.find(x=>x.id===el.dataset.clock);if(a)el.textContent=countdown(a)})
 },15000);
 window.day22=today()
}
app.addEventListener("change",e=>{if(e.target.id==="archiveYear"){archiveYear=e.target.value;draw()}});
app.addEventListener("click",async e=>{
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if("find" in d)find22();
 if("tour" in d)guide22();
 if("install" in d){if(prompt22){const q=prompt22;prompt22=null;await q.prompt()}else guide22(0,true)}
 if("pin" in d){const a=data.places.find(x=>x.id===d.pin);if(!a)return;$("#pinText").textContent=a.title+" · "+a.body}
 if("share" in d){
 try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);notify("Tautan privat disalin.")}}catch(err){if(err.name!=="AbortError")notify("Salin tautan melalui bilah alamat.")}
 }
});
if(typeof navigator!=="undefined"&&"serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});
function allAgenda(){return [...data.events,...data.agenda]}
rtSections.rapat="Timeline Rapat";
sections.rapat="Agenda rapat";
fields.rapat=["rapat|Nomor rapat|number","tanggal|Tanggal rapat|date","kategori|Kategori kegiatan","judul|Judul agenda","ringkasan|Pembahasan|textarea","dampak|Keputusan atau tindak lanjut|textarea","minutes|Dokumen arsip (opsional)|pick"];
let topic23="",year23="";
function seedMeetings(d){
 if(d.timeline23)return;
 d.timeline23=true;
 const samples=[
 [4,"2026-07-12","Keuangan","Anggaran lomba antarblok","Panitia mengusulkan batas belanja untuk hadiah dan konsumsi.","Bendahara mengumpulkan bukti belanja untuk LPJ."],
 [4,"2026-07-12","Lingkungan","Kebersihan setelah lomba","Panitia membagi area lapangan menjadi tiga zona.","Setiap blok menyiapkan satu regu kebersihan."],
 [3,"2026-02-15","Infrastruktur","Penerangan jalan","Lampu di jalur menuju taman perlu diganti.","Pengurus mendata kebutuhan lampu sebelum belanja."],
 [2,"2025-06-08","Sosial","Penyaluran bantuan","Pengurus membahas alur pengajuan bantuan warga.","Koordinator blok menerima laporan dan meneruskannya ke pengurus."]];
 for(const [rapat,tanggal,kategori,judul,ringkasan,dampak] of samples){
 if(d.rapat.some(a=>a.rapat===rapat&&a.tanggal===tanggal))d.rapat.push({id:"demo-"+rapat+kategori,rapat,tanggal,kategori,judul,ringkasan,dampak})
 }
 let n=Math.max(0,...d.rapat.map(a=>+a.rapat||0));
 for(const a of d.rapat)if(!a.rapat)a.rapat=++n
}
function timeline23(items){
 const topics=[...new Set(items.map(a=>a.kategori))].sort(),years=[...new Set(items.map(a=>a.tanggal.slice(0,4)))].sort().reverse();
 if(!topics.includes(topic23))topic23="";
 if(!years.includes(year23))year23="";
 const rows=sortBy(items,"tanggal").filter(a=>(!topic23||topic23===a.kategori)&&a.tanggal.startsWith(year23));
 const meetings=new Map();
 for(const a of rows){
 const key=a.tanggal+"-"+a.rapat;
 if(!meetings.has(key))meetings.set(key,[]);
 meetings.get(key).push(a)
 }
 let last="";
 const cards=[...meetings.values()].map(group=>{
 const a=group[0],year=a.tanggal.slice(0,4),heading=last===year?"":`<h3 class="year23">${p(year)}</h3>`;last=year;
 return heading+`<section class="meeting23"><header><h3>Rapat ke-${p(a.rapat)}</h3><time>${shortDate(a.tanggal)}</time></header>${group.map(b=>{
 const doc=visible("arsip")&&data.docs.find(x=>x.id===b.minutes);
 return `<article>${v3Actions("rapat",b)}<span>${p(b.kategori)}</span><h4>${p(b.judul)}</h4><p class="pre">${p(b.ringkasan)}</p><div class="decision23"><strong>Keputusan & tindak lanjut</strong><p class="pre">${p(b.dampak)}</p></div>${doc?`<button class="link" data-document="${p(doc.id)}">Unduh ${p(doc.title)}</button>`:""}</article>`
 }).join("")}</section>`
 }).join("");
 return `<div class="history23"><section class="count23"><h2>Timeline rapat warga</h2><p>Telusuri pembahasan dan keputusan pengurus dari tahun ke tahun.</p><div>${[[years.length,"Tahun"],[new Set(items.map(a=>a.tanggal+"-"+a.rapat)).size,"Rapat"],[items.length,"Agenda"],[topics.length,"Kategori"]].map(([v,t])=>`<span><b>${v}</b>${t}</span>`).join("")}</div></section>
 <div class="topics23"><select id="period23" aria-label="Tahun rapat"><option value="">Semua tahun</option>${years.map(y=>`<option ${y===year23?"selected":""}>${p(y)}</option>`).join("")}</select>${tabs([["","Semua"],...topics.map(t=>[t,t])],topic23,"data-topic23")}</div>
 <p aria-live="polite">${rows.length} agenda dalam ${meetings.size} rapat · Data fiktif</p>
 <div class="rail23">${cards||"<h3>Tidak ada agenda untuk filter ini.</h3>"}</div></div>`
}
function redraw23(){
 const box=$(".history23");
 if(!box)return;
 const top=box.getBoundingClientRect().top;
 $("#main").innerHTML=infoPage();polish();
 window.scrollBy(0,$(".history23").getBoundingClientRect().top-top)
}
app.addEventListener("click",e=>{
 const b=e.target.closest("[data-topic23]");
 if(b){topic23=b.dataset.topic23;redraw23();[...document.querySelectorAll("[data-topic23]")].find(el=>el.dataset.topic23===topic23)?.focus({preventScroll:true})}
});
app.addEventListener("change",e=>{if(e.target.id==="period23"){year23=e.target.value;redraw23();$("#period23").focus({preventScroll:true})}});

const month26=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const pad26=n=>String(n).padStart(2,"0");
function dateField26(name,label){
 const v=filter[name];
 return `<div class="field26"><span>${label}</span><input type="hidden" name="${name}" value="${v}"><button type="button" aria-label="${label}, ${v?shortDate(v):"Pilih tanggal"}" aria-haspopup="dialog" data-pick26="${name}"><span>${v?shortDate(v):"Pilih tanggal"}</span>${icon("calendar",18)}</button></div>`
}
function monthGrid26(y,m,from,to,now){
 const offset=(new Date(y,m,1).getDay()+6)%7,total=new Date(y,m+1,0).getDate();
 let html="<span></span>".repeat(offset);
 for(let i=1;i<=total;i++){
 const date=y+"-"+pad26(m+1)+"-"+pad26(i),end=date===to,start=date===from;
 html+=`<button type="button" data-day26="${date}" aria-label="${i} ${month26[m]} ${y}" aria-pressed="${start||end}" ${now===date?'aria-current="date"':""} class="${from&&to&&date>from&&date<to?"between26":""}">${i}</button>`
 }
 return html
}
function showPicker26(anchor){
 const form=$("#dates"),name=anchor.dataset.pick26,{from,to}=form.elements,now=today();
 const base=form.elements[name].value||from.value||to.value||now;
 let y=+base.slice(0,4),m=+base.slice(5,7)-1;
 const popup=document.createElement("dialog");
 popup.className="picker26";popup.setAttribute("aria-labelledby","title26");
 document.body.append(popup);
 function position(){
 const a=anchor.getBoundingClientRect(),w=popup.offsetWidth,h=popup.offsetHeight;
 const below=innerHeight-a.bottom-10>=h,above=a.top-10>=h;
 const center=innerWidth<650||(!below&&!above);
 popup.style.left=(center?(innerWidth-w)/2:Math.max(10,Math.min(a.left,innerWidth-w-10)))+"px";
 popup.style.top=(center?(innerHeight-h)/2:below?a.bottom+10:a.top-h-10)+"px"
 }
 function paint(focus){
 popup.innerHTML=`<div class="cap26"><h2 id="title26">${name==="from"?"Dari tanggal":"Sampai tanggal"}</h2><button data-close26 aria-label="Tutup kalender">${icon("close",18)}</button></div>
 <div class="head26"><button data-move26="-1" aria-label="Bulan sebelumnya" ${y===1900&&!m?"disabled":""}>‹</button><select aria-label="Pilih bulan">${month26.map((v,i)=>`<option value="${i}" ${i===m?"selected":""}>${v}</option>`).join("")}</select><input aria-label="Tahun kalender" type="number" min="1900" max="9999" value="${y}"><button data-move26="1" aria-label="Bulan berikutnya" ${y===9999&&m===11?"disabled":""}>›</button></div>
 <div class="days26">${"Sen Sel Rab Kam Jum Sab Min".split(" ").map(t=>`<small>${t}</small>`).join("")}${monthGrid26(y,m,from.value,to.value,now)}</div>
 <div class="foot26"><button data-clear26>Kosongkan</button><button data-now26>Hari ini</button></div>`;
 if(popup.open){position();$(focus,popup)?.focus({preventScroll:true})}
 }
 function choose(value){
 form.elements[name].value=value;
 popup.close();runFilters()
 }
 popup.addEventListener("click",e=>{
 if(e.target===popup){const r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close();return}
 const b=e.target.closest("button");if(!b)return;
 const d=b.dataset;
 if(d.move26){const date=new Date(y,m+Number(d.move26),1);m=date.getMonth();y=date.getFullYear();paint('[data-move26="'+d.move26+'"]')}
 if(d.day26)choose(d.day26);
 if("now26" in d)choose(now);
 if("clear26" in d)choose("");
 if("close26" in d)popup.close()
 });
 popup.onchange=e=>{
 if(e.target.matches("select")){m=+e.target.value;paint("select")}
 else if(e.target.value&&e.target.validity.valid){y=+e.target.value;paint("input")}
 else e.target.value=y
 };
 popup.onkeydown=e=>{
 if(e.target.matches("input")&&e.key==="Enter"){e.preventDefault();e.target.blur();return}
 const day=e.target.dataset.day26,delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
 if(!day||!delta)return;
 e.preventDefault();const n=new Date(y,m,+day.slice(-2)+delta);
 if(n.getFullYear()<1900||n.getFullYear()>9999)return;
 y=n.getFullYear();m=n.getMonth();paint('[data-day26="'+y+'-'+pad26(m+1)+'-'+pad26(n.getDate())+'"]')
 };
 window.addEventListener("resize",position);
 popup.onclose=()=>{window.removeEventListener("resize",position);popup.remove()};
 paint();popup.showModal();position();
 const selected=form.elements[name].value||base;
 ($('[data-day26="'+selected+'"]',popup)||$("[data-day26]",popup)).focus({preventScroll:true})
}
app.addEventListener("click",e=>{const b=e.target.closest("[data-pick26]");if(b)showPicker26(b)});
