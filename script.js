const cfg = window.NM_CONFIG;
const api = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents`;
const headers = () => ({Authorization:`Bearer ${cfg.token}`,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"});
const enc = s => btoa(unescape(encodeURIComponent(s)));
const dec = s => decodeURIComponent(escape(atob(s.replace(/\n/g,""))));
async function getFile(path){
  const r=await fetch(`${api}/${path}?ref=${cfg.branch}`,{headers:headers()});
  if(!r.ok) throw new Error(`GitHub read failed (${r.status})`);
  const j=await r.json(); return {sha:j.sha,text:dec(j.content)};
}
async function putFile(path,content,message,sha){
  const body={message,content:enc(content),branch:cfg.branch}; if(sha) body.sha=sha;
  const r=await fetch(`${api}/${path}`,{method:"PUT",headers:{...headers(),"Content-Type":"application/json"},body:JSON.stringify(body)});
  if(!r.ok) throw new Error(`GitHub write failed (${r.status}): ${await r.text()}`);
  return r.json();
}
function apply(data){
  document.title=data.bandName||"Nuclear Meatball";
  const logo=document.querySelector("#logo"), fallback=document.querySelector("#brandFallback");
  if(data.logo){logo.src=data.logo;logo.hidden=false;fallback.hidden=true;}else{logo.hidden=true;fallback.hidden=false;}
  document.querySelector("#tickerText").textContent=data.marquee||"";
  document.querySelector(".ticker").style.setProperty("--speed",`${Math.max(5,Number(data.marqueeSpeed)||22}s`);
  for(const [id,key] of [["toursTitle","toursTitle"],["aboutTitle","aboutTitle"],["aboutText","aboutText"],["reachTitle","reachTitle"],["reachText","reachText"],["footer","footerText"]]) document.getElementById(id).textContent=data[key]||"";
  const about=document.querySelector("#aboutImage"); if(data.aboutImage){about.src=data.aboutImage;about.hidden=false;}else about.hidden=true;
  if(data.backgroundImage) document.body.style.backgroundImage=`linear-gradient(#050505dd,#050505e8),url("${data.backgroundImage}")`;
  document.documentElement.style.setProperty("--red",data.accent||"#ff2525");
  document.documentElement.style.setProperty("--green",data.neon||"#6dff00");
  const list=document.querySelector("#tourList"); list.replaceChildren();
  (data.tours||[]).forEach(t=>{const row=document.createElement("article");row.className="tour";
    const info=document.createElement("span");info.textContent=[t.date,t.city,t.venue].filter(Boolean).join(" — ");row.append(info);
    if(t.ticketUrl){const a=document.createElement("a");a.href=t.ticketUrl;a.target="_blank";a.rel="noopener";a.textContent="TICKETS";row.append(a);}list.append(row);
  });
}
async function load(){try{const f=await getFile("content/site.json");apply(JSON.parse(f.text));}catch(e){document.querySelector("#formStatus").textContent="Site content could not load. Check GitHub configuration.";console.error(e);}}
document.querySelector("#contactForm").addEventListener("submit",async e=>{
  e.preventDefault();const form=e.currentTarget, status=document.querySelector("#formStatus"), fd=new FormData(form);
  const clean=v=>String(v||"").trim().replace(/\r/g,"");
  const name=clean(fd.get("name")),email=clean(fd.get("email")),message=clean(fd.get("message"));
  if(!name||!email||!message)return;
  status.textContent="Sending…";
  const body=`Name: ${name}\nEmail: ${email}\nDate: ${new Date().toISOString()}\n\nMessage:\n${message}\n`;
  const path=`reach-outs/reach-out-${Date.now()}.txt`;
  try{await putFile(path,body,"New anonymous Nuclear Meatball reach-out");form.reset();status.textContent="Message sent. Thanks for reaching out!";}
  catch(err){status.textContent="Sorry, the message could not be sent. Please try again later.";console.error(err);}
});
async function recordVisit(){

  try {
    let current=0, sha;
    try { const f=await getFile("visits.json"); current=Number(JSON.parse(f.text).count)||0; sha=f.sha; } catch(e) {}
    await putFile("visits.json",JSON.stringify({count:current+1,updatedAt:new Date().toISOString()},null,2),"Record website visit",sha);
  } catch(e) { console.warn("Visit counter update failed",e); }
}
load();
recordVisit();
