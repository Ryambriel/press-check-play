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
  const store=load(), done={...store.done}, records={...store.records}, best={...store.best};
  let job=all[store.open]||E.jobs[0], proof=E.restore(job,records[job.id]), selected=job.plates[0].id, printed=false, grip=null, misses=0;
  const MAX_PULLS=3, exhausted=()=>misses>=MAX_PULLS;
  let playing=false,ranked=true,enteredFromShelf=false;
  const minimumById=Object.fromEntries(E.jobs.map(j=>[j.id,E.minimumMoves(j)]));
  let timer=null, audio=null, sound=store.sound===true, undo=[];
  // A work slip remembers the last 50 physical adjustments. Store just the
  // inverse operation, not a stack of complete five-ink boards in localStorage.
  const UNDO_LIMIT=50;
  function pushBack(step){undo.push(step);if(undo.length>UNDO_LIMIT)undo.shift();}
  function ticket(id,op,value){
    const plate=proof.plates[id];
    if(op==='place')return ['p',id,plate.x,plate.y];
    if(op==='order')return ['s',id,-Math.sign(value)];
    return [op==='turn'?'r':'f',id];
  }
  function rewind(board,step){
    if(!Array.isArray(step))return 0;
    const [type,id,a,b]=step;
    if(typeof id!=='string'||!Object.hasOwn(board.plates,id))return 0;
    const plate=board.plates[id];
    if(type==='p'&&step.length===4&&[a,b].every(v=>Number.isInteger(v)&&Math.abs(v)<=2)){
      const cost=Math.abs(plate.x-a)+Math.abs(plate.y-b);plate.x=a;plate.y=b;return cost;
    }
    if(type==='r'&&step.length===2){plate.r=(plate.r+3)%4;return 1;}
    if(type==='f'&&step.length===2){plate.f=!plate.f;return 1;}
    if(type==='s'&&step.length===3&&(a===1||a===-1)){
      const i=board.stack.indexOf(id),j=i+a;if(j<0||j>=board.stack.length)return 0;
      [board.stack[i],board.stack[j]]=[board.stack[j],board.stack[i]];return 1;
    }
    return 0;
  }
  function restoreBack(steps){
    if(!Array.isArray(steps)||steps.length>UNDO_LIMIT)return [];
    const trial=E.restore(job,proof);let budget=proof.moves;
    for(let i=steps.length-1;i>=0;i--){
      const cost=rewind(trial,steps[i]);if(!cost||cost>budget)return [];budget-=cost;
    }
    return steps.slice();
  }
  function save(){
    const record={...proof,moveRulesV2:ranked};
    // A pulled proof is a physical slip. Save its verdict until a plate moves,
    // so returning to the shelf or re-opening the app doesn't require another pull.
    if(misses)record.misses=misses;
    if(printed)record.pulled=E.check(job,proof).ok?'approved':'rejected';
    if(selected!==job.plates[0].id)record.ink=selected;
    // A phone can suspend mid-drag, before pointerup. Persist the whole grip
    // as one reversible move, just as we would on release.
    const pending=grip&&proof.moves>grip.previous.moves;
    const trail=pending?[...undo,['p',selected,grip.x,grip.y]].slice(-UNDO_LIMIT):undo;
    if(trail.length)record.back=trail.slice();
    records[job.id]=record;
    try{localStorage.setItem(key,JSON.stringify({open:job.id,done,records,best,sound}));}catch{}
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
  function nextUnstamped(){
    const i=E.jobs.indexOf(job);
    for(let offset=1;offset<E.jobs.length;offset++){
      const candidate=E.jobs[(i+offset)%E.jobs.length];
      if(!done[candidate.id])return candidate;
    }
    return null;
  }
  // Deterministic dots keep the art's ink grain crisp at tablet resolutions without external textures.
  let hash=11, dots='';
  for(let i=0;i<53;i++){
    hash=(hash*1664525+1013904223)>>>0;const x=Math.round(hash%530)/10;
    hash=(hash*1664525+1013904223)>>>0;const y=Math.round(hash%570)/10;
    dots+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%11===0?.83:i%5===0?.42:.26)+'"/>';
  }
  function renderSheet(result,isProof){
    const scored=isProof&&printed?E.check(job,result):null;
    const stamp=scored?.ok;
    const grain=isProof?'proof-grain':'target-grain';
    let gfx='<defs><pattern id="'+grain+'" width="53" height="57" patternUnits="userSpaceOnUse"><g fill="'+E.PAPER+'" opacity=".58">'+dots+'</g></pattern></defs><rect width="192" height="240" fill="'+E.PAPER+'"/>';
    if(isProof&&!printed){
      // Align with the chase's fixed 12-unit index marks. Only the work
      // in progress gets a guide; the postcard never gets a matching grid.
      const offsets=[-24,-12,0,12,24];
      const grid=offsets.map(t=>'M'+(96+t)+' 26v178M21 '+(120+t)+'h150').join('');
      gfx+='<path class="register-grid" d="'+grid+'" stroke="#926e4e" opacity=".25" stroke-width=".58" stroke-dasharray="1 3.8"/>';
    }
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
    if(scored&&!stamp)gfx+='<g class="reject-stamp" transform="rotate(-5 42 210)" fill="none" stroke="#943526"><rect x="13" y="204" width="58" height="12" rx="1" stroke-width="1.2"/><text x="42" y="212" text-anchor="middle" fill="#943526" stroke="none" font-size="6.5" font-family="monospace" font-weight="bold">NOT APPROVED</text></g>';
    return gfx;
  }
  function plateRole(index,total){return index===0?'First ink':index===total-1?'Last ink':'Middle ink';}
  function paintProof(){
    $('proof').innerHTML=renderSheet(proof,true);
    const ink=job.plates.find(q=>q.id===selected).name;
    $('moveCount').textContent='Moving: '+ink+' · '+(proof.moves===1?'1 move':proof.moves+' moves')+' · '+(printed&&E.check(job,proof).ok?'Approved':(MAX_PULLS-misses)+' / 3 pulls left');
    const i=proof.stack.indexOf(selected);
    $('before').disabled=i===0;
    $('after').disabled=i===proof.stack.length-1;
  }
  function paintRack(restoreFocus){
    const rack=$('rack');rack.dataset.count=String(proof.stack.length);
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
  // Shelf groupings are presentation only. Puzzle ids, sequence and saved
  // attempts stay fixed even when a commission moves to a different volume.
  const volumes=[
    {title:'First Impressions',note:'Learn the press',end:6},
    {title:'The Colour Desk',note:'Trickier overlaps',end:11},
    {title:'Town Notices',note:'A tram ticket, a theatre bill and street commissions',end:16},
    {title:'After Hours',note:'Late counters, closing weather and the last encore',end:22},
    {title:'Tide Table',note:'Six field notes from the shore',end:28},
    {title:'Rail & Tin',note:'Signal cabin prints and two clockwork toys',end:34},
    {title:'Weather Room',note:'Four instruments from a field station',end:38},
    {title:'Penny Theatre',note:'Paper scenery and travelling conjurers',end:42},
    {title:'The Returns Drawer',note:'Dead letters, woven samples and repairs',end:46},
    {title:'The Lending Room',note:'Records, repairs, a lantern slide and a borrowed map',end:52}
  ];
  const openVolumes=new Set();
  // Keep the original <details> interaction as the no-animation fallback.
  // Between clicks, reverse from the currently visible height, not from zero.
  function animateVolume(chapter,summary,panel,i){
    if(typeof panel.animate!=='function')return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let motion=null,wants=chapter.open;
    summary.addEventListener('click', e=>{
      if(reduced.matches&&!motion)return;
      e.preventDefault();
      const start=chapter.open?panel.getBoundingClientRect().height:0;
      const alpha=chapter.open?Number(getComputedStyle(panel).opacity):0;
      const next=!(motion?wants:chapter.open);
      wants=next;
      if(motion){motion.cancel();motion=null;}
      chapter.open=true;
      chapter.dataset.fold=next?'opening':'closing';
      summary.setAttribute('aria-expanded',String(next));
      panel.toggleAttribute('inert',!next);
      if(!next&&panel.contains(document.activeElement))summary.focus({preventScroll:true});
      const finish=()=>{
        const old=motion;motion=null;chapter.open=next;
        delete chapter.dataset.fold;summary.removeAttribute('aria-expanded');
        panel.toggleAttribute('inert',false);
        if(next)openVolumes.add(i);else openVolumes.delete(i);
        old?.cancel();
      };
      if(reduced.matches){finish();return;}
      const end=next?panel.scrollHeight:0;
      if(Math.abs(end-start)<1){finish();return;}
      motion=panel.animate([
        {height:start+'px',opacity:Number.isFinite(alpha)?alpha:1},
        {height:end+'px',opacity:next?1:0}
      ],{duration:next?260:210,easing:'cubic-bezier(.22,.72,.24,1)',fill:'both'});
      motion.onfinish=finish;
    });
  }
  // The 3D chapter keeps its own stamps, including Last Ferry’s original save
  // key. Reading them here avoids migrating or overwriting either save format.
  const harbourMin=[5,11,15,17,19]; // checked against the chapter solver in CI
  function paintShelfProgress(){
    let signed=0,perfect=0;
    try{
      harbourMin.forEach((min,i)=>{
        const id=i?'press-check.shadowbox-harbour.'+i+'.best.v1':'press-check.depth-study.last-ferry.best.v1';
        const score=Number(localStorage.getItem(id));
        if(!Number.isSafeInteger(score)||score<min)return;
        signed++;if(score===min)perfect++;
      });
    }catch{}
    const flat=E.jobs.filter(j=>done[j.id]).length;
    $('progress').textContent=(flat+signed)+'/'+(E.jobs.length+harbourMin.length)+' stamped';
    const label='3D chapter · '+signed+'/'+harbourMin.length+' approved'+(perfect?' · '+perfect+' perfect':'');
    const progress=$('harbourProgress');progress.textContent=label;
    progress.closest('a').setAttribute('aria-label','Open Shadowbox Harbour. '+label);
  }
  // Safari can restore a shelf from the back-forward cache without running open().
  addEventListener('pageshow',paintShelfProgress);
  addEventListener('storage',e=>{if(!e.key||e.key.startsWith('press-check.'))paintShelfProgress();});
  function paintJobs(){
    paintShelfProgress();
    const slips=E.jobs.map(j=>{
      const score=Number.isInteger(best[j.id])&&best[j.id]>=minimumById[j.id]?best[j.id]:null;
      const perfect=score===minimumById[j.id];
      const b=button('',{title:j.title,'aria-label':'Order '+j.issue+': '+j.title+(perfect?', perfect':score!==null?', approved, best '+score+' moves':done[j.id]?', approved':''),'aria-current':String(j===job),'data-job':j.id,class:done[j.id]?'done':''});
      const num=document.createElement('span'), title=document.createElement('strong'), mark=document.createElement('small');
      const specimen=document.createElementNS('http://www.w3.org/2000/svg','svg');
      specimen.setAttribute('class','specimen');specimen.setAttribute('viewBox','13 23 166 177');specimen.setAttribute('aria-hidden','true');
      const master=E.targetProof(j);specimen.innerHTML=master.stack.map(id=>{const q=j.plates.find(p=>p.id===id);return E.layer(q,master.plates[id]);}).join('');
      num.className='job-num';num.textContent=j.issue;title.textContent=j.title;mark.textContent=perfect?'Perfect ✓':score!==null?'Best: '+score:done[j.id]?'Stamped ✓':'Open ↗';
      b.append(num,specimen,title,mark);
      b.addEventListener('click',()=>enter(j,true));
      return b;
    });
    let start=0;
    const sections=[];
    for(const [i,v] of volumes.entries()){
      const end=Math.min(v.end,E.jobs.length),orders=E.jobs.slice(start,end);
      if(!orders.length)break;
      const chapter=document.createElement('details'),summary=document.createElement('summary'),panel=document.createElement('div');
      const no=document.createElement('span'),labels=document.createElement('span'),name=document.createElement('b'),note=document.createElement('span'),progress=document.createElement('span');
      chapter.className='volume';summary.className='volume-spine';panel.className='volume-slips';
      no.className='volume-no';no.textContent=['I','II','III','IV','V','VI','VII','VIII','IX','X'][i];
      name.textContent=v.title;note.textContent=v.note;
      const approved=orders.filter(j=>done[j.id]).length;
      const perfect=orders.filter(j=>best[j.id]===minimumById[j.id]).length;
      progress.className='volume-progress';progress.textContent=approved+'/'+orders.length+' approved';
      if(perfect)progress.textContent+=' · '+perfect+' perfect';
      labels.append(name,note);summary.append(no,labels,progress);
      chapter.open=openVolumes.has(i)||orders.includes(job);
      chapter.addEventListener('toggle',()=>{if(!chapter.isConnected)return;if(chapter.open)openVolumes.add(i);else openVolumes.delete(i);});
      panel.append(...slips.slice(start,end));chapter.append(summary,panel);animateVolume(chapter,summary,panel,i);sections.push(chapter);start=end;
    }
    $('jobs').replaceChildren(...sections);
  }
  function notes(show){
    $('notes').hidden=!show;$('instructionsButton').setAttribute('aria-expanded',String(show));
  }
  function referenceOpen(){return $('referenceButton').getAttribute('aria-expanded')==='true';}
  function showOriginal(show){
    const card=$('referenceButton');
    card.setAttribute('aria-expanded',String(show));
    card.setAttribute('aria-label',show?'Put away original postcard':'Enlarge original postcard');
    $('referenceLabel').textContent=show?'Put away −':'Original +';
    $('proof').toggleAttribute('hidden',show);
    $('pressTools').toggleAttribute('inert',show||exhausted());
    $('pressActions').toggleAttribute('inert',show);
  }
  function enter(j,fromShelf=false){
    enteredFromShelf=fromShelf;
    if(j!==job)open(j);
    playing=true;notes(false);showOriginal(false);$('folio').hidden=true;$('station').hidden=false;
    document.body.classList.add('in-shop');$('exit').focus({preventScroll:true});
  }
  function leave(){
    save();playing=false;notes(false);showOriginal(false);$('folio').hidden=false;$('station').hidden=true;
    document.body.classList.remove('in-shop');
    // Orders are rebuilt when a new proof is approved; find the live slip, not its old DOM node.
    const ticket=enteredFromShelf?$('jobs').querySelector('[data-job="'+job.id+'"]'):null;
    const destination=ticket||$('resume');
    function restoreShelf(){
      if(playing||!destination.isConnected)return;
      destination.focus({preventScroll:true});
      destination.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    }
    restoreShelf();
  }
  $('resume').onclick=()=>enter(job);$('exit').onclick=leave;
  $('instructionsButton').onclick=()=>{showOriginal(false);notes($('notes').hidden);if(!$('notes').hidden)$('closeNotes').focus();};
  $('closeNotes').onclick=()=>{notes(false);$('instructionsButton').focus();};
  $('referenceButton').onclick=()=>{notes(false);showOriginal(!referenceOpen());};
  function select(id,focus){
    if(grip||exhausted())return;
    const changed=id!==selected;selected=id;
    for(const b of $('rack').buttons||$('rack').querySelectorAll('button')){
      const yes=b.dataset.plate===id;
      b.setAttribute('aria-pressed',String(yes));
      if(yes&&focus)b.focus();
    }
    paintProof();if(changed)save();
  }
  function paintSound(){
    $('sound').setAttribute('aria-pressed',String(sound));
    $('sound').textContent=sound?'Sound on':'Sound off';
  }
  function paintAction(){
    const locked=exhausted();
    $('undo').disabled=locked||undo.length===0;
    $('pressTools').toggleAttribute('inert',locked||referenceOpen());
    const passed=printed&&E.check(job,proof).ok;
    $('retryProof').hidden=!locked;
    $('retryProof').textContent='Reset attempt';
    $('retryProof').setAttribute('aria-label','Reset this attempt and restore three pulls');
    $('reset').hidden=locked;
    const chasePerfect=passed&&best[job.id]!==minimumById[job.id];
    $('reset').textContent=chasePerfect?'Retry':'Reset';
    $('reset').setAttribute('aria-label',chasePerfect?'Retry for Perfect':'Reset this proof');
    const next=passed?nextUnstamped():null;
    $('next').hidden=!next;
    $('print').hidden=!!next||locked;
    $('print').disabled=locked||passed;
    if(next){
      $('next').textContent='Next slip · '+next.issue;
      $('next').setAttribute('aria-label','Open next unstamped order '+next.issue+': '+next.title);
    }
  }
  function open(next, persistPrior=true){
    if(persistPrior)save();
    notes(false);showOriginal(false);
    job=next;const saved=records[job.id];proof=E.restore(job,saved);
    misses=Number.isInteger(saved?.misses)&&saved.misses>=0&&saved.misses<=MAX_PULLS?saved.misses:0;
    ranked=proof.moves===0||saved?.moveRulesV2===true;
    selected=job.plates.some(p=>p.id===saved?.ink)?saved.ink:job.plates[0].id;
    const savedResult=saved?.pulled;
    const checked=savedResult==='approved'||savedResult==='rejected'?E.check(job,proof):null;
    printed=!!checked&&(checked.ok?savedResult==='approved'&&done[job.id]===true:savedResult==='rejected');
    grip=null;undo=restoreBack(saved?.back);
    $('proof').classList.remove('dragging');
    $('issue').textContent='No. '+job.issue+' /';
    $('title').textContent=job.title;
    $('resume').textContent='Open order '+job.issue;
    $('resume').setAttribute('aria-label','Open order '+job.issue+': '+job.title);
    $('intro').textContent=job.intro;
    $('tip').textContent=job.tip;
    $('referenceArt').innerHTML=renderSheet(E.targetProof(job),false);
    paintRack(false);paintProof();paintJobs();paintAction();save();
    if(exhausted())say('Attempt failed. All three proofs were rejected. Reset the attempt to try again.','try');
    else if(printed)describeProof(checked);
    else say(job.id==='heron'?'Tap the postcard to look closer, then move the ink on your print.':'Check the postcard. Adjust your ink plates, then pull a proof.');
  }
  function edit(op,value,dragging=false){
    if(exhausted()||grip&&!dragging)return false;
    const focus=document.activeElement?.classList.contains('plate');
    const previous=dragging?grip.previous:null;
    const back=dragging?null:ticket(selected,op,value);
    const prior=proof.plates[selected],beforeX=prior.x,beforeY=prior.y;
    if(!E.apply(proof,selected,op,value))return false;
    const distance=(x,y)=>Math.abs(prior.x-x)+Math.abs(prior.y-y);
    if(dragging)proof.moves=previous.moves+distance(grip.x,grip.y);
    else{
      if(op==='place')proof.moves+=distance(beforeX,beforeY)-1;
      pushBack(back);
    }
    printed=false;
    if(op==='order')paintRack(focus);
    paintProof();paintAction();save();
    say('Pull a proof when the two prints match.');
    return true;
  }
  function nudge(dx,dy){
    const {x,y}=proof.plates[selected];edit('place',[x+dx,y+dy]);
  }
  function describeProof(result){
    // Restoring a receipt is display-only. Only a real player pull writes a score.
    if(result.ok){
      const min=minimumById[job.id];
      if(ranked&&proof.moves>=min){
        say((proof.moves===min?'Perfect!':'Approved.')+' '+proof.moves+(proof.moves===1?' move':' moves')+' · Minimum '+min+'.','good');
      }else say('Approved. Minimum '+min+'. Retry for a scored run.','good');
    }else{
      if(exhausted()){say('Attempt failed. All three proofs were rejected. Reset the attempt to try again.','try');return;}
      const notes=[];
      if(result.registration)notes.push('Some ink is out of place.');
      if(result.orientation)notes.push('A plate is facing the wrong way.');
      if(result.stack)notes.push('The inks overlap in the wrong order.');
      say('Proof rejected. '+notes.join(' ')+' Adjust the sheet and try again.','try');
    }
  }
  function print(){
    if(grip||exhausted()||$('print').disabled)return;
    const leverFocused=document.activeElement===$('print');
    const result=E.check(job,proof);
    printed=true;
    if(!result.ok)misses++;
    if(result.ok){
      const min=minimumById[job.id];
      done[job.id]=true;
      if(ranked&&proof.moves>=min){
        const previous=best[job.id];
        best[job.id]=Math.min(Number.isInteger(previous)&&previous>=min?previous:Infinity,proof.moves);
      }
      paintJobs();
    }
    describeProof(result);
    paintProof();paintAction();save();vibratePrint(result.ok);
    if(leverFocused&&exhausted())$('retryProof').focus({preventScroll:true});
    if(leverFocused&&!$('next').hidden)$('next').focus({preventScroll:true});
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
    $('sheetReset').hidden=true;$('restartConfirm').hidden=true;$('settingsMenu').hidden=false;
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
  settings.addEventListener('close',()=>{
    if(settings.open)return;
    if(!$('sheetReset').hidden){
      $('sheetReset').hidden=true;
      (playing?$('reset'):$('resume')).focus({preventScroll:true});
    }else $('settingsButton').focus({preventScroll:true});
  });
  $('restartDo').onclick=()=>{
    if(!settings.open||$('restartConfirm').hidden)return;
    for(const id of Object.keys(done))delete done[id];
    for(const id of Object.keys(best))delete best[id];
    for(const id of Object.keys(records))delete records[id];
    try{
      localStorage.removeItem('press-check.depth-study.last-ferry.best.v1');
      localStorage.removeItem('press-check.shadowbox-harbour.last-puzzle.v1');
      for(let i=0;i<=4;i++){
        const prefix='press-check.shadowbox-harbour.'+i;
        localStorage.removeItem(prefix+'.best.v1');
        localStorage.removeItem(prefix+'.attempt.v1');
      }
    }catch{}
    open(E.jobs[0],false);
    settings.close();
  };
  $('undo').onclick=()=>{
    if(grip||exhausted()||!undo.length)return;
    if(!rewind(proof,undo[undo.length-1]))return;
    undo.pop();proof.moves++;printed=false;
    paintRack(false);paintProof();paintAction();save();
    say('Last change undone. Undo counts as one move.');
  };
  $('next').onclick=()=>{
    if(!printed||!E.check(job,proof).ok)return;
    const next=nextUnstamped();if(!next)return;
    open(next);$('rack').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
  };
  function resetProof(fromReject=false){
    if(grip)return;
    const triedAgain=fromReject||$('reset').textContent==='Retry';
    proof=E.newProof(job);ranked=true;printed=false;undo=[];misses=0;
    paintRack(false);paintProof();paintAction();save();
    say(triedAgain?'New attempt. Your approval and best are kept.':'Plates reset. Approved editions stay stamped.');
    if(triedAgain)$('rack').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
  }
  // A working proof can be dozens of moves deep. Reset sits beside Undo;
  // ask before discarding an unfinished attempt, not after a deliberate Retry.
  $('reset').onclick=()=>{
    if(grip||settings.open)return;
    if(!proof.moves||printed){resetProof();return;}
    $('settingsMenu').hidden=true;$('restartConfirm').hidden=true;$('sheetReset').hidden=false;
    $('sheetResetDetail').textContent='Discard '+proof.moves+(proof.moves===1?' move':' moves')+' on '+job.title+'? Only this attempt resets. Your other orders and best scores stay.';
    settings.setAttribute('aria-labelledby','sheetResetTitle');settings.setAttribute('aria-describedby','sheetResetDetail');
    settings.showModal();$('keepSheet').focus();
  };
  $('keepSheet').onclick=()=>settings.close();
  $('discardSheet').onclick=()=>{
    if(!settings.open||$('sheetReset').hidden)return;
    resetProof();settings.close();
  };
  $('retryProof').onclick=()=>{if(!$('retryProof').hidden)resetProof(true);};
  const board=$('proof');
  function release(e){
    if(!grip||grip.pid!==e.pointerId)return;
    const {previous,x,y}=grip;grip=null;board.classList.remove('dragging');
    if(proof.moves>previous.moves)pushBack(['p',selected,x,y]);
    paintAction();save();
    if(board.hasPointerCapture(e.pointerId))board.releasePointerCapture(e.pointerId);
  }
  board.addEventListener('pointerdown',e=>{
    if(grip||exhausted()||e.button!==0)return;

    const {x,y}=proof.plates[selected];
    grip={pid:e.pointerId,startX:e.clientX,startY:e.clientY,x,y,previous:JSON.parse(JSON.stringify(proof))};
    board.classList.add('dragging');board.setPointerCapture(e.pointerId);
  });
  board.addEventListener('pointermove',e=>{
    if(!grip||grip.pid!==e.pointerId)return;
    const factor=board.getBoundingClientRect().width/192*12;
    const dx=Math.round((e.clientX-grip.startX)/factor),dy=Math.round((e.clientY-grip.startY)/factor);
    edit('place',[grip.x+dx,grip.y+dy],true);
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])board.addEventListener(name,release);
  addEventListener('keydown',e=>{
    if(!playing||settings.open)return;
    if(e.key==='Escape'){
      if(!$('notes').hidden){notes(false);$('instructionsButton').focus();}
      else if(referenceOpen()){showOriginal(false);$('referenceButton').focus();}
      else leave();
      e.preventDefault();return;
    }
    if(!$('notes').hidden||e.altKey||e.metaKey||e.ctrlKey||e.target.closest('input, select, textarea, [contenteditable]'))return;
    if(e.key.toLowerCase()==='c'){if(!e.repeat)$('referenceButton').click();e.preventDefault();return;}
    if(referenceOpen())return;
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
      case '1':case '2':case '3':case '4':case '5':{const id=proof.stack[Number(e.key)-1];if(id)select(id,true);break;}
      default:handled=false;
    }
    if(handled)e.preventDefault();
  });
  const specimen=E.jobs[0], cover=E.targetProof(specimen);
  $('coverArt').innerHTML=cover.stack.map(id=>{
    const plate=specimen.plates.find(q=>q.id===id);
    return E.layer(plate,cover.plates[id]);
  }).join('');
  paintSound();paintAction();open(job,false);
})();
