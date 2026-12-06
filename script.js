const $ = (s) => document.querySelector(s);
const esc = (v="") => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl = (u="") => /^(https?:|mailto:|tel:)/i.test(u) ? u : "#";
const p = SITE_DATA.profile;

function render(){
  document.title = `${p.name} | Academic & Research`;
  $("#heroIntro").textContent=p.intro; $("#aboutText").textContent=p.about;
  $("#profilePhoto").src=p.photo; $("#cvButton").href=p.cvUrl;
  $("#socialLinks").innerHTML=p.links.map(x=>`<a href="${safeUrl(x.url)}" target="_blank" rel="noopener">${esc(x.label)} ↗</a>`).join("");
  $("#quickStats").innerHTML=p.stats.map(x=>`<div class="stat"><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></div>`).join("");
  $("#educationList").innerHTML=p.education.map(x=>`<div class="timeline-item"><b>${esc(x.degree)}</b><span>${esc(x.place)} · ${esc(x.year)}</span></div>`).join("");
  $("#skillsList").innerHTML=p.skills.map(x=>`<span class="tag">${esc(x)}</span>`).join("");
  $("#positionCard").innerHTML=`<div class="position-name">${esc(p.title)}</div><div class="position-meta">${esc(p.affiliation)}<br>${esc(p.location)}</div>`;
  $("#researchCards").innerHTML=SITE_DATA.research.map((x,i)=>`<article class="research-card" data-number="${String(i+1).padStart(2,"0")}"><div class="research-icon">${esc(x.icon)}</div><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p></article>`).join("");
  $("#allPublicationsLink").href=p.links.find(x=>x.label==="Google Scholar")?.url || "#";
  $("#publicationList").innerHTML=SITE_DATA.publications.map(x=>`<article class="publication"><div class="pub-year">${esc(x.year)}</div><div><div class="pub-title">${esc(x.title)}</div><div class="pub-meta">${esc(x.authors)} · <i>${esc(x.journal)}</i></div></div><div class="pub-links"><a class="small-link" href="${safeUrl(x.url)}" target="_blank" rel="noopener">DOI / Article ↗</a></div></article>`).join("");
  $("#labName").textContent=p.labName; $("#labIntro").textContent=p.labIntro;
  $("#studentCount").textContent=SITE_DATA.students.length;
  const batches=[...new Set(SITE_DATA.students.map(s=>s.batch))].sort();
  $("#batchFilter").innerHTML='<option value="all">All batches</option>'+batches.map(b=>`<option value="${esc(b)}">${esc(b)} batch</option>`).join("");
  renderStudents();
  $("#studentSearch").addEventListener("input",renderStudents);
  $("#batchFilter").addEventListener("change",renderStudents);
  $("#fieldworkGrid").innerHTML=SITE_DATA.fieldwork.map((x,i)=>`<article class="field-card"><div class="field-cover"><img src="${esc(x.cover)}" alt="${esc(x.title)}" onerror="this.src='assets/images/field-placeholder.svg'"><span>${esc(x.location)}</span></div><div class="field-body"><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><div class="field-links">${(x.links||[]).map(l=>`<a class="small-link" href="${safeUrl(l.url)}" target="_blank" rel="noopener">${esc(l.label||"More ↗")}</a>`).join("")}</div></div></article>`).join("");
  renderGallery();
  const c=SITE_DATA.contact;
  $("#contactDetails").innerHTML=`<div class="contact-item"><span>Email</span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div><div class="contact-item"><span>Phone</span><a href="tel:${esc(c.phone.replace(/[^\d+]/g,""))}">${esc(c.phone)}</a></div><div class="contact-item"><span>Location</span><b>${esc(c.location)}</b></div><div class="contact-item"><span>LinkedIn</span><a href="${safeUrl(c.linkedin)}" target="_blank" rel="noopener">Connect on LinkedIn ↗</a></div>`;
  $("#year").textContent=new Date().getFullYear();
}
function renderStudents(){
  const q=$("#studentSearch").value.toLowerCase(), batch=$("#batchFilter").value;
  const list=SITE_DATA.students.filter(s=>(batch==="all"||s.batch===batch)&&[s.name,s.batch,s.position,s.thesis,...(s.interests||[])].join(" ").toLowerCase().includes(q));
  $("#studentGrid").innerHTML=list.length?list.map(s=>`<article class="student-card"><div class="student-photo"><img src="${esc(s.photo||"assets/images/student-placeholder.svg")}" alt="${esc(s.name)}" onerror="this.src='assets/images/student-placeholder.svg'"><span class="batch-chip">${esc(s.batch)} BATCH</span></div><div class="student-body"><h3>${esc(s.name)}</h3><div class="student-position">${esc(s.position||"Position not added")}</div><p class="student-thesis">${esc(s.thesis||"Thesis title to be added")}</p><div class="student-links">${s.paperUrl?`<a href="${safeUrl(s.paperUrl)}" target="_blank" rel="noopener">PAPER ↗</a>`:""}${s.profileUrl?`<a href="${safeUrl(s.profileUrl)}" target="_blank" rel="noopener">PROFILE ↗</a>`:""}</div></div></article>`).join(""):'<p>No student profiles match this search.</p>';
}
let galleryItems=[];
function renderGallery(){
  const cats=["All",...new Set(SITE_DATA.gallery.map(x=>x.category||"Other"))];
  $("#galleryFilters").innerHTML=cats.map((c,i)=>`<button class="filter-btn ${i===0?"active":""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  $("#galleryFilters").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{ $("#galleryFilters .active").classList.remove("active");b.classList.add("active");drawGallery(b.dataset.cat); }));
  drawGallery("All");
}
function drawGallery(cat){
  galleryItems=SITE_DATA.gallery.filter(x=>cat==="All"||x.category===cat);
  $("#galleryGrid").innerHTML=galleryItems.map((x,i)=>`<button class="gallery-item" data-index="${i}" aria-label="View ${esc(x.caption)}"><img src="${esc(x.src)}" alt="${esc(x.caption)}" onerror="this.src='assets/images/gallery-placeholder.svg'"><span class="gallery-caption">${esc(x.caption)}</span></button>`).join("");
  $("#galleryGrid").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>openLightbox(Number(b.dataset.index))));
}
function openLightbox(i){const x=galleryItems[i];if(!x)return;$("#lightboxImage").src=x.src;$("#lightboxCaption").textContent=x.caption||"";$("#lightbox").classList.add("open");$("#lightbox").setAttribute("aria-hidden","false");$("#lightbox").dataset.index=i;}
function closeLightbox(){$("#lightbox").classList.remove("open");$("#lightbox").setAttribute("aria-hidden","true");}
$("#lightboxClose").addEventListener("click",closeLightbox);
$("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLightbox();});
$("#lightboxPrev").addEventListener("click",()=>{let i=(Number($("#lightbox").dataset.index)-1+galleryItems.length)%galleryItems.length;openLightbox(i);});
$("#lightboxNext").addEventListener("click",()=>{let i=(Number($("#lightbox").dataset.index)+1)%galleryItems.length;openLightbox(i);});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox();});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
render();