{
const WA='918791697549';
const $=id=>document.getElementById(id);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function whenVisible(el,on,off){new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?on():off&&off()),{threshold:.12}).observe(el)}
const waUrl=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);

/* smooth scroll */
let lenis=null;
const phone=matchMedia('(max-width:700px)').matches,touch=matchMedia('(pointer:coarse)').matches;
if(window.Lenis&&!still&&!touch){lenis=new Lenis({lerp:.16,smoothWheel:true,wheelMultiplier:1.15,syncTouch:false});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href');if(id.length>1&&document.querySelector(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}})}

/* header */
const hdr=$('hdr');
const bgDark=y=>{const els=document.elementsFromPoint(innerWidth/2,y);for(const el of els){if(hdr.contains(el))continue;let n=el;while(n&&n!==document.documentElement){const c=getComputedStyle(n).backgroundColor,m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5)){return (+m[0]*299+ +m[1]*587+ +m[2]*114)/1000<128}n=n.parentElement}break}return false};
let hTick=false,hLast=-99;const hRun=()=>{hTick=false;hdr.classList.toggle('solid',scrollY>40);if(Math.abs(scrollY-hLast)<24&&hLast>=0)return;hLast=scrollY;hdr.classList.toggle('dk',bgDark(hdr.offsetHeight+2))};
const onS=()=>{if(!hTick){hTick=true;requestAnimationFrame(hRun)}};addEventListener('scroll',onS,{passive:true});addEventListener('scrollend',()=>{hLast=-99;onS()});hRun();
$('menuBtn').addEventListener('click',()=>{const o=$('mnav').classList.toggle('open');$('menuBtn').setAttribute('aria-expanded',o)});
$('mnav').addEventListener('click',e=>{if(e.target.closest('a'))$('mnav').classList.remove('open')});

/* reveal */
document.documentElement.classList.add('js');
const rvs=document.querySelectorAll('.rv');
if(still)rvs.forEach(r=>r.classList.add('in'));
else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -6% 0px'});rvs.forEach(r=>io.observe(r));setTimeout(()=>rvs.forEach(r=>r.classList.add('in')),4000)}

/* marquee */
if($('track')){const mq=['Custom CRM','Lead management','Follow-ups','Site visits','Team control','WhatsApp inbox','AI calling','Mobile app','3D and 360° add-ons'];$('track').innerHTML=[...mq,...mq].map(t=>`<span>${t}</span>`).join('')}

/* count-up */
for(const b of document.querySelectorAll('[data-count]'))whenVisible(b,()=>{if(b.dataset.done)return;b.dataset.done=1;const n=+b.dataset.count,suf=b.dataset.suf||'',t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1500);b.textContent=Math.round(n*(1-(1-p)**3)).toLocaleString('en-IN')+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});

/* chat demo */
if($('chat')){
  const convo=[['me','Hi, what is the price of the 3 BHK?'],['bot','Hello! Our 3 BHK is 1,363 sq ft, starting from ₹78 lakh. Here is the floor plan.'],['card','3 BHK floor plan · 1,363 sq ft<br>3 bedrooms · 2 toilets · park view'],['me','Is a site visit possible on Saturday?'],['bot','Yes! Saturday slots: 11 am, 2 pm or 4 pm. Which suits you?'],['me','11 am'],['bot','Done. Your visit is booked for Saturday 11 am. Our manager will meet you at the site office.']];
  let run=0;
  async function play(){const id=++run,box=$('chat');box.innerHTML='';
    for(const [who,txt] of convo){if(id!==run)return;
      if(who!=='me'){const t=document.createElement('div');t.className='typing';t.innerHTML='<i></i><i></i><i></i>';box.append(t);await wait(900);t.remove()}
      const b=document.createElement('div');b.className='bub '+(who==='me'?'me':'bot')+(who==='card'?' card':'');b.innerHTML=who==='card'?'<div>'+txt+'</div>':txt;box.append(b);
      while(box.scrollHeight>box.clientHeight&&box.firstChild)box.firstChild.remove();await wait(who==='me'?1100:1500)}
    await wait(3500);if(id===run)play()}
  whenVisible($('chat'),()=>{if(!$('chat').childElementCount)play()});
}

/* voice demo */
if($('wave')){
  const talk=[['AI','Namaste! I am calling about your enquiry for a 2 BHK. Is this a good time?'],['c','Haan, boliye.'],['AI','What budget are you looking at, and when do you plan to buy?'],['c','Around 60 lakh, within three months.'],['AI','Great. Can I book a site visit for you this Sunday at 11?'],['c','Yes, Sunday is fine.'],['AI','Booked. You will get the details on WhatsApp. Thank you!']];
  let run=0,talking=false;
  async function play(){const id=++run,box=$('lines');box.innerHTML='';const t0=Date.now();
    const tick=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);$('ctime').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},500);
    for(const [who,txt] of talk){if(id!==run)break;talking=who==='AI'?'ai':'c';
      const d=document.createElement('div');d.className='line'+(who==='c'?' c':'');d.innerHTML='<b>'+(who==='AI'?'AI':'Lead')+'</b>'+txt;box.append(d);
      while(box.children.length>4)box.firstChild.remove();await wait(1800+txt.length*25)}
    talking=false;clearInterval(tick);await wait(3000);if(id===run)play()}
  const wv=$('wave'),g=wv.getContext('2d');
  const draw=t=>{const W=wv.clientWidth,H=wv.clientHeight,dpr=Math.min(devicePixelRatio||1,2);if(wv.width!==W*dpr){wv.width=W*dpr;wv.height=H*dpr}
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);const n=Math.floor(W/7);
    for(let i=0;i<n;i++){const amp=talking?(.25+.75*Math.abs(Math.sin(i*.35+t*.008)*Math.sin(i*.11+t*.003))):.06;const h=Math.max(3,amp*H*.9);g.fillStyle=talking==='c'?'#8fb0ff':'#ff5b22';g.fillRect(i*7,(H-h)/2,4,h)}};
  let on=false;const loop=t=>{if(!on)return;draw(t);requestAnimationFrame(loop)};
  whenVisible(wv,()=>{if(!on){on=true;requestAnimationFrame(loop)}if(!$('lines').childElementCount)play()},()=>{on=false});
}

/* CRM demo */
if($('dash')){
  const srcs=[['Facebook ads',58],['Website',37],['Portals',29],['WhatsApp',16],['Referrals',8]];
  $('src').innerHTML=srcs.map(s=>`<div><span>${s[0]}</span><em data-w="${s[1]/58*100}"></em><strong>${s[1]}</strong></div>`).join('');
  $('team').innerHTML=[['Rohit','14 visits this month',78],['Sana','11 visits this month',64],['Arjun','8 visits this month',45]].map(t=>`<div><b>${t[0]}</b><small>${t[1]}</small><em><i style="width:${t[2]}%"></i></em></div>`).join('');
  const L=[
   {n:'Rahul Sharma',need:'2 BHK, budget ₹60–70 lakh',src:'Facebook ad',st:'New',stage:0,who:'Rohit',tl:[['Today 10:42','Enquired from Facebook ad'],['Today 10:42','WhatsApp auto-reply sent with brochure'],['Today 10:47','AI called: interested, wants Sunday visit']]},
   {n:'Priya Mehta',need:'3 BHK, park facing',src:'Website',st:'Visit Sat 11 am',stage:2,who:'Sana',tl:[['Mon 6:15 pm','Downloaded price list on website'],['Mon 6:20 pm','AI called, visit booked'],['Tue 11:00','Reminder sent on WhatsApp']]},
   {n:'Amit Kumar',need:'Plot 200 sq yd',src:'Portal',st:'Called by AI',stage:1,who:'Arjun',tl:[['Yesterday','Lead from property portal'],['Yesterday','AI call: budget ₹45 lakh, buying in 2 months']]},
   {n:'Neha Gupta',need:'Villa, ready to move',src:'WhatsApp',st:'Visit Sun 4 pm',stage:2,who:'Rohit',tl:[['Sat','Messaged on WhatsApp at 11:40 pm'],['Sat','AI assistant answered and booked visit']]},
   {n:'Vikas Tyagi',need:'Office space 1,200 sq ft',src:'Referral',st:'Negotiation',stage:3,who:'Sana',tl:[['Last week','Site visit done'],['Mon','Price discussion, follow-up Friday']]},
   {n:'Kavita Rao',need:'2 BHK, rent',src:'Facebook ad',st:'New',stage:0,who:'Arjun',tl:[['Today 9:05','Enquired from Facebook ad'],['Today 9:05','WhatsApp auto-reply sent']]},
   {n:'Sanjay Verma',need:'3 BHK + study',src:'Website',st:'Booked',stage:3,who:'Rohit',tl:[['Last month','Visit done'],['Mon','Token amount received']]}];
  const cls=s=>s.startsWith('Visit')?'v':s==='New'?'n':'c';let cur=0;
  const showLeads=()=>{const q=($('lq').value||'').toLowerCase();const list=L.map((l,i)=>[l,i]).filter(([l])=>(l.n+' '+l.need+' '+l.src).toLowerCase().includes(q));
    $('leads').innerHTML=list.map(([l,i])=>`<button type="button" class="lrow" data-i="${i}" aria-pressed="${i===cur}"><span><b>${l.n}</b><small>${l.need} · ${l.src}</small></span><span class="st ${cls(l.st)}">${l.st}</span></button>`).join('')||'<p class="tnote">No lead matches that search.</p>';
    const l=L[cur];$('ldetail').innerHTML=`<h4>${l.n}</h4><div class="row"><span>${l.need}</span><span>Source: ${l.src}</span><span>Assigned: ${l.who}</span></div><div class="tl">${l.tl.map(t=>`<div><small>${t[0]}</small>${t[1]}</div>`).join('')}</div><div class="dacts"><span class="g">WhatsApp</span><span>Call</span><span>Book visit</span><span>Add note</span></div>`};
  $('lq').addEventListener('input',showLeads);
  $('leads').addEventListener('click',e=>{const b=e.target.closest('.lrow');if(b){cur=+b.dataset.i;showLeads()}});
  const stages=['New','Contacted','Visit booked','Closing'];
  const showPipe=()=>{$('pipe').innerHTML=stages.map((st,k)=>{const c=L.map((l,i)=>[l,i]).filter(([l])=>l.stage===k);return`<div class="col"><h5>${st}<span>${c.length}</span></h5>${c.map(([l,i])=>`<div class="card" data-i="${i}"><b>${l.n}</b><small>${l.need}</small></div>`).join('')}</div>`}).join('')};
  $('pipe').addEventListener('click',e=>{const c=e.target.closest('.card');if(c){cur=+c.dataset.i;sel('leadv')}});
  const todos=[['10:30','Call back Rahul Sharma','Rohit'],['11:00','Site visit: Priya Mehta','Sana'],['12:15','Send price list to Kavita Rao','Arjun'],['3:00','Negotiation call: Vikas Tyagi','Sana'],['4:00','Site visit: Neha Gupta','Rohit'],['6:00','Collect documents: Sanjay Verma','Rohit']];
  $('todo').innerHTML=todos.map((t,i)=>`<label><input type="checkbox"><span class="tm">${t[0]}</span><span>${t[1]}</span><em>${t[2]}</em></label>`).join('');
  const tnote=()=>{const d=$('todo').querySelectorAll('input:checked').length;$('tnote').textContent=d?d+' of '+todos.length+' follow-ups done today.':'Tick a task to mark it done. Reminders also go to each salesperson on WhatsApp.'};tnote();
  $('todo').addEventListener('change',e=>{if(e.target.type==='checkbox'){e.target.closest('label').classList.toggle('done',e.target.checked);tnote()}});
  const sel=id=>{for(const b of document.querySelectorAll('.tabs button'))b.setAttribute('aria-selected',b.dataset.t===id);for(const v of document.querySelectorAll('.view'))v.hidden=v.id!==id;if(id==='leadv')showLeads();if(id==='pipev')showPipe()};
  document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)sel(b.dataset.t)});
  showLeads();showPipe();
  whenVisible($('dash'),()=>{if($('dash').dataset.done)return;$('dash').dataset.done=1;
    for(const b of $('dash').querySelectorAll('.kpi b')){const n=+b.dataset.n,t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1400);b.textContent=Math.round(n*(1-(1-p)**3));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
    for(const e of $('src').querySelectorAll('em'))e.style.width=e.dataset.w+'%'});
}

/* case study screens */
if($('mods')){
  const mods=[
   ["Today's action",`<h4>Good morning, Rohit</h4><div class="tiles"><div class="tile"><b>12</b><small>Follow-ups due</small></div><div class="tile"><b>4</b><small>Site visits today</small></div><div class="tile"><b>7</b><small>New leads</small></div></div><div class="rowl"><span><b>Call back · Anil Bhati</b><small>Plot 120 sq m · Sector Delta 2</small></span><span class="pill o">11:00</span></div><div class="rowl"><span><b>Site visit · Meera Singh</b><small>3 BHK · Gaur City</small></span><span class="pill g">2:30</span></div><div class="rowl"><span><b>Negotiation · R. Khanna</b><small>Villa · Sector 150</small></span><span class="pill">5:00</span></div>`],
   ['Leads & matching',`<h4>Buyer: Meera Singh · BY-000214</h4><div class="rowl"><span><b>Wants</b><small>3 BHK · ₹80–95 lakh · Greater Noida West</small></span><span class="pill g">Interested</span></div><h4 style="margin-top:14px">Best matching properties</h4><div class="rowl"><span><b>GN-GC-041 · 3 BHK, 1,450 sq ft</b><small>Gaur City · ₹88 lakh</small></span><span class="pill g">96% match</span></div><div class="rowl"><span><b>GN-AS-017 · 3 BHK, 1,380 sq ft</b><small>Ace City · ₹84 lakh</small></span><span class="pill g">91% match</span></div><div class="rowl"><span><b>GN-PN-009 · 3 BHK, 1,520 sq ft</b><small>Panchsheel · ₹97 lakh</small></span><span class="pill o">78% match</span></div>`],
   ['Share pages & 360°',`<h4>Property page sent to buyer on WhatsApp</h4><div class="sharep"><div class="ph"><span class="b360">360° tour</span><b style="font-size:16px">3 BHK · 1,450 sq ft</b><span>Gaur City, Greater Noida West</span><b style="color:#e9a50b;font-size:18px">₹88 lakh</b></div><div><div class="rowl"><span><b>Photos</b><small>12 photos · 2 videos</small></span><span class="pill">Shown</span></div><div class="rowl"><span><b>Owner details</b><small>Never shown to buyers</small></span><span class="pill r">Hidden</span></div><div class="rowl"><span><b>Opened by buyer</b><small>Today 4:12 pm</small></span><span class="pill g">Seen</span></div></div></div>`],
   ['WhatsApp inbox',`<div class="wa2"><div class="lst"><div class="on"><b>Sunil K.</b><br><small>Is it still available?</small></div><div><b>Pooja R.</b><br><small>Send location please</small></div><div><b>Imran A.</b><br><small>Thanks!</small></div></div><div class="cv"><span class="tagb">AI bot replying · hands over to staff for price</span><div class="m">Is the 120 sq m plot in Delta 2 still available?</div><div class="m me">Yes, it is available. It is park facing with a 12 m road. Shall I share photos and book a visit?</div><div class="m">Yes please, Saturday.</div><div class="m me">Done. Our agent will confirm your Saturday visit shortly.</div></div></div>`],
   ['Attendance',`<h4>Attendance · Rohit · this month</h4><div class="tiles"><div class="tile"><b>21</b><small>Present</small></div><div class="tile"><b>2</b><small>Half day</small></div><div class="tile"><b>8h 40m</b><small>Avg working hours</small></div></div><div class="att">${'x,x,p,p,p,h,p,p,p,p,a,p,p,p,p,p,l,p,p,p,h,p,p,p,p,p,p,p,p,p'.split(',').map((c,i)=>c==='x'?'<span class="x"></span>':`<span class="${c==='p'?'':c}">${i-1}</span>`).join('')}</div><div class="rowl"><span><b>Checked in 9:52 am</b><small>GPS: office location confirmed</small></span><span class="pill g">On time</span></div>`],
   ['Team activity',`<h4>Team activity · today</h4><div class="rowl"><span><b>Rohit called Anil Bhati</b><small>4 min · recording attached · "Wants to see Sunday"</small></span><span class="pill g">Call</span></div><div class="rowl"><span><b>Sana shared GN-GC-041</b><small>With Meera Singh on WhatsApp</small></span><span class="pill">Share</span></div><div class="rowl"><span><b>Arjun logged a site visit</b><small>R. Khanna · liked the villa, price discussion next</small></span><span class="pill o">Visit</span></div><div class="rowl"><span><b>New portal lead assigned to Arjun</b><small>Kunal M. · 2 BHK rent · WhatsApp alert sent</small></span><span class="pill g">Lead</span></div>`]];
  $('mods').innerHTML=mods.map((m,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===0}">${m[0]}</button>`).join('');
  const show=i=>{for(const b of $('mods').children)b.setAttribute('aria-pressed',b.dataset.i==i);$('modName').textContent='· '+mods[i][0];$('modView').innerHTML=mods[i][1]};
  $('mods').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)});show(0);
}

/* calculator */
if($('cE')){
  const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
  const short=n=>n>=1e7?'₹'+(n/1e7).toFixed(2).replace(/\.?0+$/,'')+' Cr':n>=1e5?'₹'+(n/1e5).toFixed(1).replace(/\.0$/,'')+' lakh':inr(n);
  const calc=()=>{const E=+$('cE').value,Lp=+$('cL').value,C=+$('cC').value,V=+$('cV').value;
    $('oE').textContent=E;$('oL').textContent=Lp+'%';$('oC').textContent=C+'%';$('oV').textContent=short(V);
    const lost=E*Lp/100,sales=lost*C/100,loss=sales*V;
    $('oLoss').textContent=short(loss);$('oLossTxt').textContent=Math.round(lost)+' enquiries a month go cold. That is about '+sales.toFixed(1)+' sales you never see.';
    $('oGain').innerHTML='Recover even half with instant AI replies and calls: <b>'+short(loss/2)+' more profit every month</b>, '+short(loss*6)+' a year.'};
  for(const id of ['cE','cL','cC','cV'])$(id).addEventListener('input',calc);calc();
}

/* flow */
if($('nodes')){
  const steps=[['Enquiry','ad, website, portal'],['WhatsApp reply','in 5 seconds'],['Saved in CRM','with its source'],['AI calls lead','within 5 minutes'],['Visit booked','team alerted']];
  $('nodes').innerHTML=steps.map((s,i)=>{const x=110+i*220;return`<g><circle cx="${x}" cy="110" r="38" fill="#0b0c0f" stroke="${i%2?'#4d6bff':'#ff5b22'}" stroke-width="2"/><text x="${x}" y="116" text-anchor="middle" font-size="20">${i+1}</text><text x="${x}" y="176" text-anchor="middle">${s[0]}</text><text class="s" x="${x}" y="196" text-anchor="middle">${s[1]}</text></g>`}).join('');
  $('flowlist').innerHTML=steps.map((s,i)=>`<div><b>${i+1}</b><span><strong>${s[0]}</strong><br><span style="color:#a4a7ad">${s[1]}</span></span></div>`).join('');
}

/* contact form: start on the service of the page the visitor is on */
if($('w')){const pick={'crm':'Custom CRM','ai-agents':'WhatsApp AI chatbot','virtual-tours':'360° virtual tour','3d-websites':'3D website','plot-map':'Interactive plot map'}[location.pathname.split('/').filter(Boolean)[0]]||(location.pathname.split('/').filter(Boolean).length?'Not sure, show me everything':'Custom CRM');
  for(const o of $('w').options)if(o.text===pick){$('w').value=o.value;break}}

/* the WhatsApp button steps aside where the page already shows WhatsApp: the free demo box and the footer */
{const fab=document.querySelector('.fab'),spots=[...document.querySelectorAll('.cta, footer')];
  if(fab&&spots.length&&'IntersectionObserver' in window){const on=new Set();
    const io=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?on.add(e.target):on.delete(e.target);fab.classList.toggle('away',on.size>0)},{rootMargin:'0px 0px -15% 0px'});
    spots.forEach(x=>io.observe(x))}}

/* contact form */
if($('f')){
  $('f').addEventListener('submit',e=>{e.preventDefault();const n=$('n').value.trim();
    if(!n){$('m').textContent='Please add your name.';$('n').focus();return}
    const t='Hi Walkspace, I am '+n+($('c').value.trim()?' from '+$('c').value.trim():'')+'. I would like a free demo of: '+$('w').value+'.'+(($('d')&&$('d').value.trim())?' '+$('d').value.trim():'');
    const u=waUrl(t);const w=window.open(u,'_blank');if(!w)location.href=u;$('m').textContent='Opening WhatsApp…'});
}

/* ---------- 3D ---------- */
if(window.THREE){
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
const makeR=el=>{const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.outputEncoding=THREE.sRGBEncoding;el.prepend(R.domElement);return R};
const fit=(el,R,C)=>{const f=()=>{const w=el.clientWidth,h=el.clientHeight;R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix()};new ResizeObserver(f).observe(el);f()};

/* hero morph */
if($('morph'))try{
  const cv=$('morph'),R=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});R.setPixelRatio(phone?1:Math.min(devicePixelRatio||1,1.25));
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(42,1,.1,400);S.background=new THREE.Color(0x0b0c0f);C.position.set(0,6,48);
  const N=innerWidth<700?2000:6500;let sd=7;const rr=()=>(sd=sd*16807%2147483647)/2147483647;
  const city=new Float32Array(N*3),globe=new Float32Array(N*3),chat=new Float32Array(N*3),chart=new Float32Array(N*3);
  const blds=[[-9,-3,22,5,5],[-2,2,30,5.5,5.5],[6,-4,18,5,5],[12,3,25,4.5,4.5],[-15,4,13,4,4],[2,-9,11,6,4],[-6,9,15,4,4],[10,10,9,5,4]];
  const tot=blds.reduce((s,b)=>s+b[2]*(b[3]+b[4])*2+b[3]*b[4],0);let k=0;
  for(const [x,z,h,w,d] of blds){const share=Math.round(N*(h*(w+d)*2+w*d)/tot);
    for(let i=0;i<share&&k<N;i++,k++){const side=(w+d)*2*h,top=w*d;let px,py,pz;
      if(rr()<side/(side+top)){const p=rr()*(w+d)*2;py=Math.round(rr()*h/1.2)*1.2;
        if(p<w){px=x-w/2+p;pz=z-d/2}else if(p<w+d){px=x+w/2;pz=z-d/2+(p-w)}else if(p<2*w+d){px=x+w/2-(p-w-d);pz=z+d/2}else{px=x-w/2;pz=z+d/2-(p-2*w-d)}}
      else{px=x-w/2+rr()*w;py=h;pz=z-d/2+rr()*d}
      city.set([px,py-12,pz],k*3)}}
  for(;k<N;k++)city.set([(rr()-.5)*44,-12,(rr()-.5)*30],k*3);
  for(let i=0;i<N;i++){let u,v;if(i%3===0){u=rr();v=Math.round(rr()*12)/12}else if(i%3===1){u=Math.round(rr()*16)/16;v=rr()}else{u=rr();v=rr()}const th=u*Math.PI*2,ph=Math.acos(2*v-1);globe.set([15*Math.sin(ph)*Math.cos(th),15*Math.cos(ph),15*Math.sin(ph)*Math.sin(th)],i*3)}
  for(let i=0;i<N;i++){let x,y,z=(rr()-.5)*3;const t=rr();
    if(t<.72){const a=rr()*Math.PI*2,rad=Math.sqrt(rr());x=Math.cos(a)*rad*18;y=Math.sin(a)*rad*12+2;if(rr()<.35){x=Math.cos(a)*18;y=Math.sin(a)*12+2}}
    else if(t<.82){const s=rr();x=-10-s*6+rr()*2;y=-8-s*6}
    else{const dt=Math.floor(rr()*3),a=rr()*Math.PI*2,rad=Math.sqrt(rr())*2.4;x=(dt-1)*8+Math.cos(a)*rad;y=2+Math.sin(a)*rad;z+=4}
    chat.set([x*.9,y*.9,z],i*3)}
  const bars=[5,9,7,13,17,24];
  for(let i=0;i<N;i++){let x,y,z;if(rr()<.86){const b=Math.floor(rr()*6),h=bars[b];x=-17+b*6.6+(rr()-.5)*4.2;y=-13+rr()*h;z=(rr()-.5)*4.2;if(rr()<.3)y=-13+h}else{const s=rr();x=-19+s*38;y=-9+s*24+(rr()-.5)*.6;z=4}chart.set([x*.72,y*.72+2,z],i*3)}
  const shapes=[chart,chat,city,globe],pos=new Float32Array(N*3);pos.set(chart);
  const col=new Float32Array(N*3),co=lin(0xff5b22),cw=lin(0xfff1e8),cb=lin(0x4d6bff);
  for(let i=0;i<N;i++){const r=rr();const c=r<.55?co:r<.9?cw:cb;col.set([c.r,c.g,c.b],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
  const dot=document.createElement('canvas');dot.width=dot.height=64;const dg=dot.getContext('2d');const gr=dg.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');dg.fillStyle=gr;dg.fillRect(0,0,64,64);
  const P=new THREE.Points(g,new THREE.PointsMaterial({size:innerWidth<700?.5:.42,map:new THREE.CanvasTexture(dot),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));S.add(P);
  const rings=new THREE.Group();[20,24.5].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.04,6,240),new THREE.MeshBasicMaterial({color:i?0x4d6bff:0xff5b22,transparent:true,opacity:.35}));m.rotation.x=Math.PI/2+(i?.25:-.2);rings.add(m)});S.add(rings);
  const dust=new THREE.BufferGeometry(),DN=700,da=new Float32Array(DN*3);for(let i=0;i<DN;i++)da.set([(rr()-.5)*160,(rr()-.5)*90,(rr()-.5)*120-20],i*3);dust.setAttribute('position',new THREE.BufferAttribute(da,3));S.add(new THREE.Points(dust,new THREE.PointsMaterial({color:0x8c9099,size:.18,transparent:true,opacity:.5})));
  const size=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h;if(w>900)C.setViewOffset(w,h,-w*.22,0,w,h);else C.clearViewOffset();C.updateProjectionMatrix()};addEventListener('resize',size);size();
  let mx=0,my=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
  const caps=document.querySelectorAll('.cap'),prog=$('prog').children,hero=$('hero');let cur=-1,run=true,sm=0;const clock=new THREE.Clock();
  const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
  let odd=false;
  const frame=()=>{requestAnimationFrame(frame);if(!run)return;if(phone){odd=!odd;if(odd)return}const t=clock.getElapsedTime();let a,f,st;
    if(phone){const ph=(t/4.5)%4;a=Math.floor(ph);const fr=ph-a;f=ease(Math.min(1,Math.max(0,(fr-.6)/.4)));st=fr>.8?(a+1)%4:a}
    else{const r=hero.getBoundingClientRect(),span=Math.max(1,hero.offsetHeight-innerHeight);
      const target=Math.min(3,Math.max(0,-r.top/span*3.4));sm+=(target-sm)*.08;
      a=Math.min(2,Math.floor(sm));f=ease(Math.min(1,Math.max(0,(sm-a-.15)/.7)));st=Math.round(sm)}
    const A=shapes[a],B=shapes[(a+1)%4];if(st!==cur){cur=st;caps.forEach((c,i)=>c.classList.toggle('on',i===st));[...prog].forEach((p,i)=>p.classList.toggle('on',i===st))}
    const wob=still?0:.18;
    for(let i=0;i<N*3;i+=3){pos[i]=A[i]+(B[i]-A[i])*f+Math.sin(t*1.3+i*.013)*wob;pos[i+1]=A[i+1]+(B[i+1]-A[i+1])*f+Math.cos(t+i*.007)*wob;pos[i+2]=A[i+2]+(B[i+2]-A[i+2])*f}
    g.attributes.position.needsUpdate=true;mx+=(tx-mx)*.05;my+=(ty-my)*.05;
    P.rotation.y=(still?0:Math.sin(t*.22)*.55)+mx*.6;P.rotation.x=my*.25+(still?0:Math.sin(t*.17)*.06);rings.rotation.y=-t*.05;
    R.render(S,C)};
  frame();whenVisible(hero,()=>run=true,()=>run=false);
}catch(e){$('morph').style.background='radial-gradient(80% 70% at 70% 50%,#2a1a14,#0b0c0f)'}

/* tower explorer */
if($('towerStage')&&THREE.OrbitControls)try{
  const st=$('towerStage'),R=makeR(st),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(38,1,1,700),small=innerWidth<700;
  st.classList.add('tw');
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
  const pm=new THREE.PMREMGenerator(R);
  const envOf=(top,mid,bot,sunOn)=>{const g=new THREE.SphereGeometry(50,32,16),p=g.attributes.position,c=[],a=lin(top),b=lin(mid),d=lin(bot),t=new THREE.Color();
    for(let i=0;i<p.count;i++){const y=p.getY(i)/50;y>0?t.copy(b).lerp(a,Math.pow(y,.6)):t.copy(b).lerp(d,Math.min(1,-y*3));c.push(t.r,t.g,t.b)}
    g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));const sc=new THREE.Scene();sc.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
    if(sunOn){const s=new THREE.Mesh(new THREE.SphereGeometry(5,16,8),new THREE.MeshBasicMaterial({color:new THREE.Color(6,5.4,4.6)}));s.position.set(-28,30,24);sc.add(s)}
    return pm.fromScene(sc,.03).texture};
  const envDay=envOf(0x6f9fd8,0xeef1f2,0x6a675c,true),envNight=envOf(0x0a1330,0x232a44,0x07080b,false);
  const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.85,metalness:0},o||{}));
  const B=(w,h,d,m,x,y,z,cast=true,rec=true)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=rec;S.add(o);return o};
  const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;t.encoding=THREE.sRGBEncoding;return t};
  /* lights */
  const hemi=new THREE.HemisphereLight(0xdfeaff,0x3a3328,.5);S.add(hemi);
  const sun=new THREE.DirectionalLight(0xffe0bd,1.35);sun.position.set(-42,62,36);sun.castShadow=true;
  const ms=small?1024:2048;sun.shadow.mapSize.set(ms,ms);Object.assign(sun.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:5,far:220});sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;S.add(sun);
  /* materials */
  const mGround=M(0x3d403a),mRoad=M(0x2b2d31,{roughness:.95}),mLawn=M(0x4a7a37),mPave=M(0xbdb39f),mWall=M(0xebe4d6),mConc=M(0xf3eee5,{roughness:.65}),mDark=M(0x2a2e35,{roughness:.5,metalness:.4}),
    mLine=M(0xf2f2f2),mLobby=M(0x26323e,{roughness:.15,metalness:.6}),mWater=M(0x2fb7d6,{roughness:.08,metalness:.1,emissive:lin(0x2fd2f0),emissiveIntensity:0}),
    mRail=new THREE.MeshStandardMaterial({color:lin(0xcfe2ec),roughness:.1,metalness:.2,transparent:true,opacity:.45}),mLamp=M(0xfff4dd,{emissive:lin(0xffc778),emissiveIntensity:0}),
    mLeaf=M(0x4f8a3c,{flatShading:true}),mLeaf2=M(0x6c9e45,{flatShading:true}),mTrunk=M(0x6b4a33);
  /* site */
  B(600,1,600,mGround,0,-.5,0,false);B(66,.2,44,mLawn,0,.1,-2,false);
  B(600,.06,7,mRoad,0,.03,26,false);B(7,.06,600,mRoad,-40,.035,0,false);
  for(let x=-120;x<=120;x+=6)B(2.4,.02,.22,mLine,x,.07,26,false,false);
  B(29,.7,.35,mWall,-18.5,.55,20);B(29,.7,.35,mWall,18.5,.55,20);B(66,.7,.35,mWall,0,.55,-24);B(.35,.7,44,mWall,-33,.55,-2);B(.35,.7,44,mWall,33,.55,-2);
  B(1,2.4,1,mConc,-4.4,1.2,20);B(1,2.4,1,mConc,4.4,1.2,20);B(9.8,.35,1.2,mDark,0,2.55,20);B(8,.08,6,mPave,0,.08,23,false);
  B(60,.06,3,mPave,0,.23,16,false);B(3,.06,37,mPave,-29.5,.23,-3,false);B(3,.06,37,mPave,29.5,.23,-3,false);B(60,.06,3,mPave,0,.23,-21.5,false);B(3,.06,4,mPave,0,.23,18.5,false);
  B(14,.12,7.5,mPave,8,.26,-15,false);B(11.5,.08,5,mWater,8,.33,-15,false);
  B(9.4,.4,6.4,mConc,-6,.4,-15);B(8.6,2.6,5.6,mLobby,-6,1.9,-15);B(10.4,.32,7.4,mConc,-6,3.35,-15);
  for(let x=-66;x<=66;x+=12){if(Math.abs(x)<6)continue;B(.16,3.4,.16,mDark,x,1.7,22.8,true,false);const l=B(.9,.18,.5,mLamp,x,3.45,22.5,false,false)}
  /* towers */
  const names=['Tower A','Tower B','Tower C'],defs=[[-18,-4,18,9,9],[0,6,24,10,8],[18,-4,14,9,9]],FH=1.25,LOB=2.4,BASE=.33+LOB;
  let sd=19;const rr=()=>(sd=sd*16807%2147483647)/2147483647;
  const data=defs.map(d=>{const rows=[];for(let f=1;f<=d[2];f++)rows.push([0,1,2,3].map(()=>{const r=rr();return r<.45?'s':r<.58?'h':'a'}));return rows});
  const fs=(t,f)=>{const r=data[t][f-1];return r.includes('a')?'a':r.includes('h')?'h':'s'};
  const COLS=8;
  const glassMap=cv(512,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#a9c2d6');gr.addColorStop(1,'#587087');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,0,w,h*.35);g.fillStyle='#ece6db';for(let i=0;i<=COLS;i++)g.fillRect(i*w/COLS-3,0,6,h);g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3)});
  const glassMats=[0,1,2,3].map(()=>M(0xffffff,{map:glassMap,emissive:new THREE.Color(1,1,1),emissiveIntensity:0,roughness:.16,metalness:.3,
    emissiveMap:cv(512,64,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let i=0;i<COLS;i++)if(rr()<.5){g.fillStyle=rr()<.7?'#ffc977':'#fff0d2';g.fillRect(i*w/COLS+5,5,w/COLS-10,h-10)}})}));
  const selMat=M(0xff5b22,{emissive:lin(0xff5b22),emissiveIntensity:.6,roughness:.3});
  const stMat={a:M(0x2fd08a,{emissive:lin(0x2fd08a),emissiveIntensity:.7}),h:M(0xf2b53a,{emissive:lin(0xf2b53a),emissiveIntensity:.6}),s:M(0x6d717a)};
  const label=txt=>{const t=cv(256,64,(g,w,h)=>{g.fillStyle='rgba(11,12,15,.8)';g.beginPath();g.roundRect?g.roundRect(6,8,w-12,h-16,24):g.rect(6,8,w-12,h-16);g.fill();g.fillStyle='#fff';g.font='700 30px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+1)});
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true,toneMapped:false}));s.scale.set(9,2.25,1);s.renderOrder=9;return s};
  const pick=[],floors=[],bal=[],rail=[],o3=new THREE.Object3D(),mat4=(x,y,z)=>{o3.position.set(x,y,z);o3.updateMatrix();return o3.matrix.clone()};
  let avail=true;const stripOf=r=>avail?stMat[fs(r.t,r.f)]:mConc;
  defs.forEach(([x,z,n,w,d],t)=>{
    const H=n*FH,top=BASE+H,slabG=new THREE.BoxGeometry(w,.22,d),glassG=new THREE.BoxGeometry(w-.5,FH-.22,d-.5),stripG=new THREE.BoxGeometry(w+.1,.08,d+.1);
    B(w-.8,LOB,d-.8,mLobby,x,.2+LOB/2,z);B(w+1.4,.3,d+1.4,mConc,x,BASE-.15,z);
    floors[t]=[];
    for(let f=1;f<=n;f++){const y=BASE+(f-1)*FH;
      const sl=new THREE.Mesh(slabG,mConc);sl.position.set(x,y+.11,z);sl.castShadow=sl.receiveShadow=true;S.add(sl);
      const gl=new THREE.Mesh(glassG,glassMats[(f*7+t*3)%4]);gl.position.set(x,y+.22+(FH-.22)/2,z);gl.castShadow=gl.receiveShadow=true;S.add(gl);
      const r={t,f,glass:gl,base:gl.material,strip:null};const sp=new THREE.Mesh(stripG,null);sp.position.set(x,y+.13,z);S.add(sp);r.strip=sp;sp.material=stripOf(r);
      gl.userData=sl.userData=sp.userData={r};pick.push(gl,sl,sp);floors[t][f]=r;
      [-1,1].forEach(sz=>[-1,1].forEach(sx=>{bal.push(mat4(x+sx*w/4,y+.08,z+sz*(d/2+.6)));rail.push(mat4(x+sx*w/4,y+.42,z+sz*(d/2+1.17)))}));
    }
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>B(.7,H,.7,mConc,x+a*(w/2-.15),BASE+H/2,z+b*(d/2-.15)));
    B(.4,H,.55,mConc,x,BASE+H/2,z+d/2);B(.4,H,.55,mConc,x,BASE+H/2,z-d/2);
    B(w+.2,.55,d+.2,mConc,x,top+.27,z);B(w*.42,1.7,d*.36,mConc,x-w*.12,top+1.4,z);B(w*.86,.18,.18,mDark,x,top+2.6,z+d*.32);B(w*.86,.18,.18,mDark,x,top+2.6,z-d*.32);
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>B(.18,2.1,.18,mDark,x+a*w*.43,top+1.5,z+b*d*.32,true,false));
    const lb=label(names[t]);lb.position.set(x,top+4.4,z);S.add(lb);
  });
  const inst=(geo,m,list,cast)=>{const im=new THREE.InstancedMesh(geo,m,list.length);list.forEach((mx,i)=>im.setMatrixAt(i,mx));im.castShadow=cast;im.receiveShadow=true;S.add(im)};
  inst(new THREE.BoxGeometry(2.9,.16,1.2),mConc,bal,true);inst(new THREE.BoxGeometry(2.9,.55,.06),mRail,rail,false);
  /* trees */
  const trees=[],free=(x,z)=>{for(const [tx,tz,,w,d] of defs)if(Math.abs(x-tx)<w/2+2.6&&Math.abs(z-tz)<d/2+2.6)return false;
    if(Math.abs(x-8)<8.5&&Math.abs(z+15)<5)return false;if(Math.abs(x+6)<6.5&&Math.abs(z+15)<5)return false;if(Math.abs(z-16)<2.6||Math.abs(z+21.5)<2.4||Math.abs(Math.abs(x)-29.5)<2.4)return false;if(Math.abs(x)<2.6&&z>14)return false;return true};
  let tries=0;while(trees.length<(small?42:70)&&tries++<3000){const x=-31.5+rr()*63,z=-22.5+rr()*41;if(free(x,z))trees.push([x,z,.8+rr()*.7])}
  for(let x=-70;x<=70;x+=7){if(Math.abs(x)<7)continue;trees.push([x,22.6+ (Math.abs(x)%14?0:0),.9+rr()*.4])}
  const tk=[],c1=[],c2=[];trees.forEach(([x,z,s],i)=>{o3.position.set(x,.9*s,z);o3.scale.set(s,s,s);o3.rotation.set(0,rr()*6,0);o3.updateMatrix();tk.push(o3.matrix.clone());
    o3.position.set(x,(2.1+rr()*.4)*s,z);const k=s*(1+rr()*.25);o3.scale.set(k,k*1.15,k);o3.updateMatrix();(i%3?c1:c2).push(o3.matrix.clone())});
  o3.scale.set(1,1,1);o3.rotation.set(0,0,0);
  inst(new THREE.CylinderGeometry(.12,.18,1.8,6),mTrunk,tk,true);inst(new THREE.IcosahedronGeometry(1.15,1),mLeaf,c1,true);inst(new THREE.IcosahedronGeometry(1.15,1),mLeaf2,c2,true);
  /* controls */
  const O=new THREE.OrbitControls(C,R.domElement);R.domElement.style.touchAction='pan-y';O.enableZoom=false;O.enablePan=false;O.enableDamping=true;O.maxPolarAngle=1.38;O.minPolarAngle=.35;O.autoRotateSpeed=.55;
  O.addEventListener('start',()=>O.autoRotate=false);
  /* phones: a sideways drag turns the towers, an up or down swipe scrolls the page (the 3D library would block scrolling) */
  if(touch){let sx=0,sy=0,lx=0,dir=0;const yAx=new THREE.Vector3(0,1,0);
    st.addEventListener('touchstart',e=>{e.stopPropagation();if(e.touches.length!==1)return;sx=lx=e.touches[0].clientX;sy=e.touches[0].clientY;dir=0},{capture:true,passive:true});
    st.addEventListener('touchmove',e=>{e.stopPropagation();if(e.touches.length!==1||!O.enabled)return;const x=e.touches[0].clientX,y=e.touches[0].clientY;
      if(!dir){if(Math.abs(x-sx)<6&&Math.abs(y-sy)<6)return;dir=Math.abs(x-sx)>Math.abs(y-sy)?1:2;if(dir===1)O.autoRotate=false}
      if(dir!==1)return;const off=C.position.clone().sub(O.target).applyAxisAngle(yAx,-(x-lx)*2*Math.PI/st.clientHeight);lx=x;C.position.copy(O.target).add(off);O.update()},{capture:true,passive:true});
    st.addEventListener('touchend',e=>e.stopPropagation(),{capture:true,passive:true})}
  const P1=new THREE.Vector3(small?74:60,small?50:38,small?86:68),T1=new THREE.Vector3(0,small?13:14,0),P0=new THREE.Vector3(150,120,40),T0=new THREE.Vector3(0,2,0);
  C.position.copy(still?P1:P0);O.target.copy(still?T1:T0);O.enabled=still;O.autoRotate=false;fit(st,R,C);
  /* ui */
  const ui=document.createElement('div');ui.className='tctl';ui.innerHTML='<button type="button" data-m="0" aria-pressed="true">Day</button><button type="button" data-m="1" aria-pressed="false">Night</button><button type="button" data-a aria-pressed="true">Availability</button>';st.appendChild(ui);
  const setMode=n=>{S.environment=n?envNight:envDay;hemi.intensity=n?.1:.5;sun.intensity=n?.28:1.35;sun.color.set(n?0x9fb4ff:0xffe0bd);R.toneMappingExposure=n?.95:1;
    glassMats.forEach(m=>m.emissiveIntensity=n?1.25:0);mLamp.emissiveIntensity=n?2.4:0;mWater.emissiveIntensity=n?.45:0;mLobby.emissive=lin(n?0x3a2a14:0);mLobby.emissiveIntensity=n?1:0;
    S.fog=new THREE.Fog(lin(n?0x0d1222:0xdfe8ee),95,260);st.classList.toggle('night',!!n);ui.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===n))};
  setMode(0);
  ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m!=null)setMode(+b.dataset.m);else{avail=!avail;b.setAttribute('aria-pressed',avail);floors.flat().forEach(r=>{if(r&&r!==sel)r.strip.material=stripOf(r)})}});
  const types=['3 BHK','2 BHK','2 BHK','3 BHK'],sizes=['1,480','1,150','1,150','1,480'];
  let wa=$('flW');if(!wa){wa=document.createElement('a');wa.id='flW';wa.className='btn org flw';wa.target='_blank';wa.rel='noopener';$('flF').after(wa)}
  let sel=null;
  const choose=r=>{if(sel){sel.glass.material=sel.base;sel.strip.material=stripOf(sel)}sel=r;r.glass.material=selMat;r.strip.material=selMat;const {t,f}=r,row=data[t][f-1],fr=row.filter(s=>s==='a').length;
    $('flT').textContent=names[t]+', floor '+f;$('flM').textContent=(fr?fr+' of 4 units available':'Sold out on this floor')+' · sample data';
    $('flF').innerHTML=row.map((s,k)=>`<span class="${s}">${f}0${k+1}<br><small>${types[k]}<br>${s==='a'?'Free':s==='h'?'Hold':'Sold'}</small></span>`).join('');
    wa.textContent='Enquire about '+names[t]+', floor '+f;wa.href=waUrl(`Hi, I am interested in ${names[t]}, floor ${f}. Please share the available flats, floor plan and price.`)};
  const ray=new THREE.Raycaster(),v=new THREE.Vector2();let down=null;
  R.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
  R.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;const b=R.domElement.getBoundingClientRect();v.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(v,C);const h=ray.intersectObjects(pick)[0];if(h){O.autoRotate=false;choose(h.object.userData.r)}});
  choose(floors[1][14]);
  /* loop with drone fly-in */
  let run=false,ft=null,fly=still?1:0;const e3=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,tmp=new THREE.Vector3();
  const loop=now=>{if(!run)return;requestAnimationFrame(loop);
    if(fly<1){if(ft===null)ft=now;fly=Math.min(1,(now-ft)/3600);const k=e3(fly);tmp.lerpVectors(P0,P1,k);const a=(1-k)*1.1,c=Math.cos(a),s=Math.sin(a);C.position.set(tmp.x*c-tmp.z*s,tmp.y,tmp.x*s+tmp.z*c);O.target.lerpVectors(T0,T1,k);C.lookAt(O.target);
      if(fly===1){O.enabled=true;O.autoRotate=true;O.update()}}else O.update();
    R.render(S,C)};
  whenVisible(st,()=>{if(!run){run=true;requestAnimationFrame(loop)}},()=>{run=false});
}catch(e){console.error(e);$('towerStage').innerHTML='<span class="hint">3D needs a newer browser</span>'}

/* 360 */
if($('panoStage'))try{
  const st=$('panoStage'),R=makeR(st),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(75,1,1,1100);
  const geo=new THREE.SphereGeometry(500,60,40);geo.scale(-1,1,1);const tex=new THREE.TextureLoader().load(window.PANO||'');tex.encoding=THREE.sRGBEncoding;
  S.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex})));fit(st,R,C);
  let lon=90,lat=0,drag=false,auto=!still,sx=0,sy=0,sl=0,sa=0;const c=R.domElement;
  c.addEventListener('pointerdown',e=>{drag=true;auto=false;sx=e.clientX;sy=e.clientY;sl=lon;sa=lat;try{c.setPointerCapture(e.pointerId)}catch(_){}});
  c.addEventListener('pointermove',e=>{if(drag){lon=sl-(e.clientX-sx)*.15;lat=sa+(e.clientY-sy)*.15}});
  const up=()=>drag=false;c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  const tg=new THREE.Vector3();let run=false;
  const loop=()=>{if(!run)return;requestAnimationFrame(loop);if(auto&&!drag)lon+=.06;lat=Math.max(-85,Math.min(85,lat));const p=THREE.MathUtils.degToRad(90-lat),th=THREE.MathUtils.degToRad(lon);tg.set(500*Math.sin(p)*Math.cos(th),500*Math.cos(p),500*Math.sin(p)*Math.sin(th));C.lookAt(tg);R.render(S,C)};
  whenVisible(st,()=>{if(!run){run=true;loop()}},()=>{run=false});
}catch(e){$('panoStage').innerHTML='<span class="hint">360° needs a newer browser</span>'}
}
}
