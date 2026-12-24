'use strict';

// Only fictional records are used in the interactive example.
function initTransfer(panel) {
  const monday = [
    {name:'Mei Tan', email:'mei@example.com', note:'Review fractions.'},
    {name:'Ravi Das', email:'ravi@example.com', note:'Practise decimals.'},
    {name:'Jo Lim', email:'jo@example.com', note:'Ready for algebra.'}
  ];
  const wednesday = [
    {name:'Jo Lim', email:'jo@example.com'},
    {name:'Mei Tan', email:'mei@example.com'},
    {name:'Ravi Das', email:'ravi@example.com'}
  ];
  const fileIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 1h12l6 6v16H3Z" fill="#fff"/><path fill="#8ed6ae" d="M15 1v6h6Z"/><path d="M7 10h10v9H7ZM7 14.5h10m-6-4.5v9" fill="none" stroke="#166747" stroke-width="1.4"/></svg>`;
  function workbook(day, rows, label){
    return `<div class="workbook">
      <div class="workbook-name">${fileIcon}<strong>${day} class</strong><span>${label}</span></div>
      <table aria-label="${day} class · ${label}">
        <colgroup><col><col><col></colgroup>
        <thead><tr aria-hidden="true"><th></th><th>A</th><th>B</th></tr>
          <tr><td aria-hidden="true">1</td><th scope="col">Student</th><th scope="col">Teacher’s note</th></tr>
        </thead>
        <tbody>${rows.map((row,i)=>`<tr><td aria-hidden="true">${i+2}</td><th scope="row" title="${row.email}">${row.name}<span class="sr"> ${row.email}</span></th><td class="note-cell">${row.note||''}</td></tr>`).join('')}</tbody>
      </table>
    </div>`;
  }
  panel.innerHTML = `<div class="test-intro"><strong>Moving to Wednesday’s class</strong><span>Sample data</span></div>
    <div class="workbooks">
      ${workbook('Monday',monday,'Original')}
      <span class="flow-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" class="i"><path d="M3 12h18m-7-7 7 7-7 7"/></svg></span>
      ${workbook('Wednesday',wednesday,'New list')}
    </div>
    <div class="run-bar">
      <button class="run-code"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 2q0-1.5 1.6-.8l11 6.1q1 .7 0 1.4l-11 6.1Q2 15.5 2 14Z" fill="currentColor"/></svg>Run code</button>
      <button class="reset-code" disabled><svg viewBox="0 0 24 24" width="17" class="i" aria-hidden="true"><path d="M4 5v6h6M4 11a8.2 8.2 0 1 1 1.6 6"/></svg>Reset</button>
      <span class="sample-tag">Sample data</span>
      <span role="status"></span>
    </div>`;

  const run = panel.querySelector('.run-code');
  const reset = panel.querySelector('.reset-code');
  const status = panel.querySelector('[role=status]');
  const [source,destination] = panel.querySelectorAll('tbody');
  const hint = 'Copy Monday’s notes to Wednesday’s list.';
  status.textContent = hint;
  let timer;
  function clear(){
    clearTimeout(timer);
    panel.classList.remove('complete');
    panel.querySelectorAll('.matching,.copied').forEach(cell=>cell.classList.remove('matching','copied'));
    for(const row of destination.rows)row.cells[2].textContent='';
    run.disabled=false;
    reset.disabled=true;
    status.textContent=hint;
  }
  function showLists(){
    const viewport=panel.closest('.window-body');
    const panelBox=panel.getBoundingClientRect();
    const top=viewport.getBoundingClientRect().top+viewport.querySelector('.tools').offsetHeight+10;
    const bottom=viewport.getBoundingClientRect().bottom-8;
    if(panelBox.top<top || panelBox.bottom>bottom){
      const last=destination.getBoundingClientRect().bottom;
      viewport.scrollTop+=Math.max(panelBox.top-top,last-bottom);
    }
  }
  reset.onclick=()=>{clear();showLists();run.focus({preventScroll:true})};
  run.onclick=()=>{
    clear();
    reset.disabled=false;
    run.disabled=true;
    let count=0;
    const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:490;
    function step(i){
      if(!panel.isConnected)return;
      panel.querySelectorAll('.matching').forEach(row=>row.classList.remove('matching'));
      if(i===wednesday.length){
        panel.classList.add('complete');
        status.textContent=`${count} notes copied. Monday’s list is unchanged.`;
        run.disabled=false;
        return;
      }
      const student=wednesday[i];
      const matches=monday.filter(r=>r.name===student.name && r.email===student.email);
      const target=destination.rows[i];
      if(matches.length===1 && !target.cells[2].textContent){
        const record=matches[0];
        source.rows[monday.indexOf(record)].classList.add('matching');
        target.classList.add('matching');
        target.cells[2].textContent=record.note;
        target.cells[2].classList.add('copied');
        count++;
      }
      timer=setTimeout(()=>step(i+1),delay);
    }
    status.textContent='Matching students and copying notes…';
    showLists();
    timer=setTimeout(()=>step(0),delay/2);
  };
}

const exhibits = {
  cbc:[
    ['volunteer/cbc/sketch.webp','First draft','Annotated lavender I.M.P.A.C.T. shirt concepts with logo and sleeve placement notes.',822,619,1198,17],
    ['volunteer/cbc/design.webp','Final design','Front and back drawings of the magenta shirt with English and Chinese lettering.',538,619,1198,151],
    ['volunteer/cbc/shirts.webp','Shirt mockup','The front and back of the finished I.M.P.A.C.T. shirt design on a fabric mockup.',850,544,1195,0],
    ['volunteer/cbc/ark.webp','Noah’s Ark','Printed Noah’s Ark artwork with a rainbow and animals for Community Baptist Church.',1536,2048],
    ['volunteer/cbc/propresenter.webp','Live slides · ProPresenter','Two monitors at CBC show bilingual Chinese and English worship lyrics on the left and the ProPresenter slide controls on the right.',1152,1536]
  ],
  clcs:[
    ['volunteer/clcs/circus.webp','Photo backdrop','Hand-painted clown, stars and a girl on a paper backdrop with balloons in front.',600,800],
    ['volunteer/clcs/hall.webp','Entrance mural','A painted Welcome to Circus banner along the event hallway.',449,800]
  ],
  credentials:[
    ['achievements/sime-darby-2026.webp','Certificate of Achievement','Chow Hui Wen’s Certificate of Achievement for participating in the Sime Darby Property University Hackathon 2026.',1132,1600],
    ['achievements/trihack.webp','Certificate of participation','Chow Hui Wen’s certificate for the APU × ENSIIE × IQRA Cyber TriHack Challenge CTF, 25–26 July 2026.',1280,904],
    ['achievements/cyber-hero.webp','Workshop badge','APU Zero to Cyber Hero 2025 hands-on hacking workshop badge.',800,800]
  ],
  passenger:[
    ['projects/apu-goride/search-wireframe.jpeg','Search ride','Wireframe for choosing stops, date and time beside a map placeholder.',827,689],
    ['projects/apu-goride/details-wireframe.png','Ride details','Wireframe with a driver, vehicle, fare and Request Ride button.',655,528],
    ['projects/apu-goride/ride-search.jpeg','Implemented search page','Search fields beside the interactive map before selecting stops.',1252,537]
  ],
  bookstore:[
    ['projects/bookxcess/home-before.jpg','Homepage · Before','Original BookXcess homepage with banner ads and a dense row of new arrivals.',1080,771],
    ['projects/bookxcess/home-after.png','Homepage · After','Redesigned homepage with a top search bar, category shortcuts and a featured book.',1152,820],
    ['projects/bookxcess/results-before.jpg','Search results · Before','Original results for Atom showing a wide row of book covers.',1080,772],
    ['projects/bookxcess/results-after.png','Search results · After','Redesigned results with a filter panel for genre, language and price.',864,813],
    ['projects/bookxcess/detail-before.jpg','Book details · Before','Original Once Upon an Atom page with the description below the purchase options.',1080,771],
    ['projects/bookxcess/detail-after.png','Book details · After','Redesigned book page with a large cover, price, description and Add to Cart button.',1152,820]
  ]
};
const groupNames={cbc:'CBC',clcs:'CLCS',credentials:['Sime Darby Property','Cyber TriHack','Zero to Cyber Hero'],bookstore:'BookXcess',passenger:'APU GoRide'};
function imageFrame(item){
  const [file,,alt,w,h,full=w,x=0]=item;
  return `<span class="image-frame" style="aspect-ratio:${w}/${h}"><img width="${full}" height="${h}" style="width:${full/w*100}%;margin-left:-${x/w*100}%" src="assets/${file}" alt="${alt}"></span>`;
}
function thumb(group,i){
  const item=exhibits[group][i];
  const label=item[1];
  const text=group==='bookstore'?label.split(' · ')[1]:label;
  const end=group==='credentials'?'<small>View full size ↗</small>':'';
  return `<button class="picture" data-set="${group}" data-picture="${i}" aria-label="Enlarge ${label}" aria-haspopup="dialog">
    <span class="snapshot">${imageFrame(item)}</span><span class="picture-name">${text}${end}</span>
    <svg class="expand i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/></svg></button>`;
}
function bookPair(page){
  const start={home:0,results:2,detail:4}[page];
  return `<div class="book-pair">${thumb('bookstore',start)}${thumb('bookstore',start+1)}</div>`;
}

const rolesTemplate=document.getElementById('experience-content').content;
for(const group of ['cbc','clcs']){
  rolesTemplate.querySelector('[data-gallery="'+group+'"]').innerHTML=exhibits[group].map((_,i)=>thumb(group,i)).join('');
}
const proofTemplate=document.getElementById('achievements-content').content;
for(const [gallery,file] of Object.entries({sime:'achievements/sime-darby-2026.webp',workshop:'achievements/cyber-hero.webp',ctf:'achievements/trihack.webp'})){
  const index=exhibits.credentials.findIndex(([src])=>src===file);
  proofTemplate.querySelector('[data-gallery="'+gallery+'"]').innerHTML=thumb('credentials',index);
}

(function setupViewer(){
  const viewer=document.getElementById('viewer');
  const stage=viewer.querySelector('.photo-stage');
  const zoom=viewer.querySelector('[data-zoom]');
  let group,index;
  function setZoom(on){
    stage.classList.toggle('zoomed',on);
    zoom.setAttribute('aria-pressed',String(on));
    zoom.title=on?'Zoom out':'Zoom in';
    zoom.setAttribute('aria-label',zoom.title);
    stage.scrollTo(0,0);
    if(on)requestAnimationFrame(()=>{
      if(!stage.classList.contains('zoomed'))return;
      stage.scrollTo((stage.scrollWidth-stage.clientWidth)/2,(stage.scrollHeight-stage.clientHeight)/2);
    });
  }
  function display(i){
    const album=exhibits[group];
    index=(i+album.length)%album.length;
    const item=album[index],name=group==='credentials'?groupNames[group][index]:groupNames[group];
    viewer.querySelector('#photo-label').textContent=name+' · '+item[1];
    viewer.querySelector('.photo-nav span').textContent=(index+1)+' / '+album.length;
    stage.innerHTML=imageFrame(item);
    stage.style.setProperty('--ratio',item[3]/item[4]);
    setZoom(false);
  }
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('button[data-picture]');
    if(!trigger)return;
    group=trigger.dataset.set;
    display(Number(trigger.dataset.picture));
    viewer.showModal();
  });
  viewer.querySelector('[data-dismiss]').onclick=()=>viewer.close();
  viewer.querySelectorAll('[data-step]').forEach(button=>button.onclick=()=>display(index+Number(button.dataset.step)));
  zoom.onclick=()=>setZoom(!stage.classList.contains('zoomed'));
  stage.onclick=event=>{if(event.target.closest('.image-frame'))zoom.click()};
  viewer.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();
      display(index+(event.key==='ArrowLeft'?-1:1));
    }
  });
  viewer.addEventListener('click',event=>{
    if(event.target!==viewer)return;
    const r=viewer.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)viewer.close();
  });
})();
