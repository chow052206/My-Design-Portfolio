'use strict';
const $=(s,scope=document)=>scope.querySelector(s);
const $$=(s,scope=document)=>Array.from(scope.querySelectorAll(s));
const layer=$('#layer'), desk=$('#desk'), menu=$('#menu'), minimized=$('#minimized');
const mobile=matchMedia('(max-width:760px),(max-height:520px)');
const winMap=new Map(),lastFocus=new Map();
const apps={
  welcome:['Home','monitor','Home'],
  projects:['Selected Projects','folder','Selected Projects'],
  about:['About_me.txt','about','About me'],
  experience:['Experience.log','job','Experience'],
  volunteer:['Volunteer experience','vol','Volunteering'],
  achievements:['Achievements.log','award','Achievements'],
  resume:['CV_ChowHuiWen.pdf','pdf','Résumé.pdf'],
  contact:['Contact.eml','mail','Contact'],
  search:['Find files','folder','Search files'],
  help:['Help.txt','monitor','Help']
};
const keys=Object.keys(work);
const px=n=>'<svg aria-hidden="true" class="px '+n+'"><use href="assets/ui/icons.svg#'+n+'"/></svg>';
let front=null,z=5,alertTimer;
function notify(t){
  $('#notice').textContent=t;
  clearTimeout(alertTimer);alertTimer=setTimeout(()=>$('#notice').textContent='',2500);
}
function clock(){
 const d=new Date();
 $('#date').textContent=d.toLocaleDateString('en-GB',{timeZone:'Asia/Kuala_Lumpur',weekday:'short',day:'numeric',month:'short'});
 $('#clock').textContent=d.toLocaleTimeString('en-US',{timeZone:'Asia/Kuala_Lumpur',hour:'numeric',minute:'2-digit'});
}
clock();setInterval(clock,10000);
let audio,enabled=false;
function play(type){
  if(!enabled)return;
  try{
    audio??=new AudioContext();
    if(audio.state==='suspended')audio.resume();
    (type==='close'?[520,392]:[590,880]).forEach((tone,i)=>{
      const osc=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+.056*i;
      osc.type='triangle';osc.frequency.value=tone;
      v.gain.setValueAtTime(.075,t);v.gain.exponentialRampToValueAtTime(.0001,t+.11);
      osc.connect(v);v.connect(audio.destination);osc.start(t);osc.stop(t+.12);
    });
  }catch{enabled=false;notify('Sound unavailable')}
}
$('#sound').onclick=()=>{
  enabled=!enabled;
  play();
  const b=$('#sound');b.title='Turn sound '+(enabled?'off':'on');b.setAttribute('aria-label',b.title);
  b.setAttribute('aria-pressed',enabled);$('use',b).setAttribute('href',enabled?'#loud':'#quiet');
};
function active(w){
  if(front===w&&w&&!w.hidden)return;
  if(front)front.classList.remove('active');
  front=w;
  if(w){w.classList.add('active');w.style.zIndex=++z}
  if(z>900){
    let list=[...winMap.values()].sort((a,b)=>a.style.zIndex-b.style.zIndex);
    z=5;list.forEach(x=>x.style.zIndex=++z);
  }
  updateAccessibility();
}
function updateAccessibility(){
  const covered=mobile.matches&&front&&!front.hidden;
  for(const w of winMap.values()) w.inert=!!(covered&&w!==front);
  $$('.files').forEach(n=>n.inert=!!covered);
  $('#archive-home').inert=!!covered;
  $('.availability').inert=!!covered;
  desk.style.overflow=covered?'hidden':'';
}
function nearest(){
  const top=[...winMap.values()].filter(x=>!x.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];
  active(top||null);
}
function clamp(a,n,b){return Math.max(a,Math.min(n,b))}
function move(w,x,y){
  if(mobile.matches||w.classList.contains('max'))return;
  w.style.left=clamp(2,x,desk.clientWidth-w.offsetWidth-7)+'px';
  w.style.top=clamp(2,y,desk.clientHeight-w.offsetHeight-7)+'px';
}
function centre(w){
 if(mobile.matches)return;
 const step=([...winMap.values()].filter(x=>!x.hidden).length-1)%3;
 move(w,(desk.clientWidth-w.offsetWidth)/2+step*12,(desk.clientHeight-w.offsetHeight)*.425+step*8);
}
function arrange(){
 winMap.forEach(w=>{if(!w.hidden){w.classList.remove('max');setMaxTitle(w);centre(w)}});
 updateAccessibility();
}
function setMaxTitle(w){
 const b=$('[data-w=max]',w);
 b.title=w.classList.contains('max')?'Restore size':'Maximize'; b.setAttribute('aria-label',b.title);
}
function maximize(w){
 w.classList.toggle('max');setMaxTitle(w);
 if(!w.classList.contains('max'))move(w,w.offsetLeft,w.offsetTop);
}
function attachDrag(w){
 const handle=$('.title',w);
 let drag=null;
 handle.addEventListener('pointerdown',e=>{
   if(e.button!==0||e.target.closest('button')||w.classList.contains('max')||mobile.matches)return;
   drag=[e.clientX-w.offsetLeft,e.clientY-w.offsetTop];handle.setPointerCapture(e.pointerId);e.preventDefault();
 });
 handle.addEventListener('pointermove',e=>{if(drag)move(w,e.clientX-drag[0],e.clientY-drag[1])});
 handle.addEventListener('lostpointercapture',()=>drag=null);
 handle.addEventListener('dblclick',e=>{if(!e.target.closest('button')&&!mobile.matches)maximize(w)});
}
function discard(w,mini=false){
  if(!w||w.hidden)return;
  const id=w.dataset.id,task=$('[data-task="'+id+'"]');
  if(task)task.remove();
  if(mini){
    w.hidden=true;
    const b=document.createElement('button'); b.className='task';b.dataset.task=id;
    b.innerHTML=px(w.dataset.icon)+$('.title strong',w).textContent;
    b.title='Restore window';minimized.append(b);minimized.scrollLeft=minimized.scrollWidth;
  }else{
    w.remove();winMap.delete(id);
  }
  if(front===w)nearest();

  const ref=lastFocus.get(id);
  if(ref&&ref.isConnected&&!ref.closest('[hidden],[inert]')&&(!front||front.contains(ref)))ref.focus({preventScroll:true});
  else if(front)$('.window-body',front).focus({preventScroll:true});
  else $('.signature').focus({preventScroll:true});
  if(!mini)lastFocus.delete(id);
}
function makeWindow(id){
 const [title,icon]=apps[id]||['Selected Project','folder'];
 const w=document.createElement('section');w.className='window';w.dataset.id=id;w.dataset.icon=icon;
 w.setAttribute('aria-label',title);
 w.innerHTML='<div class="title">'+px(icon)+'<strong>'+title+'</strong><div class="controls"><button data-w="min" aria-label="Minimize" title="Minimize"></button><button data-w="max" aria-label="Maximize" title="Maximize"></button><button data-w="close" aria-label="Close" title="Close"></button></div></div><div class="window-body" tabindex="-1"></div>';
 if(id!=='case')$('.window-body',w).append($('#'+id+'-content').content.cloneNode(true));
 w.addEventListener('pointerdown',()=>active(w),true);
 w.addEventListener('focusin',()=>active(w));
 attachDrag(w);
 if(id==='about'){
   for(const mark of $$('.app-mark',w)){
     mark.addEventListener('pointerenter',event=>{
       if(event.pointerType==='mouse')mark.classList.add('pointed');
     });
     mark.addEventListener('pointerleave',()=>mark.classList.remove('pointed'));
   }
 }
 if(id==='achievements')$('.ctf',w).addEventListener('toggle',()=>{
   if(!w.hidden)move(w,w.offsetLeft,w.offsetTop);
 });
 winMap.set(id,w); layer.append(w);
 return w;
}
function detail(w,id){
  const item=work[id],next=keys[(keys.indexOf(id)+1)%keys.length],body=$('.window-body',w);
  w.dataset.project=id;w.setAttribute('aria-label',item.name);
  $('.title strong',w).textContent=item.name;
  body.innerHTML='<div class="tools"><button data-open="projects">'+px('folder')+'Selected Projects</button><span>Case study</span></div><div id="details" class="page"><h2>'+item.name+'</h2><p class="meta">'+item.meta+'</p>'+item.body+'<div style="margin-top:2rem"><button class="action" data-open="'+next+'">Next project · '+work[next].name+'</button></div></div>';
  if(id==='grades')initGrades($('.exam',body));
  if(id==='sheets')initTransfer($('.transfer',body));
  body.scrollTop=0;
}
function openApp(which,restore=false){
  if(which==='welcome'){
    showDesktop();
    desk.scrollTop=0;
    return;
  }
  const id=which==='volunteer'?'experience':keys.includes(which)?'case':which;
  if(!apps[id]&&id!=='case')return;
  const isNew=!winMap.has(id);
  const w=winMap.get(id)||makeWindow(id);
  if(!w.contains(document.activeElement)) lastFocus.set(id,document.activeElement);
  const wasHidden=w.hidden;
  w.hidden=false; $('[data-task="'+id+'"]')?.remove();
  if(id==='case'&&keys.includes(which))detail(w,which);
  active(w);
  if(isNew||(!mobile.matches&&!w.style.top))centre(w);
  else if(wasHidden||id==='case')move(w,w.offsetLeft,w.offsetTop);
  const body=$('.window-body',w);
  body.focus({preventScroll:true});play();
  if(id==='search'){results();$('#query',w).focus()}
  if(id==='experience'&&!restore)body.scrollTop=which==='volunteer'?$('#volunteering',w).offsetTop-body.offsetTop:0;
}
function showDesktop(){
 for(const w of winMap.values())if(!w.hidden)discard(w,true);
}
const findables=[...Object.entries(apps).filter(([k])=>k!=='search').map(([k,[title,icon,name]])=>[k,icon,name,title]),...Object.entries(work).map(([k,item])=>[k,'folder',item.name,item.meta])];
findables.find(a=>a[0]==='about').push('Diploma in ICT Specialism in Software Engineering APU Asia Pacific University tools skills software Figma Adobe Illustrator Photoshop React React Native TypeScript CSS');
findables.find(a=>a[0]==='grades').push('student marks grading average desktop exam result validation');
findables.find(a=>a[0]==='sheets').push('Student list automation workflow automation Google Apps Script data migration class list calling list excel spreadsheet run code');
findables.find(a=>a[0]==='achievements').push('Cyber TriHack Challenge CTF flags OSINT digital forensics cybersecurity 2026 Zero to Cyber Hero 2025 Sime Darby Property University hackathon Enclave certifications competitions certificate badge workshop participation');
findables.find(a=>a[0]==='volunteer').push('CLCS CBC Community Baptist Church Chinese Language Culture Society circus-themed escape room circus escape room shirt impact Noah’s Ark ProPresenter live slides');
findables.find(a=>a[0]==='bookxcess').push('Figma UI/UX book store shopping survey search filters online bookstore e-commerce');
findables.find(a=>a[0]==='ride').push('case study passenger research wireframes PHP JavaScript MySQL');
findables.find(a=>a[0]==='bookxcess').push('case study research wireframe');
function results(){
 const q=$('#query').value.toLowerCase().trim();
 const simplify=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const matches=findables.filter(r=>simplify(r.join(' ')).includes(simplify(q)));
 $('#results').innerHTML=matches.map(([k,icon,name])=>'<button data-open="'+k+'">'+px(icon)+name+'</button>').join('')||'<p>No matching files.</p>';
}
function hideMenu(){
 $$('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',false));menu.hidden=true;
}
function showMenu(b){
 const toggled=b.getAttribute('aria-expanded')==='true';hideMenu(); if(toggled)return;
 const type=b.dataset.menu;
 const entry=k=>'<button data-open="'+k+'">'+px(apps[k][1])+apps[k][2]+'</button>';
 const cmd=(cmd,title)=>'<button data-command="'+cmd+'">'+title+'</button>';
 menu.innerHTML=type==='file'?['welcome','projects','about','experience','volunteer','achievements','resume','contact'].map(entry).join('')+'<hr>'+entry('search'):
 type==='view'?cmd('desk','Show desktop')+cmd('restore','Restore all windows')+cmd('arrange','Arrange windows'):
 entry('help')+entry('contact');
 menu.hidden=false;b.setAttribute('aria-expanded',true);
 const r=b.getBoundingClientRect();menu.style.left=Math.min(innerWidth-menu.offsetWidth-6,r.left)+'px';menu.style.top=r.bottom+'px';
}
function filterProjects(type){
  let count=0;
  $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===type));
  $$('#projects article').forEach(a=>{
    a.hidden=type!=='all'&&!a.dataset.kind.split(' ').includes(type);
    if(!a.hidden)count++;
  });
  if($('#filecount'))$('#filecount').textContent=count+(count===1?' item':' items');
}
function command(name){
 if(name==='flip'){
    const card=$('.flip');
    card.setAttribute('aria-pressed',card.getAttribute('aria-pressed')!=='true');
    play();
 }

 if(name==='desk')showDesktop();
 if(name==='arrange')arrange();
 if(name==='restore'){for(const b of $$('.task'))openApp(b.dataset.task,true);if(!winMap.size)openApp('welcome')}
 if(name==='copy'){
   const a=$('.address a');
   const fallback=()=>{const range=document.createRange();range.selectNodeContents(a);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);notify('Email selected. Copy to save it.')};
   if(navigator.clipboard)navigator.clipboard.writeText(a.textContent).then(()=>notify('Email copied'),fallback);else fallback();
 }
}
document.addEventListener('input',e=>{if(e.target.id==='query')results()});
function hideSoftwareName(){
 const mark=$('.app-mark[aria-expanded=true]');
 if(mark)mark.setAttribute('aria-expanded','false');
 return mark;
}
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.app-mark[aria-expanded=true]'))hideSoftwareName();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 const previous=hideSoftwareName();
 if(b?.classList.contains('app-mark')){
   b.setAttribute('aria-expanded',String(b!==previous));
 }
 if(b?.dataset.menu){showMenu(b);return}
 hideMenu();
 if(e.target.matches('.pages img'))e.target.parentElement.classList.toggle('zoom');
 if(!b)return;
 const d=b.dataset,w=b.closest('.window');
 if(d.open){
   if(w?.dataset.id==='search')discard(w);
   if(w?.dataset.id==='case'&&d.open==='projects')discard(w);
   openApp(d.open);
 }
 if(d.task)openApp(d.task,true);
 if(d.command)command(d.command);
 if(d.w==='max')maximize(w);
 if(d.w==='min'||d.w==='close'){discard(w,d.w==='min');play('close')}
 if(d.filter){
   filterProjects(d.filter);
 }
 if(d.layout){
   $$('[data-layout]').forEach(x=>x.setAttribute('aria-pressed',x===b));
   $('#projects').classList.toggle('list',d.layout==='list');
 }
});
document.addEventListener('keydown',e=>{
 if($('#viewer').open)return;
 if(e.key==='Escape'){
   if(hideSoftwareName())return;
   if(!menu.hidden){$('[data-menu][aria-expanded=true]')?.focus();hideMenu()}
   else if(front)discard(front);
 }else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
   e.preventDefault();hideMenu();openApp('search')
 }else if(e.key==='Enter'&&e.target.id==='query')$('#results button')?.click();
 else if(!menu.hidden&&(e.key==='ArrowUp'||e.key==='ArrowDown')){
   e.preventDefault();let items=$$('button',menu);items[(items.indexOf(document.activeElement)+(e.key==='ArrowUp'?-1:1)+items.length)%items.length].focus()
 }
});
window.addEventListener('resize',()=>{
 hideMenu();
 for(const w of winMap.values())if(!w.hidden&&!mobile.matches&&!w.classList.contains('max'))centre(w);
 updateAccessibility();
});

// Link directly to individual pieces while keeping the ordinary desktop as the homepage.
function openLinkedFile(){
  const routes = new Map([
    ['#exam-grade-calculator','grades'], ['#student-record-transfer','sheets'], ['#bookxcess','bookxcess'], ['#apu-goride','ride'],
    ['#volunteer','volunteer'], ['#achievements','achievements'], ['#tools','about']
  ]);
  const id=routes.get(location.hash);
  if(id)openApp(id);
  if(id==='about'){
    const body=$('.window[data-id="about"] .window-body');
    if(body.clientHeight<$('.skills',body).offsetTop-body.offsetTop+126)body.scrollTop=body.scrollHeight;
  }
}
window.addEventListener('hashchange',openLinkedFile);
openLinkedFile();
