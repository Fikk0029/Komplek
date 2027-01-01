"use strict";
function sectionOn(k){return !(data.settings.hiddenSections||[]).includes(k)}
function visibilityFields(){
 const hidden=new Set(data.settings.hiddenRecords||[]);
 return `<fieldset class="visibility-settings"><legend>Bagian yang ditampilkan</legend><p>Hilangkan centang untuk menyembunyikan bagian. Data tetap tersimpan di panel pusat.</p>${Object.entries(sectionNames).map(([k,n])=>`<label class="tick"><input type="checkbox" name="show-section-${p(k)}" ${sectionOn(k)?"checked":""}>${p(n)}</label>`).join("")}</fieldset><fieldset class="visibility-settings"><legend>Konten tertentu</legend><p>Pilih konten yang tampil di halaman warga. Pencatatan transaksi kas tetap utuh.</p>${Object.entries(sectionNames).filter(([k])=>!["transactions","dues"].includes(k)&&(data[k]||[]).length).map(([k,n])=>`<details><summary>${p(n)} · ${data[k].length}</summary>${data[k].map(a=>`<label class="tick"><input type="checkbox" name="show-record-${p(k)}-${p(a.id)}" ${hidden.has(k+":"+a.id)?"":"checked"}>${p(recordTitle(k,a))}</label>`).join("")}</details>`).join("")}</fieldset>`;
}

// Filter only the presentation. Source records remain intact for all edits.
function displayData(fn){return function(...args){
 if(S.route==="admin")return fn(...args);
 const source=data,hidden=new Set(source.settings.hiddenRecords||[]);
 data={...source};
 for(const k of Object.keys(sectionNames))if(Array.isArray(source[k])&&!["transactions","dues"].includes(k))data[k]=sectionOn(k)?source[k].filter(a=>!hidden.has(k+":"+a.id)):[];
 try{return fn(...args)}finally{data=source}
}}
home=displayData(home);infoPage=displayData(infoPage);archive=displayData(archive);summary=displayData(summary);footer=displayData(footer);galleryResults=displayData(galleryResults);article=displayData(article);eventView=displayData(eventView);calendar=displayData(calendar);find22=displayData(find22);redraw23=displayData(redraw23);results22=displayData(results22);
const visibleFooter=footer;
footer=function(){let h=visibleFooter();return sectionOn('contacts')?h:h.replace(/<div class="contacts">[\s\S]*?<\/div>/,'')};
const visibleDues=duesReport;
duesReport=function(){return sectionOn('dues')?visibleDues():''};
const visibleFinance=finance;
finance=function(admin=false){return S.route==='admin'||sectionOn('transactions')?visibleFinance(admin):''};
const visibleAgenda=agendaStrip;
agendaStrip=function(){return sectionOn('agenda')?visibleAgenda():''};
const visibleFeatured=featured;
featured=function(){return sectionOn('events')?visibleFeatured():''};

const heroRender=hero;
hero=displayData(function(){let h=heroRender();if(!h)return '';
 const count=data.banners.length;
 return h.replace('role="region"','role="region" aria-roledescription="carousel" tabindex="0"')+(count>1?`<div class="banner-nav"><button type="button" data-banner-step="-1" aria-label="Banner sebelumnya">${icon('down',18)}</button><button type="button" data-banner-step="1" aria-label="Banner berikutnya">${icon('down',18)}</button></div>`:'');
});
let bannerDrag=null,blockBannerClickUntil=0;
function bannerCount(){return sectionOn('banners')?data.banners.filter(a=>!(data.settings.hiddenRecords||[]).includes('banners:'+a.id)).length:0}
changeSlide=function(index,focus=false){
 const el=$('.hero'),n=bannerCount();if(!el||n<2)return;
 const oldIndex=S.slide;S.slide=(index+n)%n;
 const previous=$('.hero-slider:not(.leaving)',el);
 el.querySelectorAll('.banner-nav').forEach(x=>x.remove());
 el.classList.toggle('reverse-slide',index<oldIndex);
 el.insertAdjacentHTML('beforeend',hero());
 if(previous){previous.classList.add('leaving');previous.inert=true;previous.style.transform='';setTimeout(()=>previous.remove(),360)}
 if(focus)$(`[data-slide="${S.slide}"]`,el)?.focus({preventScroll:true});
 resetSlides();
};
resetSlides=function(){
 clearInterval(slideTimer);
 if(!paused&&bannerCount()>1)slideTimer=setInterval(()=>{if(!document.hidden&&!dialog.open&&!bannerDrag&&!$('.hero button:focus-visible,.hero a:focus-visible')&&!$('.leaving'))changeSlide(S.slide+1)},6500);
};
app.addEventListener('pointerdown',e=>{
 const box=e.target.closest('.hero');if(!box||e.button!==0||bannerCount()<2||e.target.closest('button,a,input'))return;
 bannerDrag={box,id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,moved:false};clearInterval(slideTimer);
});
app.addEventListener('pointermove',e=>{
 const d=bannerDrag;if(!d||d.id!==e.pointerId)return;
 const dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(!d.moved&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>12){bannerDrag=null;resetSlides();return}
 if(Math.abs(dx)>8){d.moved=true;d.box.classList.add('dragging');if(!d.box.hasPointerCapture(e.pointerId))d.box.setPointerCapture(e.pointerId)}
 d.dx=dx;if(d.moved){e.preventDefault();const slide=$('.hero-slider:not(.leaving)',d.box);if(slide)slide.style.transform=`translateX(${dx*.45}px)`}
});
function endBannerDrag(e){
 const d=bannerDrag;if(!d||d.id!==e.pointerId)return;bannerDrag=null;
 d.box.classList.remove('dragging');if(d.box.hasPointerCapture(e.pointerId))d.box.releasePointerCapture(e.pointerId);
 const slide=$('.hero-slider:not(.leaving)',d.box);if(slide)slide.style.transform='';
 if(d.moved)blockBannerClickUntil=Date.now()+500;
 if(e.type==='pointerup'&&Math.abs(d.dx)>Math.min(70,d.box.clientWidth*.15))changeSlide(S.slide+(d.dx>0?-1:1));else resetSlides();
}
app.addEventListener('pointerup',endBannerDrag);app.addEventListener('pointercancel',endBannerDrag);
document.addEventListener('click',e=>{if(e.target.closest('.hero')&&Date.now()<blockBannerClickUntil){e.preventDefault();e.stopImmediatePropagation()}},true);
app.addEventListener('dragstart',e=>{if(e.target.closest('.hero'))e.preventDefault()});
app.addEventListener('click',e=>{const b=e.target.closest('[data-banner-step]');if(b)changeSlide(S.slide+Number(b.dataset.bannerStep))});
app.addEventListener('keydown',e=>{if(e.target.matches('.hero-slider')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeSlide(S.slide+(e.key==='ArrowLeft'?-1:1));$('.hero-slider:not(.leaving)')?.focus({preventScroll:true})}});
boot();
