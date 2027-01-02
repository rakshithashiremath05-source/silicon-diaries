function fmt(d){return new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}
function readTime(p){return Math.max(2,Math.round(p.content.replace(/<[^>]+>/g," ").split(/\s+/).length/180))+" min read"}
const MAIN_SECTIONS=["Semiconductor Physics","Floorplanning","Routing","Verification","Tape-Out Process","Fabrication","Packaging","Industry News"];
const SECTION_IMAGES={"Semiconductor Physics":"images/semiconductor-physics.jpg","Floorplanning":"images/floorplanning.jpg","Routing":"images/routing.jpg","Verification":"images/verification.jpg","Tape-Out Process":"images/tape-out.jpg","Fabrication":"images/fabrication.jpg","Packaging":"images/packaging.jpg","Industry News":"images/industry-news.jpg"};
function renderSections(){
 document.getElementById("sectionGrid").innerHTML=MAIN_SECTIONS.map((name,i)=>{
  const count=POSTS.filter(p=>p.category===name).length;
  return `<article class="card section-card" style="animation-delay:${i*0.06}s">
   <button type="button" class="section-toggle" aria-expanded="false" aria-controls="dropdown-${i}" onclick="toggleSection(${i},'${name}')">
    <span class="card-visual"><img src="${SECTION_IMAGES[name]}" alt="${name}" loading="lazy"></span>
    <span class="meta">0${i+1}</span>
    <span class="section-name">${name}</span>
    <span class="section-count">${count} post${count===1?'':'s'} <span class="chevron" aria-hidden="true">▾</span></span>
   </button>
   <div class="dropdown-panel" id="dropdown-${i}" hidden></div>
  </article>`}).join("")}
function toggleSection(i,name){
 const panel=document.getElementById("dropdown-"+i);
 const toggle=panel.previousElementSibling;
 const opening=panel.hidden;
 // Accordion: close every other dropdown so subtopics show in one place only.
 document.querySelectorAll(".dropdown-panel").forEach(el=>{el.hidden=true;el.innerHTML=""});
 document.querySelectorAll(".section-toggle").forEach(el=>el.setAttribute("aria-expanded","false"));
 if(!opening)return;
 const list=POSTS.filter(p=>p.category===name);
 panel.innerHTML=list.length
  ? `<ul class="dropdown-list">${list.map(p=>`<li><button type="button" class="dropdown-topic" onclick="openArticle('${p.slug}')"><span class="meta">${fmt(p.date)}</span><span>${p.title}</span><span class="dropdown-read">Read blog →</span></button></li>`).join("")}</ul>`
  : `<p class="dropdown-empty">No topics yet in this section.</p>`;
 panel.hidden=false;
 toggle.setAttribute("aria-expanded","true")}
function openArticle(slug){const p=POSTS.find(x=>x.slug===slug);if(!p)return;
 document.getElementById("articleContent").innerHTML=`<div class="meta">${fmt(p.date)} • ${p.category} • ${readTime(p)}</div><h2>${p.title}</h2>${SECTION_IMAGES[p.category]?`<figure class="article-image"><img src="${SECTION_IMAGES[p.category]}" alt="${p.category}" loading="lazy"></figure>`:""}${p.content}${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}`;
 document.getElementById("articleModal").hidden=false;document.body.style.overflow="hidden"}
function closeArticle(){document.getElementById("articleModal").hidden=true;document.body.style.overflow=""}
document.getElementById("closeModal").onclick=closeArticle;
document.getElementById("articleModal").addEventListener("click",e=>{if(e.target.id==="articleModal")closeArticle()});

renderSections();
// loader, nav, reveal

const nav=document.getElementById("nav");addEventListener("scroll",()=>nav.classList.toggle("scrolled",scrollY>40),{passive:true});
document.getElementById("menuBtn").onclick=()=>document.querySelector("nav").classList.toggle("open");
document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>document.querySelector("nav").classList.remove("open"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
// chip parallax
const stage=document.getElementById("chipStage"),chip=document.getElementById("chip");
stage?.addEventListener("mousemove",e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 chip.style.transform=`rotateY(${x*24}deg) rotateX(${-y*24}deg) translateZ(18px)`});
stage?.addEventListener("mouseleave",()=>chip.style.transform="");
// canvas particles + traces
const cv=document.getElementById("bg"),ctx=cv?.getContext("2d");let W,H,pts=[];
function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(90,W/14)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.4}))}
if(cv&&ctx){resize();addEventListener("resize",resize);
(function draw(){ctx.clearRect(0,0,W,H);pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
 ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle="rgba(103,232,249,.75)";ctx.fill()});
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
 if(d<125){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(56,189,248,${(1-d/125)*.22})`;ctx.stroke()}}
 requestAnimationFrame(draw)})();}
document.getElementById("contactForm")?.addEventListener("submit",e=>{e.preventDefault();
 document.getElementById("formMsg").textContent="Thank you — your message has been noted. Silicon Diaries will get back soon.";e.target.reset()});
