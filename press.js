(() => {
  'use strict';
  const E=window.PressEngine,$=id=>document.getElementById(id);
  const key='steam-prototypes-press-check-v1';
  const all=Object.fromEntries(E.jobs.map(j=>[j.id,j]));
  const load=()=>{try{
    const raw=JSON.parse(localStorage.getItem(key)||'{}');
    if(!raw||typeof raw!=='object')return {};
    return raw;
  }catch{return {};}};
  const store=load(), done={...store.done}, records={...store.records};
  let job=all[store.open]||E.jobs[0], proof=E.restore(job,records[job.id]), selected=job.plates[0].id, printed=false, grip=null;
  let playing=false;
  let timer=null, audio=null, sound=store.sound===true, undo=[];
  function save(){
    records[job.id]=proof;
    try{localStorage.setItem(key,JSON.stringify({open:job.id,done,records,sound}));}catch{}
  }
  function say(message,state=''){
    $('status').textContent=message;
    $('status').className='status'+(state?' '+state:'');
  }
  function vibratePrint(passed){
    // Short paper/roller accent synthesized locally; no media requests or autoplay.
    if(!sound||(!window.AudioContext&&!window.webkitAudioContext))return;
    try{
      audio??=new (window.AudioContext||window.webkitAudioContext)();
      audio.resume().catch(()=>{});
      const time=audio.currentTime+.015;
      const gain=audio.createGain(),o=audio.createOscillator();
      o.type='sine';o.frequency.setValueAtTime(155,time);
      o.frequency.exponentialRampToValueAtTime(75,time+.12);
      gain.gain.setValueAtTime(.045,time);
      gain.gain.exponentialRampToValueAtTime(.0001,time+.18);
      o.connect(gain).connect(audio.destination);
      o.start(time);o.stop(time+.2);
      if(passed)for(const [i,f] of [261.63,329.63,392].entries()){
        const osc=audio.createOscillator(),v=audio.createGain(),t=time+.1+i*.06;
        osc.frequency.setValueAtTime(f,t);v.gain.setValueAtTime(.026,t);
        v.gain.exponentialRampToValueAtTime(.0001,t+.42);
        osc.connect(v).connect(audio.destination);osc.start(t);osc.stop(t+.43);
      }
    }catch{}
  }
  function button(text,attrs={}){
    const el=document.createElement('button');el.type='button';el.textContent=text;
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
    return el;
  }
  function jobIndex(){return E.jobs.indexOf(job);}
  // Deterministic dots keep the art's ink grain crisp at tablet resolutions without external textures.
  let hash=11, dots='';
  for(let i=0;i<53;i++){
    hash=(hash*1664525+1013904223)>>>0;const x=Math.round(hash%530)/10;
    hash=(hash*1664525+1013904223)>>>0;const y=Math.round(hash%570)/10;
    dots+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%11===0?.83:i%5===0?.42:.26)+'"/>';
  }
  function renderSheet(result,isProof){
    const stamp=done[job.id]&&E.check(job,result).ok&&printed;
    const grain=isProof?'proof-grain':'target-grain';
    let gfx='<defs><pattern id="'+grain+'" width="53" height="57" patternUnits="userSpaceOnUse"><g fill="'+E.PAPER+'" opacity=".58">'+dots+'</g></pattern></defs><rect width="192" height="240" fill="'+E.PAPER+'"/>';
    if(isProof&&!printed)gfx+='<path d="M24 9v208M48 9v208M72 9v208M96 9v208M120 9v208M144 9v208M168 9v208M11 24h170M11 48h170M11 72h170M11 96h170M11 120h170M11 144h170M11 168h170M11 192h170M11 216h170" stroke="#a28d68" opacity=".33" stroke-width=".55" stroke-dasharray="1 3.6"/>';
    for(const id of result.stack){
      const q=job.plates.find(p=>p.id===id);
      gfx+=E.layer(q,result.plates[id]);
    }
    gfx+='<rect width="192" height="240" fill="url(#'+grain+')"/><path d="M12 16v-6h6m156 0h6v6m0 190v6h-6m-156 0h-6v-6" fill="none" stroke="#927959" stroke-width=".9"/>';
    if(isProof&&!printed){
      const s=result.plates[selected],cx=96+s.x*12,cy=120+s.y*12;
      gfx+='<path d="M'+(cx-6)+' '+cy+'h12m-6 -6v12" stroke="#687759" stroke-width="1.1" opacity=".8"/>';
    }
    gfx+='<path d="M15 222h162" stroke="#825f47" stroke-width=".7"/><text x="15" y="233" fill="#705945" font-size="6" font-family="monospace" letter-spacing="1.1">'+(isProof?'PRESS CHECK / PROOF':'PRESS CHECK / MASTER')+'</text><text x="177" text-anchor="end" y="233" fill="#705945" font-size="6" font-family="monospace">'+job.issue+'</text>';
    if(isProof&&stamp)gfx+='<g transform="rotate(-10 153 209)" fill="none" stroke="#9b4836"><rect x="131" y="203" width="45" height="12" rx="1" stroke-width=".8"/><text x="153" y="211" text-anchor="middle" fill="#9b4836" stroke="none" font-size="6" font-family="monospace" font-weight="bold">APPROVED</text></g>';
    return gfx;
  }
  function plateRole(index,total){return index===0?'First ink':index===total-1?'Last ink':'Middle ink';}
  function paintProof(){
    $('proof').innerHTML=renderSheet(proof,true);
    const ink=job.plates.find(q=>q.id===selected).name;
    $('moveCount').textContent='Moving: '+ink+' · '+(proof.moves===1?'1 move':proof.moves+' moves');
    const i=proof.stack.indexOf(selected);
    $('before').disabled=i===0;
    $('after').disabled=i===proof.stack.length-1;
  }
  function paintRack(restoreFocus){
    const rack=$('rack');
    rack.replaceChildren(...proof.stack.map((id,i)=>{
      const q=job.plates.find(p=>p.id===id), b=button('',{class:'plate','aria-pressed':String(id===selected),'data-plate':id});
      const s=document.createElement('span');s.className='swatch';s.setAttribute('aria-hidden','true');s.style.setProperty('--ink-color',q.color);
      const label=document.createElement('strong');label.textContent=q.name;
      const role=document.createElement('small');role.textContent=plateRole(i,proof.stack.length);
      b.style.setProperty('--ink-color',q.color);b.append(s,label,role);
      b.addEventListener('click',()=>select(id,false));
      return b;
    }));
    if(restoreFocus)rack.querySelector('[data-plate="'+selected+'"]').focus();
  }
  function paintJobs(){
    $('progress').textContent=E.jobs.filter(j=>done[j.id]).length+'/'+E.jobs.length+' stamped';
    $('jobs').replaceChildren(...E.jobs.map(j=>{
      const b=button('',{title:j.title,'aria-label':j.title+(done[j.id]?', approved':''),'aria-current':String(j===job),'data-job':j.id,class:done[j.id]?'done':''});
      const num=document.createElement('span'), title=document.createElement('strong'), mark=document.createElement('small');
      const specimen=document.createElementNS('http://www.w3.org/2000/svg','svg');
      specimen.setAttribute('class','specimen');specimen.setAttribute('viewBox','13 23 166 177');specimen.setAttribute('aria-hidden','true');
      const master=E.targetProof(j);specimen.innerHTML=master.stack.map(id=>{const q=j.plates.find(p=>p.id===id);return E.layer(q,master.plates[id]);}).join('');
      num.className='job-num';num.textContent=j.issue;title.textContent=j.title;mark.textContent=done[j.id]?'Stamped ✓':'Open ↗';
      b.append(num,specimen,title,mark);
      b.addEventListener('click',()=>enter(j));
      return b;
    }));
  }
  function notes(show){
    $('notes').hidden=!show;$('instructionsButton').setAttribute('aria-expanded',String(show));
  }
  function zoom(show){
    $('referenceButton').classList.toggle('enlarged',show);
    $('referenceButton').setAttribute('aria-expanded',String(show));
    $('referenceLabel').textContent=show?'Fold away −':'Original +';
  }
  function wipe(value){
    const v=Math.max(0,Math.min(100,Number(value)||0));
    $('wipe').value=v;$('sheets').style.setProperty('--wipe',v+'%');
    $('sheets').dataset.wiped=String(v>0&&v<100);
    $('wipe').setAttribute('aria-valuetext',v===0?'Your print only':v===100?'Signed original only':v+' percent original');
  }
  $('wipe').oninput=e=>wipe(e.target.value);
  function enter(j){
    if(j!==job)open(j);
    playing=true;notes(false);zoom(false);$('folio').hidden=true;$('station').hidden=false;
    document.body.classList.add('in-shop');$('exit').focus({preventScroll:true});
    try{if(!document.fullscreenElement && document.fullscreenEnabled!==false && document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});}catch{}
  }
  function leave(){
    save();playing=false;notes(false);zoom(false);$('folio').hidden=false;$('station').hidden=true;
    document.body.classList.remove('in-shop');$('resume').textContent='Return to press';$('resume').focus({preventScroll:true});
    try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});}catch{}
  }
  $('resume').onclick=()=>enter(job);$('exit').onclick=leave;
  $('instructionsButton').onclick=()=>{zoom(false);notes($('notes').hidden);if(!$('notes').hidden)$('closeNotes').focus();};
  $('closeNotes').onclick=()=>{notes(false);$('instructionsButton').focus();};
  $('referenceButton').onclick=()=>{notes(false);zoom($('referenceButton').getAttribute('aria-expanded')!=='true');};
  function select(id,focus){
    selected=id;
    for(const b of $('rack').buttons||$('rack').querySelectorAll('button')){
      const yes=b.dataset.plate===id;
      b.setAttribute('aria-pressed',String(yes));
      if(yes&&focus)b.focus();
    }
    paintProof();
  }
  function paintSound(){
    $('sound').setAttribute('aria-pressed',String(sound));
    $('sound').textContent=sound?'Sound on':'Sound off';
  }
  function paintAction(){
    $('undo').disabled=undo.length===0;
    const passed=printed&&E.check(job,proof).ok;
    $('next').hidden=!(passed&&jobIndex()+1<E.jobs.length);
    $('print').hidden=passed&&jobIndex()+1<E.jobs.length;
  }
  function open(next, persistPrior=true){
    if(persistPrior)save();
    notes(false);zoom(false);
    job=next;proof=E.restore(job,records[job.id]);selected=job.plates[0].id;printed=false;grip=null;undo=[];
    $('proof').classList.remove('dragging');
    $('issue').textContent='No. '+job.issue+' /';
    $('title').textContent=job.title;
    $('intro').textContent=job.intro;
    $('tip').textContent=job.tip;
    $('target').innerHTML=renderSheet(E.targetProof(job),false);
    $('comparison').innerHTML=$('target').innerHTML.replaceAll('target-grain','comparison-grain');wipe(0);
    $('target').setAttribute('aria-label','Reference poster: '+job.title);
    paintRack(false);paintProof();paintJobs();paintAction();save();
    say(job.id==='heron'?'Slide to see what’s off. Then drag the print or use the arrows.':'Slide to compare. Adjust the ink plates, then pull a proof.');
  }
  function edit(op,value){
    const focus=document.activeElement?.classList.contains('plate');
    const alreadyRecorded=op==='place'&&grip?.saved;
    const previous=alreadyRecorded?null:JSON.parse(JSON.stringify(proof));
    if(!E.apply(proof,selected,op,value))return false;
    wipe(0);
    if(previous){undo.push(previous);if(undo.length>50)undo.shift();}
    if(op==='place'&&grip)grip.saved=true;
    printed=false;
    if(op==='order')paintRack(focus);
    paintProof();paintAction();save();
    say('Pull a proof when the two prints match.');
    return true;
  }
  function nudge(dx,dy){
    const {x,y}=proof.plates[selected];edit('place',[x+dx,y+dy]);
  }
  function print(){
    const result=E.check(job,proof);
    wipe(0);printed=true;
    if(result.ok){
      done[job.id]=true;paintJobs();
      say(jobIndex()+1<E.jobs.length?'Approved. This edition is ready to print.':'Approved. That’s the last job in this edition.','good');
    }else{
      const notes=[];
      if(result.registration)notes.push('Some ink is out of place.');
      if(result.orientation)notes.push('A plate is facing the wrong way.');
      if(result.stack)notes.push('The inks overlap in the wrong order.');
      say(notes.join(' '),'try');
    }
    paintProof();paintAction();save();vibratePrint(result.ok);
    clearTimeout(timer);
    const chase=document.querySelector('.chase');
    chase.classList.remove('pulled');
    requestAnimationFrame(()=>{chase.classList.add('pulled');timer=setTimeout(()=>chase.classList.remove('pulled'),310);});
  }
  for(const b of document.querySelectorAll('[data-move]'))b.onclick=()=>nudge(...b.dataset.move.split(',').map(Number));
  $('turn').onclick=()=>edit('turn');$('mirror').onclick=()=>edit('mirror');
  $('before').onclick=()=>edit('order',-1);$('after').onclick=()=>edit('order',1);
  $('print').onclick=print;
  $('sound').onclick=()=>{sound=!sound;paintSound();save();if(sound)vibratePrint(false);};
  const settings=$('settingsDialog');
  $('settingsButton').onclick=()=>{
    $('restartConfirm').hidden=true;$('settingsMenu').hidden=false;
    settings.setAttribute('aria-labelledby','settingsTitle');settings.removeAttribute('aria-describedby');
    settings.showModal();$('settingsClose').focus();
  };
  $('restartPrompt').onclick=()=>{
    if(!settings.open)return;
    $('settingsMenu').hidden=true;$('restartConfirm').hidden=false;
    settings.setAttribute('aria-labelledby','restartTitle');settings.setAttribute('aria-describedby','restartDetail');
    $('restartCancel').focus();
  };
  $('settingsClose').onclick=$('restartCancel').onclick=()=>settings.close();
  settings.addEventListener('cancel',e=>{e.preventDefault();settings.close();});
  settings.addEventListener('click',e=>{if(e.target===settings)settings.close();});
  settings.addEventListener('close',()=>$('settingsButton').focus({preventScroll:true}));
  $('restartDo').onclick=()=>{
    if(!settings.open||$('restartConfirm').hidden)return;
    for(const id of Object.keys(done))delete done[id];
    for(const id of Object.keys(records))delete records[id];
    open(E.jobs[0],false);
    settings.close();
  };
  $('undo').onclick=()=>{
    if(!undo.length)return;
    proof=undo.pop();printed=false;wipe(0);
    paintRack(false);paintProof();paintAction();save();
    say('Last move undone.');
  };
  $('next').onclick=()=>{if(jobIndex()+1<E.jobs.length){open(E.jobs[jobIndex()+1]);$('rack').querySelector('.plate').focus({preventScroll:true});}};
  $('reset').onclick=()=>{
    proof=E.newProof(job);printed=false;undo=[];wipe(0);
    paintRack(false);paintProof();paintAction();save();
    say('Plates reset. Approved editions stay stamped.');
  };
  const board=$('proof');
  function release(e){
    if(!grip||grip.pid!==e.pointerId)return;
    grip=null;board.classList.remove('dragging');
    if(board.hasPointerCapture(e.pointerId))board.releasePointerCapture(e.pointerId);
  }
  board.addEventListener('pointerdown',e=>{
    if(grip||e.button!==0)return;
    wipe(0);
    const {x,y}=proof.plates[selected];
    grip={pid:e.pointerId,startX:e.clientX,startY:e.clientY,x,y};
    board.classList.add('dragging');board.setPointerCapture(e.pointerId);
  });
  board.addEventListener('pointermove',e=>{
    if(!grip||grip.pid!==e.pointerId)return;
    const factor=board.getBoundingClientRect().width/192*12;
    const dx=Math.round((e.clientX-grip.startX)/factor),dy=Math.round((e.clientY-grip.startY)/factor);
    edit('place',[grip.x+dx,grip.y+dy]);
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])board.addEventListener(name,release);
  addEventListener('keydown',e=>{
    if(!playing)return;
    if(e.key==='Escape'){
      if(!$('notes').hidden){notes(false);$('instructionsButton').focus();}
      else if($('referenceButton').getAttribute('aria-expanded')==='true'){zoom(false);$('referenceButton').focus();}
      else leave();
      e.preventDefault();return;
    }
    if(!$('notes').hidden||$('referenceButton').getAttribute('aria-expanded')==='true')return;
    if(e.altKey||e.metaKey||e.ctrlKey||e.target.closest('input, select, textarea, [contenteditable]'))return;
    let handled=true;
    switch(e.key.toLowerCase()){
      case 'arrowup': nudge(0,-1);break;
      case 'arrowdown': nudge(0,1);break;
      case 'arrowleft': nudge(-1,0);break;
      case 'arrowright': nudge(1,0);break;
      case 'r':edit('turn');break;
      case 'f':edit('mirror');break;
      case '[':edit('order',-1);break;
      case ']':edit('order',1);break;
      case '1':case '2':case '3':{const id=proof.stack[Number(e.key)-1];if(id)select(id,true);break;}
      default:handled=false;
    }
    if(handled)e.preventDefault();
  });
  const specimen=E.jobs[0], cover=E.targetProof(specimen);
  $('coverArt').innerHTML=cover.stack.map(id=>{
    const plate=specimen.plates.find(q=>q.id===id);
    return E.layer({...plate,color:id===cover.stack[0]?'#f7cf82':'#1c313c'},cover.plates[id]).split(E.PAPER).join('#a73e26');
  }).join('');
  paintSound();paintAction();open(job);
})();

/* Load the updater when a legacy cached shell requests this asset again. */
;(()=>{if(document.querySelector('script[src$="press-update.js"]'))return;const script=document.createElement('script');script.src=new URL('press-update.js',document.currentScript.src).href;document.head.append(script);})();
