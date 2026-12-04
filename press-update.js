/* The Home Screen URL stays fixed. A fresh, same-origin request checks the live edition. */
(()=>{
  'use strict';
  const manifest=document.querySelector('link[rel="manifest"]');
  const controls=document.querySelector('#settingsMenu .settings-actions');
  const station=document.getElementById('station');
  if(!manifest||!controls||!station||window.pressCheckUpdater)return;
  window.pressCheckUpdater=true;
  const root=new URL('./',manifest.href);
  if(root.origin!==location.origin)return;
  const release=doc=>doc.querySelector('meta[name="press-release"]')?.content||'';
  const current=release(document);
  const button=document.createElement('button');
  button.type='button';button.id='checkUpdate';button.textContent='Check for update';
  const status=document.createElement('p');
  status.id='updateStatus';status.setAttribute('role','status');status.hidden=true;
  controls.before(status);controls.prepend(button);
  const report=message=>{status.hidden=false;status.textContent=message;};
  let checked=0,pending='',request=null,navigating=false;
  const candidateUrl=(build,manual)=>{
    const next=new URL(root);
    next.searchParams.set('pc_release',build);
    if(manual)next.searchParams.set('pc_retry',String(Date.now()));
    return next;
  };
  function apply(manual=false){
    if(!pending||navigating||document.hidden||!station.hidden)return;
    const oldBuild=new URL(location.href).searchParams.get('pc_release');
    if(!manual&&oldBuild===pending){
      report('Update is ready. Tap Check for update to retry.');
      return;
    }
    navigating=true;
    // location.replace does not clear the save, storage, or Home Screen shortcut.
    location.replace(candidateUrl(pending,manual).href);
  }
  async function check(manual=false){
    if(document.hidden||navigating)return;
    if(request){if(manual){await request;return check(true);}return;}
    if(pending){apply(manual);return;}
    if(!manual&&Date.now()-checked<15000)return;
    checked=Date.now();
    const probe=new URL(root);
    probe.searchParams.set('pc_check',String(checked));
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),5000);
    if(manual)report('Checking for an update…');
    request=(async()=>{
      try{
        const response=await fetch(probe.href,{cache:'no-store',signal:controller.signal,redirect:'error'});
        if(!response.ok)throw Error('Update check unavailable');
        const latest=release(new DOMParser().parseFromString(await response.text(),'text/html'));
        if(!/^\d{12}$/.test(latest))throw Error('No release marker');
        if(latest>current){
          pending=latest;
          report('An update is ready.');
          apply(manual);
        }else if(manual)report('You’re on the latest version.');
      }catch{
        if(manual)report('Couldn’t check right now. Your game is unchanged.');
      }finally{clearTimeout(timeout);}
    })();
    try{await request;}finally{request=null;}
  }
  button.addEventListener('click',()=>check(true));
  document.addEventListener('visibilitychange',()=>check());
  addEventListener('pageshow',()=>check());
  addEventListener('focus',()=>check());
  addEventListener('online',()=>check());
  document.getElementById('exit')?.addEventListener('click',()=>setTimeout(()=>check(),0));
  check();
})();
