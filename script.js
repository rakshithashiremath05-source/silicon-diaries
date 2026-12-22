const CATEGORIES=["All","Analog Layout Design","Digital Layout Design","Mixed-Signal Design","Semiconductor Technology","Cadence Virtuoso","Physical Verification","Parasitic Extraction","VLSI Automation & AI","Tutorials and Technical Guides","Semiconductor Physics","Floorplanning","Routing","Verification","Fabrication","Packaging","Tape-Out Process","Industry News"];
let active="All";
const NEWS=[
["Advanced Nodes","Process technology keeps shrinking — but analog design gets harder","Smaller nodes bring speed and density, while matching, parasitics and reliability demand smarter layout than ever."],
["EDA & Automation","AI-assisted layout is changing how engineers explore floorplans","Automation helps with repetitive placement, routing checks and pattern generation, while engineers keep design judgement."],
["Analog & Mixed-Signal","Power management remains at the heart of every chip","Regulators, references, comparators and converters decide how efficiently a system uses energy."],
["Fabrication","From wafer to package: why the full flow matters","Lithography, deposition, etching, packaging and thermal design all shape final silicon performance."]];
const PROJECTS=[
["Analog Layout","Matching-Critical Resistor Ladder","Grouped segments, symmetry and gradient-aware placement for precision ladder networks.","Cadence Virtuoso • Calibre • Matching","Routing resistance vs. matching","Segmented placement with mirrored sections and controlled routing."],
["Mixed-Signal Layout","Voltage Reference & Comparator Blocks","Low-noise layout thinking for references, comparators and power-management circuits.","Virtuoso • DRC/LVS • PEX","Noise, offset and symmetry","Guard rings, common-centroid placement and clean signal routing."],
["Custom Layout Automation","Virtuoso SKILL Utilities","Small tools that check body connections and automate repetitive layout verification tasks.","SKILL • Virtuoso • Automation","Manual checking errors","Menu-driven checks with clear dialog reporting."],
["VLSI Tools and Utilities","Matching Pattern Gradient Checker","Interactive checker for first-order and second-order gradient cancellation in device arrays.","JavaScript • Gradient Analysis","Visualising mismatch risk","Instant pattern generation with numerical gradient feedback."]];
function fmt(d){return new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}
function readTime(p){return Math.max(2,Math.round(p.content.replace(/<[^>]+>/g," ").split(/\s+/).length/180))+" min read"}
function card(p,i){return `<article class="card" style="animation-delay:${i*0.07}s" onclick="openArticle('${p.slug}')"><div class="card-visual"></div><div class="meta">${fmt(p.date)} • ${p.category} • ${readTime(p)}</div><h3>${p.title}</h3><p>${p.excerpt}</p>${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</article>`}
function renderFilters(){document.getElementById("filters").innerHTML=CATEGORIES.map(c=>`<button class="filter ${c===active?'active':''}" onclick="setFilter('${c}')">${c}</button>`).join("")}
function setFilter(c){active=c;renderFilters();renderPosts()}
function renderPosts(){const q=document.getElementById("search").value.toLowerCase();
 const list=POSTS.filter(p=>(active==="All"||p.category===active||p.tags.includes(active))&&(!q||(p.title+p.excerpt+p.tags.join(" ")).toLowerCase().includes(q)));
 document.getElementById("featured").innerHTML=list.length?`<article class="card featured" onclick="openArticle('${list[0].slug}')"><div class="meta">FEATURED • ${list[0].category} • ${readTime(list[0])}</div><h3>${list[0].title}</h3><p>${list[0].excerpt}</p></article>`:"";
 document.getElementById("posts").innerHTML=list.map(card).join("");document.getElementById("empty").hidden=list.length>0}
function openArticle(slug){const p=POSTS.find(x=>x.slug===slug);if(!p)return;
 document.getElementById("articleContent").innerHTML=`<div class="meta">${fmt(p.date)} • ${p.category} • ${readTime(p)}</div><h2>${p.title}</h2>${p.content}${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}`;
 document.getElementById("articleModal").hidden=false;document.body.style.overflow="hidden"}
function closeArticle(){document.getElementById("articleModal").hidden=true;document.body.style.overflow=""}
document.getElementById("closeModal").onclick=closeArticle;
document.getElementById("articleModal").addEventListener("click",e=>{if(e.target.id==="articleModal")closeArticle()});
document.getElementById("search").addEventListener("input",renderPosts);
document.getElementById("newsGrid").innerHTML=NEWS.map((n,i)=>`<article class="card" style="animation-delay:${i*0.07}s"><div class="card-visual"></div><div class="meta">${n[0]}</div><h3>${n[1]}</h3><p>${n[2]}</p><span class="tag">Read more →</span></article>`).join("");
document.getElementById("projectGrid").innerHTML=PROJECTS.map((p,i)=>`<article class="card" style="animation-delay:${i*0.07}s"><div class="card-visual"></div><div class="meta">${p[0]}</div><h3>${p[1]}</h3><p>${p[2]}</p><p><strong>Tools:</strong> ${p[3]}</p><p><strong>Challenge:</strong> ${p[4]}</p><p><strong>Solution:</strong> ${p[5]}</p></article>`).join("");
renderFilters();renderPosts();
// loader, nav, reveal
window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("done"),650));
setTimeout(()=>document.getElementById("loader").classList.add("done"),1800);
const nav=document.getElementById("nav");addEventListener("scroll",()=>nav.classList.toggle("scrolled",scrollY>40),{passive:true});
document.getElementById("menuBtn").onclick=()=>document.querySelector("nav").classList.toggle("open");
document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>document.querySelector("nav").classList.remove("open"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
// chip parallax
const stage=document.getElementById("chipStage"),chip=document.getElementById("chip");
stage.addEventListener("mousemove",e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 chip.style.transform=`rotateY(${x*24}deg) rotateX(${-y*24}deg) translateZ(18px)`});
stage.addEventListener("mouseleave",()=>chip.style.transform="");
// canvas particles + traces
const cv=document.getElementById("bg"),ctx=cv.getContext("2d");let W,H,pts=[];
function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(90,W/14)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.4}))}
resize();addEventListener("resize",resize);
(function draw(){ctx.clearRect(0,0,W,H);pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
 ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle="rgba(103,232,249,.75)";ctx.fill()});
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
 if(d<125){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(56,189,248,${(1-d/125)*.22})`;ctx.stroke()}}
 requestAnimationFrame(draw)})();
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();
 document.getElementById("formMsg").textContent="Thank you — your message has been noted. Silicon Diaries will get back soon.";e.target.reset()});
