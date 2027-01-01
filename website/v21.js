"use strict";
Object.assign(pictures,{fest0:"Pohon Natal",fest1:"Berbagi kue Natal",fest2:"Dekorasi Tahun Baru",fest3:"Malam pergantian tahun"});
rtSections.layanan="Layanan warga";
function upgrade(d){
 if(d.v21)return;
 d.v21=true;
 d.activities.unshift(
 {id:"natal26",title:"Natal Bersama di Balai Warga",category:"Sosial",location:"Balai Warga",date:"2026-12-25",image:"fest0",photos:["fest1"],body:"Pohon Natal di sudut pendopo mulai dihiasi pita merah dan bintang emas. Tahun ini, warga membuat sendiri hiasan dari potongan kain dan kertas bekas. Setiap keluarga boleh membawa satu ornamen untuk digantung bersama.\n\nPada 25 Desember pukul 16.00 WIB, tetangga akan berkumpul di balai warga untuk berbagi kue dan bertukar cerita. Meja di sisi taman disiapkan untuk menata kudapan, lengkap dengan kartu kecil berisi bahan yang digunakan.\n\nSetelah acara, panitia akan menyimpan kembali ornamen yang masih bisa dipakai. Geser gambar untuk melihat ilustrasi persiapan dan suasana acara."},
 {id:"tahun27",title:"Persiapan Menyambut Tahun Baru 2027",category:"Lingkungan",location:"Lapangan Utama",date:"2026-12-30",image:"fest2",photos:["fest3"],body:"Pita warna-warni dan lampu taman akan menghiasi lapangan menjelang pergantian tahun. Pada 30 Desember pukul 08.00 WIB, relawan berkumpul untuk membagi tugas dekorasi, penataan kursi, dan kebersihan.\n\nArea tengah disiapkan untuk panggung kecil. Meja makan diletakkan di sisi lapangan supaya jalur pejalan kaki dan akses kendaraan darurat tetap terbuka.\n\nAcara malam keakraban dimulai pada 31 Desember pukul 19.00 WIB. Warga diajak membawa botol minum dan merapikan kembali area bersama setelah acara."});
 d.agenda=[["Natal bersama","25","16:00","Balai Warga"],["Kerja bakti","27","07:00","Taman Blok A"],["Dekorasi Tahun Baru","30","08:00","Lapangan Utama"],["Malam keakraban","31","19:00","Lapangan Utama"]].map(([title,day,time,place])=>({id:"ag"+day,title,tanggal:"2026-12-"+day,time,place}));
 d.layanan=[
 ["Kontak darurat","Pos keamanan","Kontak simulasi untuk laporan gangguan lingkungan. Tidak untuk keadaan darurat nyata.","Nomor belum diatur"],
 ["Kontak darurat","Bantuan medis","Kontak simulasi. Gunakan layanan darurat resmi setempat jika membutuhkan bantuan.","Nomor belum diatur"],
 ["Kebersihan","Pengangkutan sampah","Letakkan kantong tertutup di titik pengumpulan masing-masing blok.","Senin, Rabu, Jumat · 07.00 WIB"],
 ["Keamanan","Jadwal ronda","Senin–Selasa Blok A, Rabu–Kamis Blok B, Jumat–Sabtu Blok C. Minggu tim gabungan.","Setiap malam · 22.00–01.00 WIB"],
 ["UMKM","Kebun Teras","Bibit tanaman dan pot daur ulang di kios taman.","Sabtu · 08.00–11.00 WIB"],
 ["UMKM","Dapur Tetangga","Aneka kue rumahan di bazar dekat balai warga.","Minggu · 08.00–12.00 WIB"]
 ].map(([group,title,body,detail],i)=>({id:"svc"+i,group,title,body,detail}));
}
function serviceLink(a){return /^\+?[1-9\d][\d -]{6,17}$/.test(a.detail)?`<a class="btn line" href="tel:${a.detail.replace(/[ -]/g,"")}">${icon("phone",17)}Telepon</a>`:""}
function agendaStrip(){
 if(!visible("informasi"))return "";
 const list=sortBy(allAgenda(),"tanggal").reverse().filter(a=>a.tanggal>=today());
 return `<div class="wrap agenda"><button data-calendar>${icon("calendar",19)} Agenda warga</button>${list.slice(0,2).map(a=>`<button data-calendar="${a.tanggal}"><b>${+a.tanggal.slice(8)} ${months[+a.tanggal.slice(5,7)-1]}</b> ${p(a.title)}</button>`).join("")}<a href="#/informasi/layanan">${icon("phone",17)} Layanan warga</a></div>`
}
let cal;
function calendar(date){
 cal=new Date(date.slice(0,7)+"-01T12:00:00");
 const y=cal.getFullYear(),m=cal.getMonth(),n=new Date(y,m+1,0).getDate(),prefix=y+"-"+String(m+1).padStart(2,"0")+"-";
 const rows=allAgenda().filter(a=>a.tanggal.startsWith(prefix)).sort((a,b)=>(a.tanggal+a.time).localeCompare(b.tanggal+b.time));
 dialog.className="schedule";
 dialog.innerHTML=`<div class="modal-head"><h2 id="dialog-title">Agenda warga</h2><button data-action="cancel" aria-label="Tutup">${icon("close")}</button></div><div class="form-body"><div class="monthbar"><button data-shift="-1" aria-label="Bulan sebelumnya">‹</button><b>${cal.toLocaleDateString("id-ID",{month:"long",year:"numeric"})}</b><button data-shift="1" aria-label="Bulan berikutnya">›</button></div>
 <div class="days">${"Sen Sel Rab Kam Jum Sab Min".split(" ").map(a=>`<b>${a}</b>`).join("")}${"<span></span>".repeat((cal.getDay()+6)%7)}${Array.from({length:n},(_,i)=>{const d=prefix+String(i+1).padStart(2,"0");return rows.some(a=>a.tanggal===d)?`<button data-date="${d}">${i+1}</button>`:`<span>${i+1}</span>`}).join("")}</div><small>Jadwal fiktif · WIB</small>${rows.map(a=>`<div class="event" data-when="${a.tanggal}"><strong>${p(a.title)}</strong><p>${shortDate(a.tanggal)} · ${p(a.time)} · ${p(a.place)}</p></div>`).join("")||"Belum ada agenda bulan ini."}</div>`;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
let slideTimer,paused=reduced.matches;
function resetSlides(){
 clearInterval(slideTimer);
 const b=$("[data-pause]");
 if(!b)return;
 b.textContent=paused?"▶":"Ⅱ";b.setAttribute("aria-label",paused?"Putar banner":"Jeda banner");
 if(!paused)slideTimer=setInterval(()=>{if(!document.hidden&&!dialog.open&&scrollY<190&&!$(".hero:focus-within")&&!$(".hero:hover")&&!$(".leaving"))changeSlide(S.slide+1)},6500)
}
let dark25=readData("portalNight25",false)===true;
function themeButton(){
 const root=document.documentElement;
 root.classList.toggle("night",dark25);
 const b=$(".theme");
 if(!b)return;
 if(!b.firstElementChild)b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><g class="day25"><circle cx="12" cy="12" r="5.1"/><path d="M12 1.5v2.3M12 20.2v2.3M1.5 12h2.3M20.2 12h2.3M4.57 4.57l1.65 1.65m11.56 11.56 1.65 1.65M4.57 19.43l1.65-1.65M17.78 6.22l1.65-1.65" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></g><g class="moon25"><path d="M20.9 15.2A9.6 9.6 0 0 1 8.8 3.1 9.6 9.6 0 1 0 20.9 15.2Z"/><path d="m16 2 1 3 3 1-3 1-1 3-1-3-3-1 3-1zm4 7 .65 1.85L22.5 11.5l-1.85.65L20 14l-.65-1.85-1.85-.65 1.85-.65Z"/></g></svg>';
 b.title=dark25?"Ganti ke mode terang":"Ganti ke mode gelap";
 b.setAttribute("aria-label",b.title);
}
function switchTheme25(b){
 dark25=!dark25;
 writeData("portalNight25",dark25);
 if(!document.startViewTransition||reduced.matches)return themeButton();
 const rect=b.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2;
 const style=document.documentElement.style;
 style.setProperty("--cx25",x+"px");style.setProperty("--cy25",y+"px");
 style.setProperty("--r25",Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+"px");
 try{document.startViewTransition(themeButton)}catch{themeButton()}
}
function album(a){
 const photos=[...new Set([a.image,...(a.photos||[])])];
 return `<div class="album"><div class="rail">${photos.map((x,i)=>`<img class="zoomable album-img" tabindex="0" role="button" src="${imageUrl(x,false)}" alt="${p(a.title)} · ${i+1} dari ${photos.length}">`).join("")}</div>${photos.length>1?`<div class="pager"><button data-step="-1" aria-label="Foto sebelumnya">‹</button><span>1 / ${photos.length}</span><button data-step="1" aria-label="Foto selanjutnya">›</button></div>`:""}</div>`
}
function albumFields(f,record){
 f.photos=[...(record.photos||[])];
 $(".form-body",f).insertAdjacentHTML("beforeend",'<fieldset><legend>Galeri tambahan · maksimal 6 foto</legend><div class="thumbs"></div><label>Tambahkan gambar<input type="file" multiple accept="image/webp,image/png,image/jpeg"></label><small>Berkas fiktif, maksimal 3 MB per foto.</small></fieldset>');
 const box=$(".thumbs",f),picker=$("input[type=file]",f);
 function update(){box.innerHTML=f.photos.map((x,i)=>`<button type="button" aria-label="Hapus foto ${i+1}" data-remove="${i}"><img src="${imageUrl(x)}"> ×</button>`).join("")}
 box.onclick=e=>{const b=e.target.closest("button");if(b){f.photos.splice(+b.dataset.remove,1);update()}};
 picker.onchange=async()=>{const submit=$('[type=submit]',f);submit.disabled=true;
 try{if(f.photos.length+picker.files.length>6)throw Error("Maksimal 6 foto tambahan.");for(const file of picker.files)f.photos.push(await media(file));$("#form-error").textContent=""}
 catch(e){$("#form-error").textContent=e.message}finally{picker.value="";update();submit.disabled=false}};
 update()
}
function comparison(){
 const latest=sortBy(data.transactions,"tanggal")[0]?.tanggal||today();
 const date=filter.to||filter.from||latest;
 const month=date.slice(0,7),prev=new Date(+month.slice(0,4),+month.slice(5)-2,1);
 const before=prev.getFullYear()+"-"+String(prev.getMonth()+1).padStart(2,"0");
 const vals=k=>computeLedger(data.transactions.filter(a=>a.tanggal.startsWith(k)),{fund:filter.fund});
 const cur=vals(month),old=vals(before);
 const label=k=>months[+k.slice(5)-1]+" "+k.slice(0,4);
 return `<section class="panel compare-month"><h3>Perbandingan bulan penuh</h3><p>${label(month)} dibanding ${label(before)} · ${funds[filter.fund]||"Semua dana"}</p>${["incoming","outgoing","net"].map((k,i)=>{let diff=cur[k]-old[k];return `<div class="delta"><b>${["Pemasukan","Pengeluaran","Selisih"][i]}</b><span>${V(cur[k])} <small>sebelumnya ${V(old[k])}</small></span><strong class="${diff===0?"":(diff>0)!==(i===1)?"masuk":"keluar"}">${i===2||!old[k]?(diff>0?"+":"")+V(diff):(diff>0?"+":"")+(diff/old[k]*100).toLocaleString("id-ID",{maximumFractionDigits:1})+"%"}</strong></div>`}).join("")}</section>`
}
document.addEventListener("scroll",e=>{const r=e.target;if(r.matches?.(".rail")&&r.nextElementSibling)$("span",r.nextElementSibling).textContent=(1+Math.round(r.scrollLeft/r.clientWidth))+" / "+r.children.length},true);
document.addEventListener("click",e=>{
 const b=e.target.closest("button,img");if(!b)return;
 const d=b.dataset;
 if(d.pause!==undefined){paused=!paused;b.blur();resetSlides()}
 if(d.calendar!==undefined)calendar(d.calendar||today());
 if(d.shift){cal.setMonth(cal.getMonth()+Number(d.shift));calendar(cal.getFullYear()+"-"+String(cal.getMonth()+1).padStart(2,"0"))}
 if(d.date)dialog.querySelectorAll(".event").forEach(el=>{el.classList.toggle("selected",el.dataset.when===d.date);if(el.dataset.when===d.date)el.scrollIntoView({block:"nearest"})})
 if(d.themeSwitch!==undefined)switchTheme25(b);
 if(d.step){const rail=$(".rail",b.closest(".album")),n=rail.children.length;rail.scrollTo({left:rail.clientWidth*((Math.round(rail.scrollLeft/rail.clientWidth)+Number(d.step)+n)%n),behavior:reduced.matches?"instant":"smooth"})}
 if(b.matches(".album-img")&&!dialog.open){dialog.className="zoom";dialog.innerHTML=`<button data-action="cancel" aria-label="Tutup gambar">${icon("close")}</button><img alt="${p(b.alt)}" src="${b.src}">`;dialog.showModal()}
 if(d.xlsx)spreadsheet(d.xlsx);
});

const headings=["Tanggal","Dana","Jenis","Keterangan","Nominal"];
function excelControls(){
 return `<div class="excel"><button class="btn pale" data-xlsx="import">${icon("file",18)}Impor Excel</button><button class="btn line" data-xlsx="export">${icon("download",18)}Ekspor semua</button><button class="link" data-xlsx="template">Unduh template</button></div>`
}
function workbook(rows){
 const zip=new JSZip(),ns="http://schemas.openxmlformats.org/",ss=ns+"spreadsheetml/2006/main",r=ns+"officeDocument/2006/relationships";
 const rel=(type,target)=>`<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${r}/${type}" Target="${target}"/></Relationships>`;
 zip.file("[Content_Types].xml",`<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`);
 zip.file("_rels/.rels",rel("officeDocument","xl/workbook.xml"));
 zip.file("xl/workbook.xml",`<workbook xmlns="${ss}" xmlns:r="${r}"><sheets><sheet name="Transaksi" sheetId="1" r:id="rId1"/></sheets></workbook>`);
 zip.file("xl/_rels/workbook.xml.rels",rel("worksheet","worksheets/sheet1.xml"));
 const values=[headings,...rows.map(t=>[t.tanggal,funds[t.dana],types[t.jenis],t.uraian,t.jumlah])];
 zip.file("xl/worksheets/sheet1.xml",`<worksheet xmlns="${ss}"><cols>${[18,24,20,48,22].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${values.map((row,i)=>`<row r="${i+1}">${row.map((v,j)=>`<c r="${"ABCDE"[j]}${i+1}" ${typeof v==="number"?`t="n"><v>${v}</v>`:`t="inlineStr"><is><t>${p(v)}</t></is>`}</c>`).join("")}</row>`).join("")}</sheetData><autoFilter ref="A1:E${values.length}"/></worksheet>`);
 return zip.generateAsync({type:"blob",compression:"DEFLATE",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})
}
function parseRows(table,existing){
 const result=[],errors=[],key=t=>JSON.stringify([t.tanggal,t.dana,t.jenis,t.uraian.trim().toLowerCase(),t.jumlah]),seen=new Set(existing.map(key));
 let duplicates=0;
 if(!table.length||!headings.every((v,i)=>table[0].values[i]?.toLowerCase()===v.toLowerCase()))throw Error("Judul kolom tidak sesuai template.");
 const lookup=(obj,v)=>Object.keys(obj).find(k=>[k,obj[k].toLowerCase()].includes(v?.toLowerCase()));
 for(const {line,values} of table.slice(1)){
 let [tanggal,d,j,uraian,amount]=values;
 if(/^\d{4,6}$/.test(tanggal))tanggal=new Date((+tanggal-25569)*86400000).toISOString().slice(0,10);
 const row={tanggal,dana:lookup(funds,d),jenis:lookup(types,j),uraian,jumlah:parseAmount(amount||""),id:crypto.randomUUID()};
 if(!validDate(tanggal)||!row.dana||!row.jenis||!uraian||uraian.length>120||!row.jumlah){errors.push(line);continue}
 if(seen.has(key(row))){duplicates++;continue}
 seen.add(key(row));result.push(row)
 }
 if(errors.length)throw Error("Periksa tanggal, dana, jenis, keterangan atau nominal pada baris "+errors.slice(0,15).join(", ")+". Belum ada data disimpan.");
 if(!Number.isSafeInteger([...existing,...result].reduce((a,t)=>a+t.jumlah,0)))throw Error("Jumlah terlalu besar.");
 return {result,duplicates}
}
async function readWorkbook(file){
 if(file.size>2000000||!file.name.toLowerCase().endsWith(".xlsx"))throw Error("Gunakan file .xlsx maksimal 2 MB.");
 const zip=await JSZip.loadAsync(await file.arrayBuffer());
 const xml=async name=>{
 const entry=zip.file(name);
 if(!entry||entry._data.uncompressedSize>5000000)throw Error("Periksa ukuran dan format sheet pertama.");
 const doc=new DOMParser().parseFromString(await entry.async("string"),"application/xml");
 if(doc.doctype||doc.querySelector("parsererror"))throw Error("File tidak valid.");return doc
 };
 const strings=zip.file("xl/sharedStrings.xml")?[...(await xml("xl/sharedStrings.xml")).querySelectorAll("si")].map(s=>s.textContent):[];
 const doc=await xml("xl/worksheets/sheet1.xml");
 if(doc.querySelector("f"))throw Error("Gunakan nilai saja tanpa rumus.");
 const table=[...doc.querySelectorAll("sheetData row")].map(r=>{
 let values=[];
 for(const c of r.querySelectorAll("c")){
 const col=c.getAttribute("r")?.replace(/\d/g,"");
 if(!/^[A-E]$/.test(col))continue;
 const v=c.querySelector("v,is")?.textContent||"";
 values["ABCDE".indexOf(col)]=(c.getAttribute("t")==="s"?strings[+v]||"":v).trim()
 }
 return {line:r.getAttribute("r"),values}
 }).filter(r=>r.values.some(Boolean));
 if(table.length>1001)throw Error("Maksimal 1.000 baris per impor.");
 return parseRows(table,data.transactions)
}
async function spreadsheet(kind){
 if(!token)return;
 if(kind!=="import"){
 const link=document.createElement("a");link.href=URL.createObjectURL(await workbook(kind==="export"?data.transactions:[]));link.download=(kind==="export"?"Kas-Warga-":"Template-Kas-")+today()+".xlsx";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);return
 }
 const form=baseModal("Impor transaksi",`<p>Isi sheet pertama sesuai template. Tanggal YYYY-MM-DD, dana Kas Umum, Dana Kematian atau Kas Komunitas, jenis Pemasukan atau Pengeluaran. Nominal rupiah positif tanpa rumus. Maksimal 1.000 baris.</p><label>Pilih file .xlsx<input required type="file" accept=".xlsx"></label><div id="review"></div>`,"Simpan transaksi");
 const save=$('[type="submit"]',form),picker=$("input",form);save.disabled=true;let rows=[];
 picker.onchange=async()=>{
 save.disabled=true;rows=[];$("#form-error").textContent="";$("#review").textContent="";picker.disabled=true;
 try{
 const {result,duplicates}=await readWorkbook(picker.files[0]);rows=result;const totals=computeLedger(rows,freshFilters());
 $("#review").innerHTML=`<strong>${rows.length} transaksi baru · ${duplicates} duplikat dilewati</strong><p>Masuk ${V(totals.incoming)} · Keluar ${V(totals.outgoing)}</p><div class="review">${rows.map(a=>`<p>${a.tanggal} · ${funds[a.dana]} · ${p(a.uraian)} · ${types[a.jenis]} ${V(a.jumlah)}</p>`).join("")}</div>`;
 save.disabled=!rows.length
 }catch(err){$("#form-error").textContent=err.message}finally{picker.disabled=false}
 };
 form.onsubmit=e=>{e.preventDefault();if(rows.length){filter=freshFilters();commit({...data,transactions:[...rows,...data.transactions]},rows.length+" transaksi diimpor.")}}
}
