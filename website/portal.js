"use strict";
const $ = (s,el=document)=>el.querySelector(s);
const app=$("#app"), dialog=$("#dialog"), toast=$("#toast");
const key="pondok-indah-demo-v1";
const initial = {activities,transactions};
const freshFilters = ()=>({from:"",to:"",fund:"all"});
const fresh = ()=>({category:"Semua",search:""});
let data=initial, saved=true, messageTimer;
let filter=freshFilters(), publicView=fresh(), adminView=fresh(), currentInfo="program";
let slug="Puri Asri 3 - Sukamanah";
const pages=[["beranda","Beranda","home"],["ringkasan","Ringkasan","chart"],["keuangan","Keuangan","wallet"],["informasi","Informasi RT","file"],["arsip","Arsip","archive"]];
const today=()=>{
  return new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
};
const shortDate=date=>new Date(date+"T12:00:00").toLocaleDateString("id-ID",{year:"numeric",month:"short",day:"numeric"});
const imageUrl=(image,small=true)=>String(image).startsWith("data:image/")?safePic(image):image==="komplek"?"assets/komplek.webp":"assets/"+(Object.hasOwn(pictures,image)?image:"taman")+(small&&!image.startsWith("fest")?"-sm":"")+".webp";
const sortBy=(list,field)=>[...list].sort((a,b)=>b[field].localeCompare(a[field]));
const ordered=()=>sortBy(data.activities,"date");
const tabs=(items,current,attribute)=>items.map(([code,title])=>`<button type="button" ${attribute}="${p(code)}" aria-pressed="${code===current}" class="chip${code===current?" active":""}">${p(title)}</button>`).join("");
const options=(obj,selected)=>Object.entries(obj).map(([value,label])=>`<option value="${p(value)}"${selected===value?" selected":""}>${p(label)}</option>`).join("");
const categoryOptions=Object.fromEntries(categories.map(c=>[c,c]));
function notify(message){
  clearTimeout(messageTimer);
  toast.textContent=message;
  toast.classList.add("show");
  messageTimer=setTimeout(()=>toast.classList.remove("show"),3500);
}
function nav(mobile=false){
  const route=S.route==="artikel"?"arsip":S.route==="acara"?"informasi":S.route;
  return `<nav class="${mobile?"tabbar":"top-nav"}" aria-label="${mobile?"Navigasi bawah":"Navigasi utama"}">
  ${pages.filter(([r])=>visible(r)).map(([r,label,glyph])=>`<a href="#/${r}" ${r===route?'class="on" aria-current="page"':""}>${mobile?icon(glyph,21):""}<span>${mobile&&r==="informasi"?"Info RT":label}</span></a>`).join("")}</nav>`;
}
function header(){
  const admin=S.route==="admin";
  return `<header class="site-header"><div class="wrap">
    <a class="brand" href="#/beranda"><span class="logo-mark"><img src="${safePic(data.settings.logo)}" width="48" height="48" alt=""></span>
    <span><span class="header-title">${p(slug)}</span><span class="header-sub">${p(data.settings.rt)} <b>·</b> Data fiktif</span></span></a>
    ${nav()}<button class="theme" aria-label="Ganti tema" data-theme-switch></button>
    <a class="btn green admin-link" href="${admin?"#/beranda":"#/admin"}">${icon(admin?"home":"grid",18)}<span>${admin?"Beranda":'<span class="long">Panel </span>Admin'}</span></a>
    </div></header>`;
}
function footer(){
  return `<footer class="site-footer"><div class="wrap"><div><strong>${p(slug)}</strong><p>Prototipe tidak resmi. Semua kegiatan, lokasi, dan transaksi bersifat fiktif.</p></div>
  <div class="contacts"><strong>Kontak pengurus · contoh</strong>${data.contacts.map(a=>`<p>${icon("phone",15)} ${p(a.title)} · ${p(a.contact)}</p>`).join("")}</div><a href="#/admin">Admin demo</a></div></footer>${nav(true)}`;
}
function badge(item){
  const n=categories.indexOf(item.category);
  return `<span class="badge c${n}">${icon(["leaf","ball","heart","plus","users"][n],15)}${p(item.category)}</span>`;
}
function meta(item,full=false){
  return `<span class="meta"><span>${icon("calendar",16)}<time datetime="${p(item.date)}">${full?ke(item.date):shortDate(item.date)}</time></span><span>${icon("pin",16)}<span>${p(item.location)}</span></span></span>`;
}
function card(item){
  return `<a class="activity-card" href="#/artikel/${p(item.id)}"><img loading="lazy" width="790" height="527" src="${imageUrl(item.image)}" alt="">
  ${badge(item)}<div class="caption"><h3>${p(item.title)}</h3>${meta(item)}</div></a>`;
}
function hero(){
  const slides=data.banners;
  if(!slides.length)return "";
  if(!slides[S.slide]) S.slide=0;
  const a=slides[S.slide], cover=a.image==="komplek";
  const title=p(a.title).replace("Membangun Lingkungan Lebih Baik","Membangun<br>Lingkungan <em>Lebih Baik</em>");
  return `<div class="hero-slider ${cover?'':'feature'}" aria-label="Galeri lingkungan" role="region">
    <img class="hero-art" src="${imageUrl(a.image,false)}" alt="${p(a.title)}" draggable="false" fetchpriority="high">
    <div class="wrap"><div class="hero-copy">
    <div class="eyebrow">${icon("users",19)} Portal Warga</div>
    <h1>${title}</h1><p>${p(a.body)}</p>
    <div class="cta">${visible('arsip')?`<a class="btn green" href="#/arsip">${icon("calendar",19)}Lihat Kegiatan</a>`:""}
    ${visible('keuangan')?`<a class="btn line" href="#/keuangan">${icon("wallet",19)}Laporan Kas</a>`:""}</div></div>
    <div class="slider-dots">${slides.length>1?slides.map((b,n)=>`<button class="slider-dot ${S.slide===n?"active":""}" data-slide="${n}" aria-pressed="${S.slide===n}" aria-label="Tampilkan ${p(b.title)}"></button>`).join(""):""}</div></div></div>`;
}
function sprig(){
  return '<svg class="sprig" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path fill="#79b858" d="M11 25C-1 21 5 9 3 5c11 4 13 13 8 20Z"/><path fill="#15955e" d="M14 24C12 12 20 6 31 6c-4 6-2 16-17 18Z"/></svg>';
}
function noResults(label,action="clear-search"){
  return `<div class="no-results">${icon("search",24)}<strong>${label}</strong><button class="link" data-action="${action}">Hapus filter</button></div>`;
}
function matching(view){
  const str=view.search.trim().toLowerCase();
  return ordered().filter(a=>S.route!=="arsip"||yearOK(a.date)).filter(a=>(view.category==="Semua"||a.category===view.category) && [a.title,a.category,a.location].join(" ").toLowerCase().includes(str));
}
function galleryResults(){
  const all=matching(publicView);
  const subset=S.route==="beranda"?all.slice(0,6):all;
  return subset.length?`<div class="gallery">${subset.map(card).join("")}</div>${all.length>subset.length?'<div class="center"><a class="btn line" href="#/arsip">Lihat Semua Kegiatan</a></div>':""}`:noResults("Tidak ada kegiatan yang sesuai.");
}
function activityFilter(view,includeSearch){
  return `${includeSearch?`<label class="search">${icon("search",19)}<input id="search" type="search" aria-label="Cari kegiatan atau lokasi" placeholder="Cari kegiatan atau lokasi" value="${p(view.search)}" maxlength="100"></label>`:""}
    <div class="chips" role="group" aria-label="Kategori kegiatan">${tabs(["Semua",...categories].map(c=>[c,c]),view.category,"data-category")}</div>`;
}
function home(){
  return `${announcement()}<section class="hero">${hero()}</section>${toolsBar()}${featured()}${shortcuts()}${agendaStrip()}${!visible("arsip")||!sectionOn("activities")?"":`<section class="wrap home-section" aria-label="Kegiatan warga">
    <div class="section-heading"><h2>Kegiatan Warga${sprig()}</h2>${activityFilter(publicView,false)}</div>
    <div id="results" aria-live="polite">${galleryResults()}</div></section>`}`;
}
function pageTitle(title,desc=""){
  return `<div class="page-header"><h1>${title}</h1>${desc?`<p>${desc}</p>`:""}</div>`;
}
function galleryPage(){
  return `<section class="wrap content-page">${pageTitle("Kegiatan Warga"+sprig(),"Kumpulan cerita dan kegiatan fiktif di Puri Asri 3 - Sukamanah.")}
    <div class="activity-filter">${activityFilter(publicView,true)}</div><div id="results" aria-live="polite">${galleryResults()}</div></section>`;
}
function article(){
  const post=data.activities.find(a=>a.id===S.id);
  if(!post) return missing();
  const related=ordered().filter(a=>a.id!==post.id).slice(0,3);
  return `<div class="wrap content-page"><article class="story">
    <a class="crumb" href="#/arsip">${icon("calendar",17)} Semua kegiatan</a>
    <div class="story-tag">${badge(post)}<span>Artikel fiktif</span></div>
    <h1>${p(post.title)}</h1>${meta(post,true)}<button class="link" data-share>Bagikan artikel ↗</button>
    ${album(post)}
    <div class="prose">${post.body.split(/\n\s*\n/).map(t=>`<p>${p(t)}</p>`).join("")}</div>
    <a class="btn line" href="#/arsip">Semua Kegiatan</a>
  </article>${related.length?`<section class="others"><h2>Kegiatan Lainnya${sprig()}</h2><div class="gallery">${related.map(card).join("")}</div></section>`:""}</div>`;
}

const rtSections={program:"Program RT",rapat:"Hasil Rapat",progres:"Progres Warga",inventaris:"Inventaris"};
function infoPage(){
  const entries=Object.entries(rtSections).filter(([k])=>sectionOn(k)&&(k!=="pemekaran"||data.settings.split));
  if(!entries.length)return `<section class="wrap content-page">${pageTitle("Informasi RT","Belum ada bagian yang ditampilkan.")}</section>`;
  if(!entries.some(([k])=>k===currentInfo))currentInfo=entries[0][0];
  const items=data[currentInfo].filter(a=>data.settings.split||!(/pemekaran/i.test(a.nama_urusan||a.judul||"")));
  const renderers={...additional,layanan:a=>[a.group,a.title,a.body,a.detail],pemekaran:a=>["Pemekaran RT",a.title,a.body,a.status],
    program:a=>[a.bidang,a.program,a.uraian,a.status],
    rapat:a=>[ke(a.tanggal),a.judul,a.ringkasan,a.dampak],
    progres:a=>[a.status,a.nama_urusan,a.progres_terakhir,a.rencana_lanjutan],
    inventaris:a=>[a.kategori,a.nama,fa(a.jumlah)+" unit",a.kondisi]
  };
  return `<section class="wrap content-page">${pageTitle("Informasi RT","Contoh program, keputusan rapat, dan aset lingkungan dengan data fiktif.")}
    <div class="chips" role="group" aria-label="Bagian informasi">${tabs(entries,currentInfo,"data-info")}</div>
    ${currentInfo==="rapat"?timeline23(items):`
    ${currentInfo==="places"?plan22():""}
    <div class="rt-grid">${items.map(item=>{
       const [tag,title,text,detail]=renderers[currentInfo](item);
       return `<article class="panel"><div class="tag">${p(tag)}</div><h3>${p(title)}</h3><p>${p(text)}</p><div class="detail">${p(detail)}</div>${currentInfo==="progres"?progress(item):currentInfo==="layanan"?serviceLink(item):extras(currentInfo,item)}${v3Actions(currentInfo,item)}</article>`;
    }).join("")}</div>`}</section>`;
}
function computeLedger(entries,{from,to,fund}){
  let opening=0,incoming=0,outgoing=0;
  const rows=[];
  for(const t of entries){
    if(fund!=="all" && t.dana!==fund) continue;
    if(to&&t.tanggal>to) continue;
    if(from&&t.tanggal<from){
      opening+=t.jenis==="masuk"?t.jumlah:-t.jumlah;
      continue;
    }
    rows.push(t);
    if(t.jenis==="masuk") incoming+=t.jumlah; else outgoing+=t.jumlah;
  }
  return {opening,incoming,outgoing,balance:opening+incoming-outgoing,net:incoming-outgoing,rows:sortBy(rows,"tanggal")};
}
function dateBounds(){
  return 'min="1900-01-01" max="9999-12-31"';
}
function moneyPanel(label,amount,theme,glyph,detail){
  return `<div class="money ${theme}"><div>${icon(glyph,20)} ${label}</div><strong>${V(amount)}</strong><span>${detail}</span></div>`;
}
function dateFilters(){
  return `<form class="filters" id="dates">
    <label>Sumber dana<select name="fund">${options({all:"Semua dana",...funds},filter.fund)}</select></label>
    ${dateField26("from","Dari tanggal")}${dateField26("to","Sampai tanggal")}
    <button type="reset" class="btn pale">${icon("refresh",17)}Reset</button>
    <p id="date-error" class="error" role="alert"></p></form>`;
}
function editButtons(kind,id,title){
  return `<div class="tools"><button class="edit" data-edit="${kind}" data-id="${p(id)}" aria-label="Edit ${p(title)}">${icon("edit",17)}<span>Edit</span></button>
  <button class="delete" data-delete="${kind}" data-id="${p(id)}" aria-label="Hapus ${p(title)}" title="Hapus">${icon("bin",18)}</button></div>`;
}
function cashResults(admin){
  const report=computeLedger(data.transactions,filter);
  const {opening,incoming,outgoing,balance,net,rows}=report;
  return `<div class="money-grid">
    ${moneyPanel("Saldo akhir",balance,"total","wallet","Saldo awal "+V(opening))}
    ${moneyPanel("Pemasukan",incoming,"in","plus",rows.filter(t=>t.jenis==="masuk").length+" transaksi")}
    ${moneyPanel("Pengeluaran",outgoing,"out","file",rows.filter(t=>t.jenis==="keluar").length+" transaksi")}
    </div>
    ${comparison()}${chart()}<section class="table-box"><div class="table-title"><h2>Riwayat transaksi <small>${rows.length}</small></h2>
     <div>Selisih periode <strong>${V(net)}</strong></div></div>
    ${rows.length?`<table class="ledger"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Sumber dana</th><th>Jenis</th><th>Nominal</th>${admin?"<th>Aksi</th>":""}</tr></thead>
      <tbody>${rows.map(t=>`<tr>
      <td>${shortDate(t.tanggal)}</td><td class="description">${p(t.uraian)}</td><td>${funds[t.dana]}</td>
      <td><span class="kind ${t.jenis}">${types[t.jenis]}</span></td><td class="num ${t.jenis}">${t.jenis==="masuk"?"+":"−"} ${V(t.jumlah)}</td>
      ${admin?`<td>${editButtons("transactions",t.id,t.uraian)}</td>`:""}</tr>`).join("")}</tbody></table>`:noResults("Tidak ada transaksi pada periode ini.","reset-dates")}
    </section>`;
}
function finance(admin=false){
  return `<div class="finance">
    <div class="subhead"><div><h2>${admin?"Transaksi Kas":"Ringkasan kas"}</h2><p>Transaksi fiktif. Saldo awal mencakup transaksi sebelum tanggal mulai.</p></div>
      ${admin?`<button class="btn green" data-add="transactions">${icon("plus",19)}Tambah Transaksi</button>`:""}</div>
    ${admin?excelControls():""}${periodControls()}${dateFilters()}<div id="cash" aria-live="polite">${cashResults(admin)}</div></div>`;
}
function financePage(){
  return `<section class="wrap content-page public-ledger">${pageTitle("Laporan Keuangan")}${finance()}${duesReport()}</section>`;
}
function adminRows(){
  const items=matching(adminView);
  return `<div class="table-box"><div class="table-title"><h2>Daftar kegiatan <small>${items.length}</small></h2></div>
    ${items.length?`<ul class="manage">${items.map(a=>`<li>
      <a class="thumb" href="#/artikel/${p(a.id)}" tabindex="-1" aria-hidden="true"><img loading="lazy" src="${imageUrl(a.image)}" alt=""></a>
      <div class="post-detail"><a href="#/artikel/${p(a.id)}">${p(a.title)}</a>${meta(a)}</div>
      ${badge(a)}${editButtons("activities",a.id,a.title)}</li>`).join("")}</ul>`:noResults("Tidak ada kegiatan yang sesuai.")}</div>`;
}
function manageActivities(){
  return `<div class="subhead"><div><h2>Kelola Kegiatan</h2><p>Setiap perubahan langsung terlihat di halaman warga setelah dimuat ulang.</p></div>
    <button class="btn green" data-add="activities">${icon("plus",19)}Tambah Kegiatan</button></div>
    <div class="activity-filter">${activityFilter(adminView,true)}</div>
    <div id="results" aria-live="polite">${adminRows()}</div>`;
}
function missing(){
  return `<div class="wrap content-page">${pageTitle("Halaman tidak ditemukan","Kegiatan ini mungkin sudah dihapus.")}<a href="#/beranda" class="btn green">Beranda</a></div>`;
}
function draw(){
  const routes={acara:eventView,beranda:home,ringkasan:summary,arsip:archive,keuangan:financePage,informasi:infoPage,artikel:article,admin};
  applySettings();const body=Object.hasOwn(routes,S.route)&&visible(S.route==="artikel"?"arsip":S.route)?routes[S.route]():missing();
  app.innerHTML=header()+(S.route==="beranda"||S.route==="admin"?"":toolsBar())+`<main id="main" tabindex="-1">${body}</main>`+footer();
  polish(); document.title=(S.route==="beranda"?"Portal Warga":$("h1",app).textContent)+" — "+slug;
}
function route(){
  if(dialog.open) dialog.close();
  const [name,id]=location.hash.replace(/^#\/?/,"").split("/");
  S.route=name==="kegiatan"?"arsip":name||"beranda";S.id=id||""; S.slide=0;if(S.route==="arsip")archiveTab=["LPJ","Dokumen","Acara"].includes(id)?id:"Kegiatan";
  if(S.route==="beranda") publicView=fresh();if(S.route==="informasi")currentInfo=Object.hasOwn(rtSections,id)?id:"program";
  if(!["admin","keuangan"].includes(S.route)) filter=freshFilters();
  draw();
  window.scrollTo({top:0,behavior:"instant"});
  $("#main").focus({preventScroll:true});
}
function changeSlide(index,focus=false){
  const el=$(".hero");
  if(!el) return;
  const n=data.banners.length||1;
  S.slide=(index+n)%n;const prev=$(".hero-slider:not(.leaving)",el);el.insertAdjacentHTML("beforeend",hero());if(prev){prev.classList.add("leaving");prev.inert=true;setTimeout(()=>prev.remove(),390)}
  if($(".hero-slider:not(.leaving) .zoomable")){const z=$(".hero-slider:not(.leaving) .zoomable");z.tabIndex=0;z.role="button"}if(focus) $(`[data-slide="${S.slide}"]`).focus({preventScroll:true});
}
function baseModal(title,fields,label,confirm=false){
  if(dialog.open)dialog.close();
  dialog.className=confirm?"confirmation":"";
  dialog.innerHTML=`<form id="entry-form">
    <div class="modal-head"><h2 id="dialog-title">${title}</h2>
      <button type="button" data-action="cancel" aria-label="Tutup">${icon("close",24)}</button></div>
    <div class="form-body">${fields}<div class="error" id="form-error" role="alert"></div></div>
    <div class="actions"><button class="btn pale" type="button" data-action="cancel">Batal</button>
    <button class="btn ${confirm?"danger":"green"}" type="submit">${label}</button></div></form>`;
  dialog.showModal();dialog.scrollTop=0;
  return $("#entry-form");
}
function activityFields(a){
  return `<p class="hint">Gunakan cerita dan lokasi fiktif. Semua kolom wajib diisi.</p>
    <label>Judul kegiatan<input name="title" required maxlength="100" value="${p(a.title)}" placeholder="Contoh, Kerja Bakti Taman" autofocus></label>
    <div class="duo"><label>Kategori<select name="category" required>${options(categoryOptions,a.category)}</select></label>
    <label>Tanggal kegiatan<input type="date" name="date" ${dateBounds()} required value="${p(a.date||today())}"></label></div>
    <label>Lokasi<input name="location" required maxlength="80" value="${p(a.location)}" placeholder="Contoh, Taman Blok A"></label>
    <fieldset><legend>Ilustrasi sampul</legend><div class="choices">
    ${Object.entries(pictures).map(([id,label])=>`<label title="${label}"><input type="radio" name="image" value="${id}" aria-label="${label}" required ${(a.image||"taman")===id?"checked":""}><img src="${imageUrl(id)}" alt=""><span>${icon("check",14)}</span></label>`).join("")}</div></fieldset>
    <label>Isi artikel<textarea name="body" rows="6" maxlength="12000" placeholder="Tulis cerita lengkap kegiatan di sini…" required>${p(a.body)}</textarea></label>`;
}
function transactionFields(t){
  return `<p class="hint">Catat transaksi fiktif tanpa nama atau data pribadi warga.</p>
    <label>Keterangan<input name="uraian" value="${p(t.uraian)}" maxlength="120" required placeholder="Contoh, Pembelian bibit" autofocus></label>
    <div class="duo"><label>Jenis transaksi<select name="jenis" required>${options(types,t.jenis)}</select></label>
    <label>Sumber dana<select name="dana" required>${options(funds,t.dana||filter.fund)}</select></label></div>
    <label>Tanggal transaksi<input type="date" name="tanggal" ${dateBounds()} required value="${p(t.tanggal||today())}"></label>
    <label>Nominal (Rp)<input name="jumlah" inputmode="numeric" value="${p(t.jumlah===undefined?"":fa(t.jumlah))}" required maxlength="15" autocomplete="off" placeholder="Contoh, 150.000" aria-describedby="amount-hint"></label>
    <p class="hint" id="amount-hint">Masukkan rupiah bulat, misalnya 150000 atau 150.000.</p>`;
}
function fail(form,field,message){
  $("#form-error").textContent=message;
  field.setCustomValidity(message);field.reportValidity();
  field.addEventListener("input",()=>{field.setCustomValidity("");$("#form-error").textContent="";},{once:true});
}
function validDate(str){
  const dt=new Date(str+"T00:00:00Z");
  return /^\d{4}-\d{2}-\d{2}$/.test(str)&&str>="1900-01-01"&&Number.isFinite(dt.valueOf())&&dt.toISOString().slice(0,10)===str;
}
function parseAmount(str){
  if(!/^(?:[1-9]\d{0,11}|[1-9]\d{0,2}(?:\.\d{3}){1,3})$/.test(str)) return null;
  return Number(str.replaceAll(".",""));
}
function editor(kind,id){
  if(!["activities","transactions"].includes(kind))return extraEditor(kind,id);
  const act=kind==="activities",record=data[kind].find(t=>t.id===id)||{};
  const label=act?"Kegiatan":"Transaksi";
  const form=baseModal((id?"Edit ":"Tambah ")+label,act?activityFields(record):transactionFields(record),id?"Simpan Perubahan":"Simpan "+label);
  if(act){albumFields(form,record);attachPreview(form)}
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const item=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
    for(const k of Object.keys(item)) if(!item[k]) return fail(form,form.elements[k],"Kolom ini tidak boleh kosong.");
    const d=act?"date":"tanggal";
    if(!validDate(item[d])) return fail(form,form.elements[d],"Periksa tanggal yang dimasukkan.");
    if(!act){
      item.jumlah=parseAmount(item.jumlah);
      if(!item.jumlah) return fail(form,form.elements.jumlah,"Masukkan nominal positif dari Rp 1 sampai Rp 999.999.999.999, tanpa desimal.");
      const total=data.transactions.reduce((v,t)=>v+(t.id===id?0:t.jumlah),item.jumlah);
      if(!Number.isSafeInteger(total)) return fail(form,form.elements.jumlah,"Total melampaui kapasitas pencatatan.");
    }
    if(act)item.photos=form.photos.filter(x=>x!==item.image);
    item.id=id||crypto.randomUUID();
    let note=label+(id?" berhasil diperbarui.":" berhasil ditambahkan.");
    if(act){
      adminView=fresh();publicView=fresh();
    }else if((filter.from&&item.tanggal<filter.from)||(filter.to&&item.tanggal>filter.to)||(filter.fund!=="all"&&filter.fund!==item.dana)){
      filter=freshFilters();note+=" Filter diatur ulang agar transaksi terlihat.";
    }
    const next=id?data[kind].map(t=>t.id===id?item:t):[item,...data[kind]];
    commit({...data,[kind]:next},note,!!id);
  });
}
function confirmDelete(kind,id){
  const entry=data[kind].find(t=>t.id===id);
  if(!entry)return;
  const form=baseModal("Hapus data?",`<p>“${p(recordTitle(kind,entry))}” akan dihapus dari portal demo.</p>`,"Hapus",true);
  form.addEventListener("submit",e=>{
    e.preventDefault();
    commit({...data,[kind]:data[kind].filter(t=>t.id!==id)},"Data berhasil dihapus.");
  });
}
function runFilters(){
  const el=$("#dates"),{from,to,fund}=el.elements;
  for(const key of ["from","to"]){
    const b=$('[data-pick26="'+key+'"]',el),val=el.elements[key].value;
    const label=val?shortDate(val):"Pilih tanggal";
    $("span",b).textContent=label;b.setAttribute("aria-label",(key==="from"?"Dari tanggal":"Sampai tanggal")+", "+label)
  }
  let err="";
  if(!from.validity.valid||!to.validity.valid) err="Lengkapi rentang tanggal.";
  else if(from.value&&to.value&&from.value>to.value) err="Tanggal akhir harus sama atau setelah tanggal mulai.";
  $("#date-error").textContent=err;
  $('[data-pick26="to"]',el).setAttribute("aria-invalid",String(!!err));
  $("#cash").hidden=!!err;
  if(err) return;
  filter={from:from.value,to:to.value,fund:fund.value};
  $("#cash").innerHTML=cashResults(S.route==="admin"||editMode());syncPeriod();if($(".dues"))$(".dues").remove();if(S.route==="keuangan")$(".finance").insertAdjacentHTML("afterend",duesReport());
}
function resetDates(){
  filter=freshFilters();
  $("#dates").outerHTML=dateFilters();
  runFilters();
}
function listRefresh(){
  const view=S.route==="admin"?adminView:publicView;
  for(const el of document.querySelectorAll("[data-category]")){
    el.classList.toggle("active",el.dataset.category===view.category);
    el.setAttribute("aria-pressed",String(el.dataset.category===view.category));
  }
  $("#results").innerHTML=S.route==="admin"?adminRows():galleryResults();
}

document.addEventListener("click",event=>{
  const target=event.target.closest("a,button");
  if(!target) return;
  if(target.matches(".skip-link")){
    event.preventDefault();$("#main").focus();$("#main").scrollIntoView();return;
  }
  if(target.tagName==="A"&&target.hash===location.hash&&!event.ctrlKey&&!event.metaKey){
    event.preventDefault();window.scrollTo({top:0});return;
  }
  const d=target.dataset;
  if(d.slide!==undefined) changeSlide(Number(d.slide),event.detail===0);
  if(d.category){
    (S.route==="admin"?adminView:publicView).category=d.category;
    listRefresh();
  }
  if(d.info){history.replaceState(null,"","#/informasi/"+d.info);currentInfo=d.info;$("#main").innerHTML=infoPage();polish();$(".chips").scrollLeft=Math.max(0,$(".chips .active").offsetLeft-90);$(`[data-info="${currentInfo}"]`).focus({preventScroll:true});}
  if(d.add) editor(d.add);
  if(d.edit) editor(d.edit,d.id);
  if(d.delete) confirmDelete(d.delete,d.id);
  if(d.action==="cancel") dialog.close();

  if(d.action==="reset-dates") resetDates();
  if(d.action==="clear-search"){
    if(S.route==="admin") adminView=fresh();else publicView=fresh();
    if($("#search")) $("#search").value="";
    listRefresh();
  }
});
app.addEventListener("reset",e=>{if(e.target.id==="dates"){e.preventDefault();resetDates();}});
app.addEventListener("submit",e=>{if(e.target.id==="dates"){e.preventDefault();runFilters();}});
app.addEventListener("input",e=>{
  if(e.target.id==="search"){
    (S.route==="admin"?adminView:publicView).search=e.target.value;
    listRefresh();
  }
  if(e.target.closest("#dates"))runFilters();
});
app.addEventListener("change",e=>{if(e.target.closest("#dates"))runFilters();});
let swipe=null;
app.addEventListener("touchstart",e=>{swipe=null;},{passive:true});
app.addEventListener("touchend",e=>{
  if(!swipe)return;
  const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;
  if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy)) changeSlide(S.slide+(dx>0?-1:1));
  swipe=null;
},{passive:true});
