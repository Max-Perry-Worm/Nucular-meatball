function apply(data){
  document.title=data.bandName||"Nuclear Meatball";
  const logo=document.querySelector("#logo"), fallback=document.querySelector("#brandFallback");
  if(data.logo){logo.src=data.logo;logo.hidden=false;fallback.hidden=true;}else{logo.hidden=true;fallback.hidden=false;}
  document.querySelector("#tickerText").textContent=data.marquee||"";
  document.querySelector(".ticker").style.setProperty("--speed",`${Math.max(5,Number(data.marqueeSpeed)||22)}s`);
  for(const [id,key] of [["toursTitle","toursTitle"],["aboutTitle","aboutTitle"],["aboutText","aboutText"],["reachTitle","reachTitle"],["reachText","reachText"],["footer","footerText"]]) document.getElementById(id).textContent=data[key]||"";
  const about=document.querySelector("#aboutImage"); if(data.aboutImage){about.src=data.aboutImage;about.hidden=false;}else about.hidden=true;
  if(data.backgroundImage) document.body.style.backgroundImage=`linear-gradient(#050505dd,#050505e8),url("${data.backgroundImage}")`;
  document.documentElement.style.setProperty("--red",data.accent||"#ff2525");
  document.documentElement.style.setProperty("--green",data.neon||"#6dff00");
  const list=document.querySelector("#tourList"); list.replaceChildren();
  (data.tours||[]).forEach(t=>{const row=document.createElement("article");row.className="tour";
    const info=document.createElement("span");info.textContent=[t.date,t.city,t.venue].filter(Boolean).join(" â ");row.append(info);
    if(t.ticketUrl){const a=document.createElement("a");a.href=t.ticketUrl;a.target="_blank";a.rel="noopener";a.textContent="TICKETS";row.append(a);}list.append(row);
  });
}
async function load(){
  try{
    const r=await fetch("content/site.json",{cache:"no-store"});
    if(!r.ok) throw new Error(`Content read failed (${r.status})`);
    apply(await r.json());
  }catch(e){document.querySelector("#formStatus").textContent="Site content could not load.";console.error(e);}
}
document.querySelector("#contactForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget, status=document.querySelector("#formStatus"), button=form.querySelector("button");
  button.disabled=true;
  status.textContent="Sendingâ¦";
  try{
    const r=await fetch("https://formspree.io/f/xaejkpak",{method:"POST",headers:{Accept:"application/json"},body:new FormData(form)});
    if(!r.ok) throw new Error(`Send failed (${r.status})`);
    form.reset();
    status.textContent="Message sent. Thanks for reaching out!";
  }catch(err){
    status.textContent="Sorry, the message could not be sent. Please try again later.";
    console.error(err);
  }finally{button.disabled=false;}
});
load();
