"use strict";
let residentView=sessionStorage.getItem("v3ResidentView")==="1";
const editMode=()=>Boolean(token)&&!residentView;
const sectionNames={activities:"Kegiatan",transactions:"Transaksi kas",banners:"Banner",announcements:"Pengumuman",agenda:"Agenda",dues:"Iuran",program:"Program RT",rapat:"Hasil rapat",progres:"Progres warga",inventaris:"Inventaris",layanan:"Layanan warga",contacts:"Kontak pengurus",docs:"Dokumen & LPJ",events:"Acara khusus",polls:"Hasil polling",shops:"UMKM warga",rules:"AD / ART",places:"Peta fasilitas",pemekaran:"Pemekaran RT"};
const addText={activities:"Tambah kegiatan",transactions:"Tambah transaksi",banners:"Tambah banner",announcements:"Tambah pengumuman",agenda:"Tambah agenda",dues:"Tambah rekap",program:"Tambah program",rapat:"Tambah agenda",progres:"Tambah pekerjaan",inventaris:"Tambah barang",layanan:"Tambah layanan",contacts:"Tambah kontak",docs:"Tambah dokumen",events:"Tambah acara",polls:"Tambah polling",shops:"Tambah usaha",rules:"Tambah ketentuan",places:"Tambah fasilitas",pemekaran:"Tambah informasi"};
function v3Toolbar(){if(!token)return "";return `<div class="v3-admin-bar"><div class="v3-admin-inner"><div class="v3-admin-title">${icon(residentView?"eye":"edit",18)}${residentView?"Pratinjau warga":"Mode Admin"}<small>V3</small></div><div class="v3-admin-actions">${residentView?`<button type="button" data-v3-view="admin">${icon("edit",16)}Kembali ke Mode Admin</button>`:`<button type="button" data-v3-view="resident">${icon("eye",16)}Lihat sebagai warga</button><button type="button" data-add="settings">${icon("settings",16)}Pengaturan</button><a href="#/admin">${icon("grid",16)}Panel pusat</a>`}<button type="button" data-logout>${icon("logout",16)}Keluar</button></div></div></div>`}
function v3Section(kind){if(!editMode())return "";return `<div class="v3-section-bar"><span class="v3-section-name">${icon("edit",16)}${p(sectionNames[kind]||kind)}</span><div class="v3-section-actions"><button type="button" class="btn green" data-add="${p(kind)}">${icon("plus",17)}${p(addText[kind]||"Tambah")}</button><a class="btn line" href="#/admin/${p(kind)}">Kelola semua</a></div></div>`}
function v3Actions(kind,item){if(!editMode()||!item)return "";const title=recordTitle(kind,item);return `<div class="v3-item-actions"><button type="button" class="edit" data-edit="${p(kind)}" data-id="${p(item.id)}">${icon("edit",16)}Edit</button><button type="button" class="delete" data-delete="${p(kind)}" data-id="${p(item.id)}" aria-label="Hapus ${p(title)}">${icon("bin",17)}</button></div>`}
const baseCard=card;
card=function(item){return editMode()?`<div class="v3-item">${baseCard(item)}${v3Actions("activities",item)}</div>`:baseCard(item)};
const baseHero=hero;
hero=function(){let h=baseHero();if(!editMode())return h;const a=data.banners[S.slide]||data.banners[0];if(!a)return h;return h.replace(/(<div class="hero-slider[^>]*>)/,`$1<div class="v3-hero-actions"><button type="button" class="btn line" data-edit="banners" data-id="${p(a.id)}">${icon("edit",17)}Edit banner</button><button type="button" class="btn line" data-add="banners">${icon("plus",17)}Tambah banner</button></div>`) }
const baseAnnouncement=announcement;
announcement=function(){let h=baseAnnouncement();if(!editMode()||!h)return h;const a=data.announcements[0];return h.replace("</div></div></aside>",`<span class="v3-notice-actions"><button type="button" data-edit="announcements" data-id="${p(a?.id||"")}">${icon("edit",15)}Edit</button><button type="button" data-add="announcements">${icon("plus",15)}Tambah</button></span></div></div></aside>`)};
const baseFinance=finance;
finance=function(admin=false){let h=baseFinance(admin||editMode());return editMode()?v3Section("transactions")+h:h};
const baseInfo=infoPage;
infoPage=function(){let h=baseInfo();if(!editMode())return h;let kind=currentInfo;h=h.replace(/(<div class="chips"[^>]*>)/,v3Section(kind)+"$1");return h};
const baseArchive=archive;
archive=function(){let h=baseArchive();if(!editMode())return h;const kind=archiveTab==="Kegiatan"?"activities":archiveTab==="Acara"?"events":"docs";return h.replace(/(<div class="chips"[^>]*>)/,v3Section(kind)+"$1")};
const baseDraw=draw;
draw=function(){baseDraw();if(editMode())app.insertAdjacentHTML("afterbegin",v3Toolbar());else if(token)app.insertAdjacentHTML("afterbegin",v3Toolbar())};
document.addEventListener("click",e=>{const b=e.target.closest("[data-v3-view]");if(!b)return;residentView=b.dataset.v3View==="resident";sessionStorage.setItem("v3ResidentView",residentView?"1":"0");draw();notify(residentView?"Pratinjau warga aktif.":"Mode Admin aktif.")});
const originalLoginSubmit=app.addEventListener;

