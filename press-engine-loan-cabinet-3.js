/* Press Check: original vector plates and a deterministic registration engine. */
((root, factory) => {
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.PressEngine=api;
})(globalThis,()=>{
  'use strict';
  const PAPER='#f5ead0';
  const colors={rust:'#bc4f2e',blue:'#203b51',lake:'#426c65',gold:'#de9a40',violet:'#524264',pink:'#d47e69',umber:'#743b31'};
  const circle=(cx,cy,r)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"/>';
  const path=d=>'<path d="'+d+'"/>';
  const rect=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
  const cut=d=>'<path fill="'+PAPER+'" d="'+d+'"/>';
  // Both pieces of this one block are the same carving, half a turn apart.
  // The repeat's centre is twelve points right and up of the usual plate pin.
  const danceHalfTurn=[1,-1];
  const danceSole=path('M82 55Q91 48 97 54Q102 60 95 71L85 84L70 76Q73 65 82 55ZM67 81L81 90L75 100Q71 105 63 100L59 97Q56 94 60 90Z')+
    cut('M81 61L94 60L92 63L78 64ZM75 68L90 66L88 69L73 71ZM66 88L75 93L73 96L64 91Z');
  // Two pulls from the very same block. These contours live in the die's
  // coordinates, rather than on the paper; the pin and the cut never change.
  const west={x:-2,y:-1,r:0,f:false},east={x:1,y:0,r:2,f:true};
  const swift='<path fill-rule="evenodd" d="M-43 -42Q-20 -33 0 -16Q8 -10 12 -5Q20 -6 24 -3L33 -2L25 1Q20 5 11 5L-19 14L-12 6L-30 9L-11 -3Q-29 -14 -43 -42Z M-29 -28Q-14 -15 0 -8Q-14 -13 -29 -28Z M-12 0L3 -4L-5 0Z"/>';
  const swiftAt=p=>'<g transform="translate('+(96+12*p.x)+' '+(120+12*p.y)+') rotate('+90*p.r+') scale('+(p.f?-1:1)+' 1)">'+swift+'</g>';
  // Job stock for the counter commissions. Kept as three actual separations,
  // not a flattened illustration with invisible puzzle handles.
  const inkLine=(d,width=1)=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const ink=(c,marks)=>'<g color="'+colors[c]+'">'+marks+'</g>';
  const type=(x,y,size,copy,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" '+extra+'>'+copy+'</text>';
  const mono='font-family="monospace"',serif='font-family="Georgia,serif"';
  const washPort='<g>'+circle(62,124,27)+cut('M41 128q20-12 40-4-16-3-21 1-11 6-19 6ZM51 111q3-6 8-3q-2 4-8 3ZM69 117q8-4 10 1-6 4-10-1Z')+
    '<path fill-rule="evenodd" d="M45 120a18 18 0 1 1 32 16a21 21 0 1 0-32-16Z"/></g>';
  const flower=(x,y,s,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">'+
    path('M-2 1Q-21 2-17-7Q-14-13-6-6Q-13-19-3-18Q1-18 1-7Q6-21 12-14Q17-8 7-3Q21-4 18 4Q17 9 7 5Q17 16 9 18Q2 18 0 8Q-3 19-10 14Q-15 10-7 4Z')+
    '<path d="M-4 0q4-5 8 0l-3 4Z" fill="'+PAPER+'"/></g>';
  const bellflower=(x,y,s,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">'+
    path('M-16 -15Q-8 -13-3-7Q-4-15 1-22Q7-18 8-9L18-15Q20 0 13 5Q8 11 1 11Q-12 10-16-15Z')+
    cut('M-11-10q5 7 9 10-7-1-9-10Z')+'</g>';
  // Two impressions from a single clockwork wheel die. Their different mounting
  // transforms attach the same mark to either axle, rather than two lookalikes.
  const toyAxleL={x:-2,y:1,r:0,f:false}, toyAxleR={x:2,y:1,r:2,f:true};
  const wheelBlock=path('M-2-15Q6-17 11-12L12-9 15-7 14-4Q18 2 14 8L11 9 10 12Q4 17-2 15L-4 13-8 14Q-16 10-16 4L-14 2-16-2Q-14-11-8-12L-5-12Z')+
    cut('M-3-9Q2-10 6-8L3-4-3-5ZM8-5Q12-2 10 3L5 2 5-2ZM8 6Q4 11-1 10L0 5 3 4ZM-4 8Q-10 7-11 2L-5 1-3 4ZM-10-2L-9-6-6-7-5-3Z')+
    path('M-1-2L2-3 4 0 2 2-2 1Z');
  const wheelAt=a=>'<g transform="translate('+(96+a.x*12)+' '+(120+a.y*12)+') rotate('+90*a.r+') scale('+(a.f?-1:1)+' 1)">'+wheelBlock+'</g>';

  // Four pulls from the same cup die. A clockwise pattern has fourfold
  // rotational symmetry, but reflecting it turns the cups into the wind.
  const windCup=path('M93 119L96 89L99 90L99 118Z')+
    path('M89 88L107 81Q113 82 114 87Q115 94 105 96Q94 97 89 88Z')+
    cut('M97 88L110 85Q111 88 106 89L100 91Z');
  // The semaphore's two leaves really share one block; either die may
  // occupy either position. The return below each hinge isn't symmetric.
  const flapWest={x:-2,y:-1,r:0,f:false},flapEast={x:2,y:1,r:2,f:true};
  const flapBlock=path('M-19-11L12-17 21-10 20 6 1 16-17 12-21 0Z')+
    cut('M-14-6L12-12 14-10-13-4ZM-14 1L13-6 14-4-13 4ZM-10 9L11 2 8 6-7 11Z')+
    path('M15-18L20-18 21-14 16-13Z');
  const flapAt=a=>'<g transform="translate('+(96+a.x*12)+' '+(120+a.y*12)+') rotate('+90*a.r+') scale('+(a.f?-1:1)+' 1)">'+flapBlock+'</g>';

  // Two pulls of *the same die*, with its bent winding handle. Its physical
  // pin, mirror and square teeth travel with it when exchanged in the press.
  const tapeFeed={x:-2,y:-2,r:0,f:false},tapeTake={x:2,y:-1,r:1,f:true};
  const spoolDie='<path fill-rule="evenodd" d="M-3-24C10-25 22-15 24-3 26 8 19 19 9 23-4 28-20 20-23 8-27-6-20-18-10-22Zm-11 10q-4 3-4 10l11-5q2-4 0-8Zm22-2-3 10q2 4 6 6l7-4q-1-8-10-12Zm-6 20-3 9q7 3 14-3L7 3ZM-12 3l-7 4q2 8 11 12l4-9Z"/>'+
    path('M-3-2l6-2 2 5-5 3-3-2ZM-9-25l5-3 7 1-1 4-5-1-4 2Z')+
    cut('M-18-9q4-8 9-10-5 5-9 12ZM16 8l3-8 1 3-2 6Z');
  const spoolAt=q=>'<g transform="translate('+(96+12*q.x)+' '+(120+12*q.y)+') rotate('+90*q.r+') scale('+(q.f?-1:1)+' 1)">'+spoolDie+'</g>';
  // A shellac pressing with two opposed run-out cuts. Exactly half-turn
  // symmetric about the *off-pin* paper point (96,108); its spiral is chiral.
  const grooveHalf=inkLine('M48 97a49 49 0 0 1 27-34m6-3a49 49 0 0 1 30 0',1.15)+
    inkLine('M52 96a45 45 0 0 1 24-29m8-4 8-1',1.4)+
    inkLine('M57 99a40 40 0 0 1 23-27m5-2q17-5 30 3',1.2)+
    path('M54 86l4-8 5-3-3 5Z M71 74l8-6 5-1-8 5Z');

  // The stamped edge of a brass book corner. Everything on the die mirrors
  // across the actual mitre (paper line y=x+12), INCLUDING the pin holes.
  // The other half is made from the same cut, not an approximately similar path.
  const cornerEdge=
    cut('M-45-47h43l-4 3-31 1Zm16 8 17-1-5 4-8 3Z')+
    '<g fill="'+PAPER+'">'+circle(10,-49,2.4)+circle(-1,-48,1.9)+circle(-20,-39,2.5)+
    path('M-36-42l7 1-2 3-3-1Z')+'</g>';
  const cornerStamp='<g transform="translate(96 108)">'+
    '<path d="M-55 -55 L18 -55 18 -45 9 -43 5 -39 -1 -36 -9 -35 -15 -27 -21 -23 -23 -21 -27 -15 -35 -9 -36 -1 -39 5 -43 9 -45 18 -55 18Z"/>'+
    cornerEdge+'<g transform="matrix(0 1 1 0 0 0)">'+cornerEdge+'</g>'+
    '<g fill="'+PAPER+'">'+circle(-41,-41,3.8)+'</g>'+circle(-41,-41,1.4)+
    cut('M-35-35l8 3-2 3-3 2Z')+'</g>';
  // An old bone creaser was worn down to the same bevel at both ends.
  // Second half is an impression of the FIRST DIE turned round the centre
  // of the actual tool (108,108), not round the mounting pin of the press.
  const boneEnd=path('M-1-5q14-4 29-3 11 1 21 4l13 3q2 1-1 3l-14 4q-10 2-22 1L-1 5Z')+
    cut('M7-4q14-2 29 1l-7 1-15-1Zm31 6 11-2-6 3-7 1Z')+
    '<g fill="'+PAPER+'">'+circle(25,-2,1.8)+circle(29,1,1.1)+'</g>';
  const foldingBone='<g transform="translate(108 108) rotate(-29)">'+boneEnd+
    '<g transform="rotate(180)">'+boneEnd+'</g></g>';
  const art={
    eclipseRegister:ink('blue',
      // A side-mended exhibit ticket, not a rectangular UI panel. Cropped arrows,
      // spilled glue and the white interval scale survive along the glass edges.
      path('M21 81l4-9 4-3-1-21 11-9 22 1 19-3 5 2 35-6 12 2 13-3 12 8 4 72 5 15-2 5 4 25-9 8-22 2-15 5-27-1-20 6-38-1-4-13-8-4 1-26-4-16 2-11Z')+
      '<g fill="'+PAPER+'">'+circle(41,59,2.1)+circle(141,53,1.7)+circle(128,147,1.7)+circle(53,157,1.4)+
      path('M36 68l1-4 1 3 4 1-4 1-2 3v-4l-3-1ZM126 46l2-5 1 4 3 1-4 1-1 3-1-3-3-1Z')+
      type(103,161,5.2,'L. S. / 18b',mono+' transform="rotate(-7 103 161)"')+'</g>'+
      '<g color="'+PAPER+'">'+inkLine('M34 51l9-6 24 1m7-3 14-1M33 141l3 16 12 6m77-9 27-5-2-15M35 73l6-1m-5 5 3-1m-2 5 6-1',1.15)+'</g>'+
      cut('M23 98l4-9-1 16-2 6ZM46 160l9 1-2 3-5-1ZM150 40l4 2 1 5-2-2Z')+
      path('M25 183q37 0 78-5l-13 4-59 3Z')+type(23,203,20,'The Penny Eclipse',serif+' font-style="italic"')+
      type(25,217,5.45,'LECTURE SLIDE   /   CABINET III',mono+' letter-spacing=".64"')),
    eclipseLimb:ink('rust',
      // The image was painted in opaque carmine. The rays are pointed flames
      // and visibly unequal because the edge of the glass was ground by hand.
      path('M70 64l3-16 6 14 10-12 4 13 13-10 1 14 17-8-5 13 18-1-10 10 17 5-12 6 14 10-14 1 12 12-14-2 5 15-12-6-2 14-9-7-3 15-8-11-9 11-3-12-13 8 1-12-14 3 5-11-14-3 9-9-14-6 13-5-10-11 12-2-4-12 11 4 1-14 9 8Z')+
      '<g color="'+PAPER+'">'+inkLine('M56 92c1-9 8-18 16-22m5-1 9-2m29 7 8 8m3 3 4 10M60 113q4 12 13 17m4 3 8 2m13-2 9-4',1.3)+
      inkLine('M83 75q11-3 22 2m-32 5 5-3m16 43 8-3m12-13 4-6m-3-10 2 4',.9)+'</g>'+
      // The old showman's sun has one sleepy eye, an open one and a long
      // crooked nose. These broad negative cuts survive a 320px phone;
      // mirroring the face must not look like moving a single tiny freckle.
      cut('M72 89q7-12 17-8l2 5q-9-2-16 7Z M99 84q9-13 20-2l1 5q-8 10-21 5l-3-3Z')+
      path('M106 83q3-4 6 0l1 4-4 3-3-2Z')+
      cut('M90 86l6 10 13 4-1 7-17 3-4-4 13-4-8-4Z M77 109q15 11 34-1l-3 10q-12 13-24 4l-6-5Z')+
      '<g color="'+PAPER+'">'+inkLine('M79 78q6-4 11-2m13 0q7-2 12 3M79 102l5-2m-4 6 5-2m27 5 5-3',1.6)+'</g>'+
      '<g fill="'+PAPER+'">'+circle(118,96,2)+circle(73,96,1.5)+'</g>'),
    eclipseCell:ink('gold',
      '<path fill-rule="evenodd" d="M18 72l9-12 17-5 13-2 11-7 16-2 13 2 27-3 18-5 14 8 3 23-2 11 7 44-6 12-19 5-18 1-27 9-17-1-21 6-17-3-4-12-10-3-3-26 1-15-3-9Z M56 95c1-19 16-35 38-39 19-3 39 11 43 31 5 19-6 40-26 47-23 8-48-2-54-24-1-5-2-11-1-15Z"/>'+
      '<g color="'+PAPER+'">'+inkLine('M25 75l6-8 14-5 13-1m52-12 15-2 17-4 8 5M30 126l4 8 8 2m78 1 15-2 17-4 4-7M51 99c-1-10 6-29 17-37m54 1q11 7 15 17m2 7 1 12',1.35)+
      inkLine('M33 71l10-4m-7 7 8-3m-7 6 8-3m73 57 8-4m-3 6 8-4m-23 7 5-2',1.05)+'</g>'+
      cut('M32 85l11-4 2 4-12 4ZM132 54l11-3 3 3-12 5ZM148 112l3 5-1 5-3-5Z')+
      '<g fill="'+PAPER+'">'+circle(40,120,3)+circle(148,66,2.3)+'</g>'),
    eclipseTransit:ink('lake',
      // The crescent is the moving opaque part of the second glass. This
      // painted edge visibly crosses one side of the cell, not the brass clamp.
      path('M21 113l11-6 7 2 7-4 4-13 4-11 7-11 8-7 10-3q-12 11-14 22-4 16 4 29 9 15 26 19l11 2q-12 9-24 10-25 1-36-18l-4-5-7 4-6-1-6 3-6-4Z')+
      '<g color="'+PAPER+'">'+inkLine('M50 111q-2 10 7 19m1 1 6 4m-1-41q-2 17 9 28m-43-7 7-3',1.35)+
      inkLine('M58 101q-1 8 3 14m5 8 5 5m6 4 6 2m-48-17 6-2',.8)+'</g>'+
      cut('M22 117l4-2 4 2-4 2Zm42 13 7 4-1 2-6-4Z')),
    eclipseCatch:ink('violet',
      // Blued-steel stop with a countersunk screw, bent thumb and two springs.
      '<path fill-rule="evenodd" d="M115 54l8-10 10-10 5-1 6 6-8 15 3 10 9 10 14 6 4 10-3 5-12-4-10-7-12-13-2-7-6 3-7-6Z M128 47l8-9 2 2-6 9Z M142 76l4 3-1 2-5-4Z"/>'+
      inkLine('M130 63q12 3 18 12l4 2m-19-17q13 3 21 13l4 2',1.8)+
      '<g fill="'+PAPER+'">'+circle(125,55,4.5)+'</g>'+circle(125,55,2.65)+
      cut('M122 56l5-3 1 1-5 3Zm29 28 8 4 1 3-8-4Z')+
      inkLine('M161 88q6 4 7 11',2.25)),
    foldCase:ink('gold',
      // A yellow survey wrapper with its old lending label cut straight into
      // the block. The seal, bent tab and scalloped cloth edge remain legible.
      path('M24 64l10-11 20 1 7-8 16 4 18-9 23 2 21-7 14 7 1 57 8 23-1 35-14 8-17-2-17 7-14-2-24 12-20-4-12 4-9-8-3-30 1-17-5-18 2-15-4-9Z')+
      '<g color="'+PAPER+'">'+inkLine('M32 67l7-7 15 3 8-7 13 2m52-10 13-4 7 4 1 32M37 147l3 17 11 7 14-3m45-5 15-4 14 3 12-7 1-13',1.6)+
      inkLine('M41 155l3 8 7 3m81-11 9 1 6-4m-9-99 5-1 2 6',.9)+'</g>'+
      cut('M26 73l5-7-2 14ZM52 171l11-2-5 3-6 1ZM140 44l6 2 1 5-3-2Z')+
      path('M23 186l35-7 21 1-18 2-37 6Z')+
      type(23,205,21,'Seven-Mile Fold',serif+' font-style="italic"')+
      type(25,217,5.7,'FOOTPATH SURVEY   /   SHEET 7',mono+' letter-spacing=".53"')),
    foldMoor:ink('lake',
      path('M19 75l40-18 29 5 27-13 28 3 15-6 9 90-20 8-26-3-29 17-27-6-36 16-5-52 2-14Z')+
      '<g color="'+PAPER+'">'+inkLine('M24 84q12 0 20-11l12-6m-29 27q14-2 23-14l5-4m-22 28q11-2 21-16m2 4q-5 11-15 16m-9 15q13-2 20-12m-19 19q13-1 21-13M64 63l7 32m-4 15 7 34m16-80 2 21m3 41 2 23m22-95 6 35M129 63q6 7 17 8m-15-15q7 7 12 6m-9 9q3 7 14 9m-12-3q5 9 15 10m-15 36q8-6 15-4m-14 9q7-5 17-5',1.2)+
      inkLine('M39 85q6-1 9-8M45 132l9-8m16 12 3 7m62-58q6 6 12 6m-14 34q6-2 13-2',.75)+'</g>'+
      '<g fill="'+PAPER+'">'+path('M47 99l3-5 5 1 2 4-3-1-1 2-3-2Zm93 12 3-5 4 1 1 3-3-1-2 3Z')+
      type(31,148,6.4,'MERE',mono+' transform="rotate(-13 31 148)" letter-spacing=".8"')+'</g>'),
    foldWater:ink('blue',
      path('M17 115q13-13 25-11 9 2 13-5l6-8 10-4q13 4 15-1 4-7 16-3l12 10q7 4 13-1l15-13q8-7 18-5l10 3-1 7q-12-4-21 3l-18 15q-11 8-23-1l-10-8q-3-2-9 2-6 5-14 0-5-2-7 3l-8 10q-5 5-15 4-9-1-19 11Z')+
      path('M62 101q1 12-7 18l-5 6q-1 5 3 14l-4 5q-7-13-6-21 0-5 7-11l6-7Z M129 94q6 1 9 8l2 8 8 10-4 5-9-10-3-10-7-6Z')+
      '<g color="'+PAPER+'">'+inkLine('M23 115q11-9 21-8m5 0 6-3m14-12q5-2 11 0m20-5 9 6m27-4 12-9 8-2m-19 28 3 7m-90 4-4 6',1.15)+'</g>'+
      path('M29 137l9-4 2 2-8 5Zm7 7 6-3 1 2-6 3Z')),
    foldTurn:ink('rust',
      // A long dog-leg of the map is folded back. Only the turns actually
      // exposed on that face carry ink; no invented route continues underneath.
      path('M62 56l25 6 25-10 7 34-4 8 5 48-25 13-25-7 1-16-5-25 4-9-5-16Z')+
      '<g color="'+PAPER+'">'+inkLine('M69 65l12 3 7-2m-12 5 7 2 6-2m6-4 12-6m-10 11 10-5m-25 11 3 3 7-2m6-2 11-6M76 123l7-5 5 1 9-6 13 1m-32 13 7-5 4 1 9-5 12 1m-32 13 5-3 4 1 13-7 9 1M78 139l7-4m14 8 12-6',1.45)+
      inkLine('M87 67l3 23m2 20 4 38m-21-51 8-4 6 2 8-7 12-2',1.05)+'</g>'+
      cut('M70 82l6 3 1 3-5-2ZM101 130l6-3 4 1-6 3Z')+
      '<g fill="'+PAPER+'">'+circle(78,109,2.2)+circle(107,99,1.7)+'</g>'),
    foldBone:ink('umber',foldingBone),

    sewCover:ink('blue',
      // Uncased book lying on a piece of its old blue cloth; the broken corner
      // still carries the line of the original gold-blocked border.
      path('M20 87l5-12 27-5 1-12 21 3 70-12 15 1 8 8 4 80-4 6 3 8-11 5-39 5-8 5-28 1-35 9-9-1 2-12-17 5-4-8-3-21 2-7-3-14 4-12Z')+
      '<g color="'+PAPER+'">'+inkLine('M28 87l4 21m0 19 3 24m2 6 17-3m67-91 28-5 6 2 2 22m-11 64 13-4-1-18',1.55)+
      inkLine('M28 95l2 10m7 49 13-3m82-7 19-4-1-10',.8)+'</g>'+
      cut('M36 165l13-3-2 2-11 2ZM23 113l3 11-1 7-3-8ZM137 55l15-1-5 2-9 1Z')+
      path('M23 184l55-5 18 1-69 6Z')+
      type(22,205,21,'The Link Stitch',serif+' font-style="italic"')+
      type(24,217,5.55,'BINDERY NOTE   /   SPINE EXPOSED',mono+' letter-spacing=".48"')),
    sewTapeLeft:ink('lake',
      path('M39 39l5 3 3-2 2 6 4-3 4 2 5 12 9 29 12 42 8 33-4 17-4-4-3 7-3-5-4 3-1-7-5 2-6-25-12-43-8-37-8-22 2-3 4 3Z')+
      '<g color="'+PAPER+'">'+inkLine('M43 48l6 16m-3-12 5 16m0-12 7 18m-1-15 7 22M71 146l6 21m-4-21 7 23m-3-23 6 13m0-13 3 12',1.2)+'</g>'+
      cut('M46 70l4 10-3-4ZM72 171l4-4-1 7Zm9-9 3 6-1 4Z')),
    sewTapeRight:ink('rust',
      path('M111 35l4 3 2-6 4 5 5-5 1 6 4-2 1 4 5-2 3 18 3 8 3 47 7 24q2 8 13 17l-4 3 1 4-8-3-1 5-9-7-3 3q-11-11-14-25l-6-28-3-35-6-22Z')+
      '<g color="'+PAPER+'">'+inkLine('M118 43l4 14m1-13 4 16m0-17 3 12m2-12 4 12M135 130q4 17 14 23m-9-26q1 11 11 20m-3-9 7 9',1.35)+'</g>'+
      cut('M116 37l3 3-1 5Zm40 112 6 4-3 1Z')),
    sewPages:ink('gold',
      // This is the swelled spine of the sewn text block. The section creases
      // stop at the two cut-away places rather than painting over the tapes.
      '<path fill-rule="evenodd" d="M26 83q18-8 36-10l23 1 50-11 12-8 10-1q4 2 4 8l4 47 2 13-1 8q-8 4-19 5l-20 2-21 7-39 5-11 5-17 2-6-9-4-37 1-8-3-8Z '+
      'M53 89l16-5 6 22-16 5ZM123 77l16-4 3 20-16 3Z"/>'+
      '<g color="'+PAPER+'">'+inkLine('M31 88q18-8 27-9m16-1q11 1 18-1l41-9m6 0 15-7M33 96l15-5m26-7q12 1 24-2l19-5m25-5 13-5M35 105l16-5m26-6 9-1 34-8m24-5 12-4M36 116l12-4 7-1m27-7q24-2 41-9m24-3 12-4M38 126q16-6 28-9l17-1 38-10 37-8M39 136l17-5 24-4m6-1 30-8 38-6M43 144q15-6 31-8m7-1 31-6 10-4 34-6',1.45)+
      inkLine('M43 149l23-6m28-7 25-6m28-7 10-2M41 120l8-3m70-9 11-3',.7)+'</g>'+
      cut('M36 101l5-2 2 3-4 2Zm77 19 6-3 2 2-7 3Zm38-39 6-3 1 3-6 2Z')),
    sewThread:ink('umber',
      // A bookbinder’s waxed linen, including the doubled link, the kink under
      // tension, eye of the needle and two free ends. No straight ruler line.
      inkLine('M20 124q-5 12 5 14 7 1 11-5l9-13q2-3 5-2l12 8q4 3 7-2l8-15q2-4 5-3l14 10q3 2 6-1l11-15q2-5 6-2l12 8q4 3 6-1l8-15q2-3 5-4l9-1',4.6)+
      inkLine('M29 145q10 6 15-2l5-11q3-6 7-3l10 5q6 3 10-5l5-9m21 1q5 1 7-4l7-11m18 7q6 5 10-2l7-14',2.1)+
      path('M18 123l2-4 2 3-2 9Zm31-6 4 1 2 5-2 2-5-5Zm62-14 7-10 3 2-4 8-3 2Z')+
      '<path fill-rule="evenodd" d="M147 91l25-43 3-1 1 3-23 43-8 10Zm20-29 4-8 1 2-4 8Z"/>'+
      inkLine('M20 125c1-8-5-11-8-5-5 10 8 23 10 34 1 7-2 14 3 17 4 3 11 0 12-4 1-5-5-7-8-4',2.35)+
      inkLine('M158 84q11 1 12-7 1-5-3-6-4-1-5 4',1.8)+
      inkLine('M170 55c6-10 7-20 1-23-5-3-11 3-9 8 2 5 7 4 9 2 6-5 8-14 5-20',1.65)+
      cut('M57 123l5 3 2-1-3-2ZM92 112l5 2 2-1-4-2Z')+
      path('M37 135l5-3 1 4-4 3Zm35-10 3-6 3 1-2 5ZM124 100l6 3 1 3-3-1Z')) ,
    bindLining:ink('lake',
      path('M19 65l10-14 2-11 8 1 13-5 73-9 17 3 12 7 2 74-2 27 3 17-11 3-35 5-13 8-13 1-31 8-13-3-2-8-9 1-4-10 1-28-5-10 1-21-6-15Z')+
      '<g color="'+PAPER+'">'+inkLine('M24 68q8-7 11-16m-7 23q1-5 8-9m-8 21q4-4 8-6M53 45q15-5 24-4m5-1 15-3m13-1 18-3M31 133l4 7m-3 1 4 5m-3 1 4 5m19 12 19-5m7-2 14-3',1.2)+'</g>'+
      cut('M29 59l5-10 3-1-6 12ZM41 172l7-1 6 2-8 1Z')+
      path('M23 181l40-1 33-6-16 5-53 5Z')+
      type(23,203,21,'The Brass Corner',serif+' font-style="italic"')+
      type(24,216,5.5,'BOOK HOSPITAL   /   No. 62',mono+' letter-spacing=".72"')),
    bindLeather:ink('blue',
      path('M36 58l10-8 60-8 28-6 9 2 8-2 6 8 3 43 6 59-4 7-59 8-26 6-11-1-17 5-6-5-6-46 2-12-5-38Z')+
      '<g color="'+PAPER+'">'+inkLine('M44 59l35-6m28-5 38-7 5 3 10 95-5 5-27 6m-9 1-17 4m-38 8-14 2-7-49',1.2)+
      inkLine('M49 64l17-4m46-8 17-4m25 75 2 14-8 4m-84 14-10 3m-3-28 2 19',.8)+'</g>'+
      cut('M38 71l4-4-2 10-2 4ZM147 46l5 1 1 13-3-7ZM107 155l22-4-8 4Z')+
      '<g color="'+PAPER+'">'+inkLine('M112 121q19-18 26-49m-11 30q-1-14 4-22m-6 26q9-4 15-13m-15 15q-4-7-3-16m10-2 9-9',.95)+
      inkLine('M128 91l-2-4m3 1-2-5m4 1-1-4m2 1 1-5m-1 15 6-2m-3-3 5-2m-3-2 5-2m-5-3 4-2m-11 22 6-2m-8 5 6-2m-13 4-3-4m3 1-2-5m15 5 4-1m-2-1 4-2',1.15)+'</g>'+
      '<g fill="'+PAPER+'" transform="rotate(-8 103 127)">'+type(83,117,7.8,'III',serif+' letter-spacing="1.3"')+
      type(99,132,6.7,'Filices',serif+' font-style="italic"')+'</g>'),
    bindSilk:ink('rust',
      path('M58 36q4-8 10-6l3 5 11 33 5 8 12 26 15 24 9 18 12 14-4 4 2 10-7-4-4 7-11-19-6-19-15-23-14-31-7-9-10-31-6-3Z')+
      '<g color="'+PAPER+'">'+inkLine('M64 36q5 11 8 20m2 5 7 16M86 89l8 17m13 21 10 20m5 9 5 8m-1-8 4 6',1.15)+'</g>'+
      cut('M112 142l4 5-1 3-2-3Zm12 18 2 2v3Z')),
    bindCorner:ink('gold',cornerStamp),
    bindPunch:ink('umber',
      // A narrow leatherworker’s scratch awl with a tapered biting edge, a
      // ferrule and a pear-shaped wood handle kept from a worn umbrella.
      path('M21 151q-2-6 2-13l13-20q3-5 8-5l4 2 21-35 16-22-10 27-23 36 1 5-2 5-15 22q-10 15-15-2Z')+
      cut('M24 148q-2-5 2-11l10-14-5 11-4 9Zm12-1 9-15 4-4-8 16Z M42 116l5 1 4 4-2 3-7-5ZM54 109l13-22-9 19Z')+
      inkLine('M26 155q-2 4-7 2-6-3-3-8l4-5',2.2)+
      path('M133 130q9-5 14-1 4 3 1 7-3 3-7-1 5 1 4-2-2-2-10 2l-13 6-2-3Z')+
      inkLine('M135 142l13-5m-7 7 8-3',1.2)),

    shellChit:ink('gold',
      path('M23 61l62-16 8 11 4 8 6 24-6 7-64 18-4-9-4-4-3-12 2-6-3-4Z')+
      cut('M26 64l36-10-16 6-19 6Zm8 35 18-5-13 6-5 1Z')+
      '<g transform="rotate(-15 53 79)" fill="'+PAPER+'">'+type(25,79,7.3,'ELM ST.',mono+' letter-spacing=".45"')+
      type(26,86,4.7,'LENDING ROOM',mono)+'</g>'),
    shellDisc:ink('blue',
      '<path fill-rule="evenodd" d="M96 55a53 53 0 1 1 0 106 53 53 0 1 1 0-106Zm0 36a17 17 0 1 0 0 34 17 17 0 1 0 0-34Z"/>'+
      '<g color="'+PAPER+'" fill="'+PAPER+'">'+grooveHalf+'<g transform="rotate(180 96 108)">'+grooveHalf+'</g></g>'+
      '<path fill-rule="evenodd" d="M96 98a10 10 0 1 1-.001 20 10 10 0 1 1 .001-20Zm0 7a3 3 0 1 0 .001 6 3 3 0 1 0-.001-6Z"/>'),
    shellSleeve:ink('rust',
      '<path fill-rule="evenodd" d="M27 101l31-4q11 11 21 8 11-3 16-12l54-7 13 77-131 17-1-19-3-24 2-7-3-16Z '+ 
      'M78 115q4-16 24-17 20 1 24 16 3 16-14 22-18 7-30-5-6-7-4-16Z"/>'+
      cut('M34 168l68-9-55 11ZM143 91l4 1 7 40-6-19Zm-97 91 61-10-20 5Z')+
      '<g color="'+PAPER+'">'+inkLine('M34 110l4 41m-4-36 1 4m3 37 1 8m111-67 2 10m-2-6 1 6',.95)+'</g>'+
      cut('M39 168l1-4 1 4 3 1-3 1 1 2-3-1-2 2 1-3-2-1Z')+
      inkLine('M31 180l68-9m5 0 57-8',1.6)+type(23,206,21,'The Last Side',serif+' font-style="italic"')+
      type(24,218,5.7,'ELM STREET  /  LENDING DISC 14',mono+' letter-spacing=".65"')),
    shellSticker:ink('lake',
      path('M56 135l67-13 2 4 8 1 1 13-6 1-1 4-66 12-2-6-5-1-1-10 4-1Z')+
      cut('M61 140l27-5-7 3-19 4Zm3 8 34-7-7 3-25 6ZM109 136l12-3 4 1-7 3Z')),
    shellChinagraph:ink('umber',
      path('M107 107l6-5 37 42 2 10-8-4-36-40Z')+
      cut('M110 108l2-2 28 31-5-3ZM145 144l3 1 2 6-4-2Z')+
      inkLine('M58 149q8-8 11-6t7-3q1 5 8 1m4 0 8-2',2.3)+
      path('M134 130l3-2 6 7-2 2Z')),
    tapeDeck:ink('gold',
      '<path fill-rule="evenodd" d="M20 62q1-7 8-8l130-11q10 0 11 9l8 88q1 10-8 11l-48 4-1-6-17 2-1 6-54 5-9-1-8 2-4-11-4-41 2-9-2-7Z '+ 
      'M37 77l19-1 1 9-19 2Zm91-16 19-2 1 8-19 3ZM52 146l30-4v5l-28 3Z"/>'+
      // Folding leather handle with a cut-through grip, buckles and two narrow feet.
      '<path fill-rule="evenodd" d="M47 54l-1-5q-1-5 4-6l12-1 1-8q1-6 7-7l41-4q9-1 11 6l1 8 15-1q5 0 5 6v3l-8 1-1-4-16 2-3-2-2-9q-1-5-6-4l-31 3q-6 1-6 6l-1 8-14 2-1 4Z"/>'+
      path('M36 161l12-1 1 5-11 1Zm112-12 13-1v5l-12 1Z')+
      '<g color="'+PAPER+'">'+inkLine('M29 88l1 22m-1-18 2 19m-2-14 1 12M40 136l6-1m-6 4 7-1m-6 4 7-1m-6 4 7-1m85-7 17-2m-15 5 17-2',1.5)+
      inkLine('M81 69l33-3 2 11-35 3Z M85 76l1-2m4 1 1-3m4 2 2-3m5 3 3-5m3 5 2-3',1.2)+'</g>'+
      '<g fill="'+PAPER+'">'+circle(34,65,2.4)+circle(159,55,2.5)+circle(41,155,2.1)+circle(167,140,2.5)+type(83,64,4.4,'LEVEL',mono+' letter-spacing=".8"')+'</g>'+
      cut('M25 62l47-4-21 4-25 2Zm8 76 4 13-4-4ZM151 48l10-1 5 5-6-3Z')+
      path('M25 173l120-14 19 1-137 16Z')+
      type(25,201,19,'Razor Splice',serif+' font-style="italic"')+
      type(26,213,5.7,'FIELD TAPE  /  TAKE ELEVEN',mono+' letter-spacing=".8"')),
    tapeFeedDie:ink('blue',spoolAt(tapeFeed)),
    tapeTakeDie:ink('blue',spoolAt(tapeTake)),
    tapeStock:ink('rust',
      // The left reel is crossed on its near face. On the right, the same
      // length disappears behind the receiving flange. Read the two ends.
      path('M35 91q9-11 21-11 14 0 18 10 5 13 17 14l35-16q13-5 21 1l-1 7q-7-6-18-1l-37 16q-16 3-23-13-5-12-14-12-10 0-17 10Z')+
      path('M143 95q15 1 14 12-1 12-17 12l-32-3q-15-2-22 3-13 10-17 26-2 6-13 7l-8-2v-5l7 1q7 0 9-8 5-15 17-24 10-8 28-6l31 4q9 1 11-5 1-5-8-6Z')+
      cut('M74 96l4 5-1 3-4-7Zm18 12 19-8-14 8Zm8 3 13 1-8 2Z')),
    tapeKnife:ink('lake',
      '<path fill-rule="evenodd" d="M114 119l29-35 7-2 7 5 2 5-33 40-17 13 3-12Z '+ 
      'M139 100l8-9 4 2-7 10Z"/>'+
      cut('M114 136l17-19-5 10-12 12ZM151 88l5 3-1 3-5-4Z')+
      path('M117 142l17-4 1 6-17 4Z')+
      '<g color="'+PAPER+'">'+inkLine('M134 112l5-7m-3 9 5-6m-3 9 4-5',1.1)+'</g>'+
      inkLine('M41 167q13-11 19-7 5 3 10-1m7-2 9-2',2.4)),

    // A reed from a domestic loom. The two banks never touch one another:
    // printing either first is legitimate. The crack is the empty eighth tooth.
    reedBoard:ink('gold',
      path('M24 56l141-6 6 103-147 7Z')+
      cut('M30 62l76-4-61 6ZM98 152l59-4-33 5ZM38 146l15-1-9 3Zm81-84 32-1-14 2Z')+
      path('M22 165l146-4 1 2-146 5Z')),
    reedWest:ink('blue',
      path('M30 72l59-4 1 10-59 5Z M32 78l7-1-1 57-2 9-4-2Z M43 77l7-1-2 51-4 9-2-4Z M54 76l7-1-1 61-3 7-3-7Z M65 74l7-1-1 48-5 10-1-6Z M77 73l8-1-2 55-2 12-4-4Z')+
      cut('M32 74l28-2-17 3ZM44 85l2-1-1 25Zm35 14 2-1-1 18Z')+
      path('M33 68l4-7 3 1-2 8Z')+
      type(24,186,20,'One Tooth Short',serif+' font-style="italic"')+
      type(24,198,6.4,'REED No. 7  /  AFTER THE BREAK',mono+' letter-spacing=".65"')),
    reedEast:ink('violet',
      path('M96 68l57-5 4 10-59 6Z M98 75l7-1 1 17-4 7-3-3Z M110 73l6-1 2 48-3 12-4-3Z M121 72l6-1 3 52-4 9-3-6Z M132 70l7-1 3 54-3 13-4-7Z M146 69l6-1 3 44-4 11-3-3Z')+
      cut('M102 70l43-4-15 3Zm31 11 2-1 1 18Zm16 13 2 18-1 4Z')+
      path('M144 64l4-7 4-1-2 8Z')),
    reedBraid:ink('rust',
      path('M22 121q15-8 32-12l99-27 12 2-1 8-14-1-94 27q-20 4-29 12l-4-2 3-4Z')+
      cut('M36 119l8-5 1 2-7 5Zm16-6 9-4-4 4Zm13-4 9-4-3 3Zm13-4 9-4-4 4Zm12-3 9-4-4 4Zm15-4 10-5-4 4Zm16-6 10-4-3 4Zm17-4 8-4-3 4Z')+
      inkLine('M24 125q-9 6-7 10 3 4 7-2m136-46 7 4 7-1',1.9)),
    reedShuttle:ink('umber',
      '<path fill-rule="evenodd" d="M106 132q2-18 15-37 15-22 32-25-2 19-17 39-17 20-30 23Zm17-26q0 5 5 2 9-9 11-17 0-4-4-2-9 9-12 17Z"/>'+
      cut('M111 125q10-7 16-17-4 10-16 19Zm34-44 4-6-3 8Z')+
      path('M108 131q-13 15-31 8-7-3-12-2 1-5 10-3 19 8 30-6Z')),
    // The mend is not a crosshatch illustration printed on a solid card:
    // the linen has a real flayed hole. Gaps in successive wool picks expose
    // alternating warp threads. The egg, linen, warp, picks and needle have
    // physically different jobs, and are legible even without their colours.
    mendEgg:ink('lake',
      path('M34 125q-12-23 0-48 12-25 45-35 29-8 48 4 16 11 16 32 1 29-27 51-16 12-32 14l-24 35q-4 5-12 0-5-4-2-10l18-31q-19 0-30-12Z')+
      cut('M39 82q9-19 24-25-14 9-24 28Zm65-35q19-1 28 12-13-10-28-12Zm-53 121 13-22-7 18-5 9Z')+
      path('M22 186l144-1 2 2-145 2Z')+
      type(22,207,19,'A Proper Mend',serif+' font-style="italic"')+
      type(23,219,6,'WOOL SAMPLE  /  CHAIR SEAT 11',mono+' letter-spacing=".5"')),
    mendLinen:ink('gold',
      '<path fill-rule="evenodd" d="M15 67l145-24 17 100-21 4-1 4-22 2-9 3-16-1-3 4-67 12-7-1-5 3-4-27-4-3 1-10-4-25 2-3-4-22 4-2Z '+
      'M62 87l14-6 7 1 5-5 17-3 3 2 11-4 5 9-2 10 4 5-1 11 4 15-9-1-7 5-10 1-9 6-8-2-8 5-10-1 1-11-5-5 1-11-4-5Z"/>'+
      cut('M20 71l53-9-20 5Zm7 88 7 4-4-10ZM135 53l22-5-12 5Zm13 83 19-4-7 3Z M21 86l6 32-2-23Z M156 61l3 9 3 22-4-22Z')+
      inkLine('M44 160l2 11m4-12 1 6m5-7 2 10m4-11 1 5m61-20 2 8m4-8 2 11m4-12 1 6m4-7 3 10',1.7)),
    mendWarp:ink('blue',
      path('M56 73l5-2 14 82-5-1Z M71 70l6-1 14 80-5 2Z M86 67l5-1 14 79-5 2Z M101 64l6-1 14 79-5 2Z M116 62l6-1 13 76-6 3Z')+
      path('M53 71q-6-13-1-17 4-3 7 2l3 16-4 1-1-15q-7-5-3 6l2 6Z')+
      cut('M73 71l2-1 4 23Zm16 0 1-1 3 18Z M118 67l2-1 2 13Z')),
    mendPicks:ink('rust',
      // The gaps are holes between picked lengths, not paper-coloured stripes.
      path('M47 93l26-5 1 6-27 6Z M80 87l23-5 1 6-23 6Z M110 80l30-6 2 6-32 7Z '+
      'M50 106l8-2 1 7-8 2Z M65 103l24-5 1 6-24 6Z M96 97l23-5 1 6-23 6Z M126 90l14-3 2 6-15 4Z '+
      'M53 119l26-5 1 6-27 6Z M86 113l24-6 1 7-25 5Z M117 106l24-6 1 7-24 6Z '+
      'M57 131l8-2 1 6-9 2Z M72 128l23-6 1 7-23 6Z M102 122l25-6 1 7-25 5Z M133 115l9-2 1 7-9 2Z')+
      inkLine('M49 96q-12 1-8 7 2 4 10 5m87-31q13-3 12 2-1 7-8 11m-87 32q-10 6-6 10 2 2 8 2m80-30q13-1 12 4 1 4-8 8',2.8)),
    mendNeedle:ink('violet',
      '<path fill-rule="evenodd" d="M163 61q7-2 8 4 1 4-5 8l-52 37-17 9 14-15 46-38Zm-2 7q-2 2-1 3l7-5q2-3-1-2Z"/>'+
      inkLine('M165 67q14-7 9-17-4-8-14-8-9-1-9-6 0-5 7-7m1 13q-9 0-13 5',2.7)+
      path('M148 46l-6 2 3-4Z')),

    // Found in the post. The key isn't an ink: the entire bow, shaft and
    // wards are holes knocked out of the rubbing; the brass is the envelope.
    lostDocket:ink('lake',
      '<g transform="translate(-5 0)">'+path('M14 25 28 24 24 207 12 205Z')+
      cut('M17 33h6v16h-6Zm-1 83 5 1-1 16-5-1Zm-1 62 4 1-1 17h-4Z')+'</g>'+
      type(35,33,6,'DEAD LETTER OFFICE',mono+' letter-spacing="1.1"')+
      type(36,55,18,'Found loose.',serif+' font-style="italic"')+
      path('M35 59l132-2 1 3-134 3Z M145 49l15-1 4 14-19 5-4-10Z')+cut('M148 53l10-1 1 7-9 2Z')+
      inkLine('M37 190l130-2m-130 6 81-1',.9)+
      type(35,204,6.8,'Case 17: no claimant.',mono)),
    lostEnvelope:ink('gold',
      path('M26 86 142 70l22 91-116 21Z')+
      cut('M28 87l56 27-52-21Zm110-13-40 39 36-43ZM53 171l46-37-40 37Zm62-42 42 28-39-23Z')+
      path('M118 74l12-9 10 2-5 9Z')+
      cut('M63 161l16-4-10 5Zm-21-62 8 2-7-1Z')),
    lostRub:ink('blue',
      '<path fill-rule="evenodd" d="M30 100 44 96 43 93 63 90 83 85 103 84 142 78 148 87 145 90 153 96 158 118 154 124 160 132 151 145 126 147 126 151 107 151 85 159 62 158 47 163 44 154 39 155Z '+
      // old railway key cut in profile, plus the island inside its bow
      'M48 119c-2-13 8-23 23-23 12 0 20 6 23 15l45-11 3 8-5 2 2 6-8 3-2-7-5 2 2 8-9 3-3-9-20 6c-3 10-10 17-22 18-12 1-22-5-24-15Z '+
      'M57 116q0 13 13 14 9 1 13-6l-6-1-2-7 7-3q-3-9-12-8-11 0-13 11Z"/>'+
      cut('M35 104l18-7-12 7Zm2 6 13-6-11 8Zm10 40 22-4-17 7Zm53-7 24-6-15 6Zm30-47 10-3-4 3Zm4 43 19-5-13 6Z M40 102l20-7-7 4Zm42-9 26-7-13 5Zm11 1 32-10-18 7Zm-2 6 24-9-16 7Zm60 18 4-3-1 4Zm-37 22 28-10-9 5Zm-36 11 26-7-15 6Zm-5-2 15-4-5 3Zm53-22 18-6-8 5Zm-80 9 10 2-8 1Zm12 10 20-3-13 4Z')),
    lostString:ink('rust',
      inkLine('M30 81q42-20 53-8t-2 19l-17 9q-11 8-5 14 4 5 12 2 9-4 1-12l-6-3M139 70l8 9 15-3',3)+
      path('M65 103l-9-6-3 1 9 8Zm0 0 4-10 3 1-3 10Z')+
      '<g transform="translate(5)" >'+path('M26 81l6-6 4 1 7-6 7 1 2 5-4 7-7 1-5 4-8-3Zm2 4-5 5-2-2 4-6Z')+cut('M34 80l6-3-4 5Zm9-5 4-2-1 4-4 3Z')+'</g>'+cut('M58 112l1 3 2 2-1-4Z')),
    lostTag:ink('umber',
      '<path fill-rule="evenodd" d="M133 72l7-11 20-5 11 17-3 9-25 7Zm10-3a3.3 3.3 0 1 0 .1 0Z"/>'+
      '<g transform="rotate(-17 154 74)"><path fill="'+PAPER+'" d="M145 69l6-2 1 12-3 1-1-9-3 1Zm9-3h9l-5 12h-3l5-10-6 1Z"/></g>'),
    // A real address grille. The drilled windows are transparent, not
    // overpainted with paper. Four distinct islands of the old letter print
    // through. None of the small handwriting is needed to identify the slots.
    blindCover:ink('pink',
      path('M19 35l144-9 15 132-147 16Z')+
      cut('M22 38l73 55 63-62-61 67Zm12 126 45-59-40 60Zm72-64 61 53-55-43Z')+
      path('M22 177l148-8 1 2-148 10Z')+
      type(24,195,16,'The Blind Letter',serif+' font-style="italic"')+
      type(25,209,5.7,'UNDELIVERED   /   SORTING ROOM IV',mono+' letter-spacing=".65"')),
    blindLetter:ink('blue',
      path('M33 58l8-6 11 1 3 3-5 6-10 1Zm73-6 15-11 12 3 2 6-9 2-4 8ZM51 99l13-13 9 2 2 5-15 13Zm60 10 8-11 15-4 6 4-12 6-6 7ZM43 140l14-11 11 2 2 5-12 6Z')+
      // A tiny moon, a back arrow and two roof-and-water pictographs stay
      // legible when read through the four large die-cut windows.
      path('M54 66q-4 14 12 15-7 9-16 3-9-7-4-16 4-6 8-6Z M113 72l14-9 2 6 12-1 1 5-13 2v5Z '+
      'M65 111l11-11 10 8-4 2-1 8-8 1-1-8Z M120 122q6-8 11-3 4 3 10-4l1 5q-7 6-12 3-4-3-10 4Zm1 8q6-8 11-3 4 3 10-4l1 5q-7 6-12 3-4-3-10 4Z')+
      inkLine('M38 92q10-9 16-4l11-5m11 1 17-6 9-1m-65 33 8-5 11-1m38-11 11-6 8-1m-69 40 7-4 13-1m19 13 17-6 9-1m17-56 10-3',2.2)),
    blindGrille:ink('lake',
      '<path fill-rule="evenodd" d="M31 51l116-12 16 106-121 15-4-31-5-4 3-7-4-41 4-3Z '+
      'M40 62l27-2 4 25-29 4Z M108 60l35-4 3 23-36 5Z M62 99l27-3 4 22-28 5Z M115 111l30-4 4 27-31 4Z"/>'+
      cut('M38 53l42-5-27 5Zm106-8 2 13-3-10ZM44 150l20-3-12 4Zm59-4 25-4-8 3Z M76 58l12-2-4 2Zm5 2 10-2-3 2Zm-30 38 10-3-4 3Zm83 39 12-2-3 2Z')+
      type(50,140,5.3,'SLIP  /  D.L. 31',mono+' fill="'+PAPER+'" letter-spacing=".6"')),
    blindBand:ink('gold',
      path('M21 114l147-35 3 12-148 36Z')+
      cut('M25 118l17-5-6 3-11 4Zm58-15 31-7-23 7Zm62-15 18-5-9 4Z')+
      path('M33 126l5-2-1 8-3-2Z')),
    blindSeal:ink('rust',
      '<path fill-rule="evenodd" d="M95 86q9-4 15 2l5 1 2 7 3 4-1 7-4 3-3 7-9-1-5 3-10-6-6-1 1-9-2-4 5-5 2-5Zm-4 14q-2 9 7 12 10 3 14-5 4-10-6-14-9-3-15 7Z"/>'+
      path('M88 106q0 10-7 16l-8 7 8-1 4 5 7-10 8-10 1-5Z M96 99l4-4 3 7 6 1-3 4-3-1-4 4-1-6-4-1Z')+cut('M92 111l3-2-4 9-5 5Z')+
      cut('M87 100l3-5-1 6Zm24 10 3-4-1 5Z')),

    // Hand-cut plates for the escape artist's ribbon. Two half-hoops belong to
    // different blocks: their crossings make a flat strip appear threaded.
    hoopBill:ink('pink',path('M22 70l144-4 6 104-150 5Z')+
      cut('M26 76l40-4-7 3-33 3Zm104-4 26-3 4 2-31 4Zm18 81 17-3-3 3-16 2ZM27 146l6-2v3l-7 1Z')+
      type(22,38,5.7,'PENNY THEATRE   /   CONJURING BILL',mono+' letter-spacing=".5"')+
      type(20,58,18,'The Ribbon Trick',serif+' font-style="italic"')+
      inkLine('M22 181l149-2',1)+type(23,197,7,'Two brass hoops. One borrowed scarf.',serif)+type(23,210,5.2,'NORTH STREET  /  THIRD BELL',mono)),
    hoopBack:ink('lake',path('M40 138C32 112 47 83 78 76c17-4 35 1 44 10l-6 7q-16-13-37-9c-23 4-35 28-31 49Z')+
      path('M97 123q-3-29 21-40 19-9 37 5l-5 6q-16-11-29-4-16 8-16 32Z')+
      cut('M41 115q2-16 14-26-7 8-11 24Zm15-23q10-10 23-13-7 3-22 15Z')),
    hoopSilk:ink('rust',path('M25 123l8-18 7 5q13 12 36 6l29-12q15-6 30-4l22 6-5 14q-18-10-37-3l-28 13q-35 13-55-6l-5 8Z')+
      path('M117 113q12-5 22 1l18 22-13-2-1 8-15-20-13-4Z')+
      cut('M36 113q15 14 37 8-18 10-36-2Zm56 11 22-11 8-1-17 8Zm40-19q10 0 17 5l-14-2Z')),
    hoopFront:ink('blue',path('M40 131l7-3q6 20 31 23 31 4 45-26 9-20-7-37l6-6q23 22 10 50-17 35-55 28-27-4-37-29Z')+
      path('M97 117l9 2q3 18 18 21 21 4 28-15 5-16-5-32l9-5q15 21 5 43-10 24-37 18-23-4-27-32Z')+
      cut('M53 145q12 11 23 12-14-1-24-10Zm74-11 6-14q1 9-5 16Zm26-3 4-12q0 8-4 14Z')),
    hoopHand:ink('gold',path('M21 98l10-9 17 13 6 1 6-4 4 2-5 7 8-3 2 4-11 6-11 1-17-8-7 2Z')+
      path('M22 107l6-9 10 8-6 10Z')+cut('M32 100l6 4-2 2-6-4Zm15 11 11-2-5 4-6 1Z')),

    // Gauze for a stage apparition. Translucent ink and the broken diagonal
    // threads print over two independent stage properties, not a white mask.
    ghostRoom:ink('pink',
      path('M21 69l142-3 10 97-152 11Z')+
      cut('M28 77l29-3-4 3-25 3Zm10 10 17-4-4 3-13 3Zm93-16 24-1 3 3-29 1ZM26 141l17-1-1 3-15 2Zm97 13 28-5-4 4-23 4Z')+
      inkLine('M24 139l145-9M22 160l144-11m-85-10-7 19m39-21 10 18',1)+
      type(22,37,5.65,'PENNY THEATRE   /   MIRROR ROOM',mono+' letter-spacing=".6"')+
      type(21,57,16.5,'The Uninvited Guest',serif+' font-style="italic"')+
      inkLine('M23 180l147-2',1)+type(23,196,7.2,'An apparition in a furnished room.',serif)+type(23,209,5.45,'A NEW OPTICAL ENTERTAINMENT  /  No. 4',mono)),
    ghostChair:ink('rust',
      path('M40 90q-2-7 4-8l29-1q5 0 5 5l-1 26 5 5-1 9-4 1-1 27-4 1-1-25-21 2-4 24-5 1 1-29-6-2 1-7 6-5Z')+
      cut('M47 88l23-1-1 23-21 2Zm-4 33 31-5-7 4-23 4Zm6 8 12-2-6 4-7 1Z')+
      path('M44 97l30-2-1 4-28 3Zm4 15 20-3v3l-19 3Z')),
    ghostGuest:ink('gold',
      path('M97 99q-4-13 4-20 8-6 16-2l-1 5 5 6-5 1 2 7-6 3 3 5 12 4 5 11-6 3-4-7-7-1-1 11 3 16 11 10-3 4-15-6-6-8-4 12-14 8-7-1 2-4 8-6 5-20-3-17-7 5-4-3 12-14Z')+
      cut('M102 85l8-4-2 4-6 3Zm10 9 5-3-2 4ZM99 105l7-3-3 17-3-1Zm2 25 4 8-3 7-2-6Z')+
      path('M124 119l14-6 3 3-12 7-4 1Zm-39 25 3-5-1 9-5 3Z')),
    ghostScrim:ink('lake',
      '<path d="M54 67l97-2 12 94-100 8Z" opacity=".24"/>'+
      path('M52 66l99-3 2 5-100 4Zm9 98 102-9 1 6-104 8Z')+
      '<g opacity=".83">'+inkLine('M54 79l17-10m-15 26 38-25m-35 40 57-40m-55 55 77-55m-76 71 90-66m-89 81 90-66m-72 66 74-50m-52 50 55-37m-34 35 35-23m-15 22 17-12',1.9)+'</g>'+
      path('M66 171l5-1-3 5Zm81-8 4-1-2 5Z')),
    ghostKeeper:ink('blue',
      path('M138 99l-1-8-4-2 4-2 1-8 12-2 4 7 4 2-1 3-6 1 4 7-2 6 8 6 6 37-3 2-12-3-2 13-10 5-6-1 1-4 6-4 1-15-7 4-9-2 5-17 4-11-8 2-11-4 1-4 13 2 7-9Z')+
      path('M116 111l-10-6-6 1-1-2 8-3 10 6Z')+
      cut('M142 84l7-2 2 2-9 2Zm2 18 4 2-3 8-3-1Zm9 12 5 13-2 10-2-14ZM137 133l4-7-2 9-4 3Z')),

    // Penny Theatre: these are working paper sets, not a solid framed image.
    // Unprinted holes show the blocks underneath, including the moon and stairs.
    moonFloor:ink('pink',
      path('M19 68l150-4 4 106-152 3Z')+
      cut('M24 76l42-5-20 4-23 4Zm4 13 24-4-4 3-21 4Zm113-18 24 1 2 3-22-2Zm-111 53 17-4-8 4-10 2Zm104 27 34-8-10 5-23 5Z')+
      inkLine('M23 66l58-2m40-1 46-1',1.1)),
    // The spot is exactly symmetric about paper x=108. All holes occur in
    // mirrored pairs. Unlike a blank disc, it cannot be turned upside down.
    doorMoon:ink('gold',
      '<ellipse cx="108" cy="103" rx="37" ry="35"/>'+
      '<g id=""><path fill="'+PAPER+'" d="M104 75q-15 3-21 16 7-10 19-12l2-4ZM88 100q-4 5-3 10l2-3 2-8Z"/><g transform="translate(216 0) scale(-1 1)">'+
        cut('M104 75q-15 3-21 16 7-10 19-12l2-4ZM88 100q-4 5-3 10l2-3 2-8Z')+'</g></g>'+
      path('M108 65l-2-6h4Zm0 75-2 8h4Z')+
      '<path fill="'+PAPER+'" d="M106 126l2-4 2 4-2 3Z"/>'),
    moonTreads:ink('lake',
      path('M30 155l16-1 1-9 13-1 1-9 13-1v-9l14-1 1-9 14-1 1-9 18-1 4 6-15 1-1 9-13 1-1 9-13 1-1 8-13 2v8l-13 2-2 8-14 2v7l-12 1Z')+
      path('M32 168l73-41 17-11-2 8-86 49Z')+
      cut('M44 156l7-2 1 2-8 2Zm31-19 11-3-2 3-8 2Z')+
      inkLine('M58 162l23-14',1)),
    moonDoor:ink('blue',
      type(23,39,5.55,'PENNY THEATRE  /  SATURDAY MATINEE',mono+' letter-spacing=".43"')+
      type(22,57,18.3,'The Moon Door',serif+' font-style="italic"')+
      // A hollow paper proscenium. Space beneath the arch is transparent.
      path('M21 67l58-3-6 8Q56 76 49 96l-3 17-2 47 8 5-1 7-30 1Zm151-3-1 110-33-1-1-7 10-7-2-41q-1-32-30-48l-4-5Z')+
      path('M38 68q53-20 113-2l-6 12q-48-17-101 1Z')+
      cut('M25 75l3-2-2 71-2 5Zm9 33 3-12-1 47-2 7Zm130-33 3-2-1 80-2 4Zm-9 22 2 2 1 41-2-7Zm-99-25q21-7 39-8-22 4-39 10Z')+
      inkLine('M22 181l149-2',.9)+
      type(23,195,7.3,'Scenery for a comedy in one act.',serif)+type(23,209,5.7,'SET No. 2   /   NORTH STREET PLAYHOUSE',mono)),
    moonPage:ink('rust',
      path('M84 119q-1-3 1-5l1-3 3 1 4-2 4 4-1 4 3 2-2 3-4-1-1 4 4 6 6-3 2-5 2 1-1 8-10 6-3-3 1 9 6 9-7 3-5-9-3 9-8 6-2-3 6-8 3-12-8 5-4-5 1-2 4 2 6-7 4-7Z')+
      path('M101 121l1-6q0-4 3-7 3 4 2 7l-2 4 2-1-1 5-5 1Z')+
      cut('M86 126l5-2-5 8Zm3 12 3-4 1 7-4 2Zm14-24 2-3-1 4Z')),
    // Lantern Whale. The wires and rear swell cross twice, but the opaque
    // whale hides both crossings: their relative print order is immaterial.
    whaleBill:ink('pink',
      path('M19 81q32-17 66-12 27 5 49-2 19-5 37-3l1 81-153 13Z')+
      cut('M27 85q14-6 26-7-17 4-26 10Zm10 4q15-5 32-5l-7 2-25 6Zm92-15q19-5 34-5l-1 2-30 6Zm-9 7 28-3-6 3-24 2Zm36 50 11-2v3l-15 2Z')+
      inkLine('M22 178l147 1',.9)+
      type(21,194,7.3,'Sea piece for a touring paper stage.',serif)+type(21,208,5.6,'PLAYBILL  /  THE SIXPENNY COMPANY',mono)),
    whaleRig:ink('violet',
      type(21,39,5.6,'PENNY THEATRE  /  NIGHT PERFORMANCE',mono+' letter-spacing=".4"')+
      type(20,58,17.5,'The Lantern Whale',serif+' font-style="italic"')+
      path('M59 72l35 1-2 3-27 2ZM113 73l24-5 7 1-25 7Z')+
      path('M66 75l4-1 2 54-4 2Zm57-2 3 1-6 55-4-3Z')+
      inkLine('M88 75q8 1 13 9l2 2m-1-2q-2-6 2-7 4-1 4 4l-2 4',1.7)+
      path('M98 85l13-2 4 4-2 2 2 11-4 4-13-2-3-3 3-11-2-1Z')+
      cut('M100 89l4-1-1 10-4-1Zm6-1 4-1 1 10-4 1Z')),
    whaleSwell:ink('lake',
      path('M20 129q7-11 15-11-5 8 4 10 11 3 18-8 5-8 12-7-5 7 5 11 10 3 17-9 5-8 12-7-5 7 4 10 10 2 17-8 5-7 14-7-7 8 2 11 9 4 17-5l7-3-1 23-143 27Z')+
      cut('M22 138q12-8 22-5-9 1-21 9Zm54-7q13-1 21-12-4 11-18 15Zm63-9q8 1 15-4-6 7-14 7Z')),
    whaleHull:ink('blue',
      path('M36 122q5-14 20-20 18-7 44-3 18 2 37 16 9 6 16 3 2-8 1-14 8 3 13 16l-5 3q8 2 11 11-12 2-23-4-10-1-23 5-18 12-45 14-24 2-39-8-10-6-7-19Z')+
      path('M86 140q6 8 16 13 1-10-6-18Zm-34-39q-1-9 4-15-1 7 2 10 3-9 9-8-5 3-6 12Z')+
      cut('M42 131q10 5 22 2-5 5-17 3Zm-1 3q5 6 14 7-10 0-14-4Zm29-29q17-4 33 1-19-2-29 1Zm60 21q12-5 21-2-13-1-21 5Z')+
      '<circle cx="52" cy="119" r="2.8" fill="'+PAPER+'"/>'+circle(53,119,1.2)),
    whaleFloat:ink('rust',
      path('M19 152q10 2 19-9 7-8 18-7-8 5-8 10 12 7 26-7 7-7 15-6-8 6-7 10 10 6 24-6 7-5 16-4-7 3-8 9 12 6 27-8 8-6 18-4-9 5-9 10 9 5 23-2l-1 20-142 8-11-4Z')+
      cut('M23 156q12 3 21-5-6 9-19 8Zm37 1q12-3 21-10-4 7-18 12Zm77-8q10 0 18-5-6 6-16 8Z')+
      path('M23 168l151-8-1 5-149 8Z')+
      inkLine('M27 175l33-2m72-3 31-2',.8)),

    // Wind register, a pressure recorder from the same field-station folder.
    windSweep:ink('gold',
      path('M20 81Q42 71 65 76L114 87Q144 93 174 77L172 86Q142 105 111 97L64 86Q45 81 22 89Z')+
      path('M22 94q22-9 45-2l33 8-15 1-20-5q-21-5-43 3Zm-1 51q28-13 57-7l35 9q27 6 59-5l-2 8q-30 14-60 6l-34-9q-29-6-54 7Z')+
      inkLine('M28 161q17-7 36-6m65 9q21-1 37-8',1.05)+
      path('M147 69l13-4-5 4-8 2ZM22 115l13-2 3 2-15 3Z')),
    windMast:ink('blue',
      type(21,41,5.8,'FIELD STATION  4   /   REGISTER',mono+' letter-spacing=".65"')+
      type(21,59,16.4,'A quartering wind',serif+' font-style="italic"')+
      path('M89 113l13 1 5 55 22 9 2 5H64l3-6 20-9Z')+
      cut('M94 138h2l-1 28-2 2Zm-10 36 13-4 14 5-14-1-13 2Z')+
      inkLine('M21 189l151-2',.9)+
      type(22,200,6.8,'Cup register, taken at the morning watch.',serif)+
      type(22,212,5.7,'RIDGE OBSERVATORY   /    6:00',mono)),
    windRotor:ink('lake',Array.from({length:4},(_,i)=>'<g transform="rotate('+(i*90)+' 96 120)">'+windCup+'</g>').join('')+
      '<path fill-rule="evenodd" d="M96 102a18 18 0 1 1 0 36a18 18 0 1 1 0-36ZM96 105a15 15 0 1 0 0 30a15 15 0 1 0 0-30Z"/>'),
    windFace:ink('pink',path('M96 105q9 0 13 7 5 11-2 19-8 9-19 2-7-5-7-12 1-14 15-16Z')+
      cut('M95 107h2v4h-2Zm8 3 2 1-2 3-1-1Zm6 9v2l-4 1v-2Zm-11 14h-2v-3h2Zm-12-9-2-1 1-3 2 1Z')+
      cut('M90 126q6 6 12 0-2 6-7 6-4 0-5-6Z')),
    windIndex:ink('umber',path('M93 119l27-15 5-1-4 4-23 15-1 4-4-1-2-3Z')+circle(97,120,2.5)),
    // Coast semaphore: the supports overlap both repeated red leaves,
    // but the leaves don't overlap each other. The cord crosses both.
    semGlow:ink('gold',path('M23 108q10-33 41-35 18-12 46-9 41 3 56 34 9 20-8 33-17 13-41 11-34-2-54 3-28 6-38-11-8-14-2-26Z')+
      cut('M32 102q13-25 37-23-21 3-34 22Zm95-31q23 7 29 19-12-10-29-14Zm34 38q2 16-15 22l-4 1q16-7 19-23Z')+
      inkLine('M25 148q17 10 37 3m68-87q14 1 24 7',1.1)),
    semStile:ink('lake',
      type(21,40,5.65,'COAST STATION  4   /   WIND SIGNALS',mono+' letter-spacing=".48"')+
      type(21,58,15.9,'The shutter signal',serif+' font-style="italic"')+
      path('M86 96l13-2 8 84 23 1 8 5H63l6-5 20-3Z')+
      path('M53 110l73-1 17 19-3 5-21-15-66-3Z')+
      cut('M95 139l2 1 3 33-3 1Zm7-25 14 1 10 7-12-5-12-1Z')+
      inkLine('M20 191l151-3',.9)+
      type(22,202,6.75,'Two scarlet leaves from the same block.',serif)+type(22,214,5.7,'NORTH HEAD   /    HINGE CARDS',mono)),
    semLeafW:ink('rust',flapAt(flapWest)),
    semLeafE:ink('rust',flapAt(flapEast)),
    semCord:ink('blue',inkLine('M51 113q27-14 49 1t43 16q14 2 11 15-2 8-14 17l2 11m-3-13q-8 9-1 13l3 1',2.4)+
      path('M54 107l6 1-1 6-6 1-2-3Zm88 21 5 1v6l-4 1-3-2Z')+
      cut('M54 110l2-1 1 2-2 2Zm89 21 2-1v3h-2Z')+
      inkLine('M136 174l9-2-1 2-7 2',1.3)),

    // Weather Room, from the instrument maker's specimen folder.
    // The water and the rubber stopper never touch; either can be printed last.
    rainBoard:ink('blue',
      type(22,41,5.8,'FIELD STATION  4   /   INSTRUMENTS',mono+' letter-spacing=".55"')+
      type(21,59,16,'The weather glass',serif+' font-style="italic"')+
      path('M43 105q14-9 28-9l-1 64 8 7-1 4-46 1-1-4 12-9Z')+
      cut('M47 105l2-1-2 54-2 5Zm12-4 3-1-1 11-2 3Z')+
      inkLine('M21 179l146-2',.9)+
      type(23,193,7,'Hollow glass, indigo water and a cork.',serif)+type(23,205,5.8,'WEATHER ROOM    /    No. 14',mono)),
    rainFlask:ink('lake',path('M70 74l29-2 1 10-3 4 2 13q7 9 14 14 7 7 9 15 8-2 13-11l7-17 7 2-4 20q-5 17-21 22-1 21-21 27-25 8-42-7-15-13-14-32 0-14 10-25l17-16-1-8-4-1Z')+
      cut('M72 77l24-2v3l-24 2Zm-13 42q3-7 10-12l-5 9q-6 8-6 15l-3-2Z')+
      inkLine('M140 100l10 2',2.4)),
    rainLevel:ink('blue',path('M52 137q8-4 18-1t18-1q7-3 13-2 11 2 18 0 13-1 20-15-4 13-17 20l-5 3q-4 20-22 24-17 4-30-4-9-5-13-15Z')+
      cut('M63 139q9 3 22-1-8 5-18 4ZM86 162q13-2 20-10-5 9-14 11Z')+
      circle(70,149,1.3)),
    rainStop:ink('rust',
      path('M68 68l29-3 3 11-26 4-3-3Z')+
      cut('M73 69l6-1-2 2-4 1Zm14-2 5-1v2l-5 1Z')+
      inkLine('M72 77l24-3',1.2)),
    // Campbell–Stokes recorder: the meridian cheeks sit behind the sphere.
    // The recording strip crosses the rim; the burn belongs on the strip.
    sunBench:ink('blue',type(22,39,5.4,'FIELD STATION  4    /    REGISTER',mono+' letter-spacing=".55"')+
      type(21,57,15.2,'A day of sunshine',serif+' font-style="italic"')+
      path('M85 131l13 1-1 30 22 5 22 3q4 0 5 3l-1 4-101-2 1-5 25-5 14-6Z')+
      cut('M89 141l2-1-1 16-2 1Zm-34 30 42-2 37 4-48-2-28 2Z')+
      inkLine('M21 183l149-1',.9)+type(22,195,7,'Burn record, clear intervals only.',serif)+type(22,206,5.7,'DAY CARD   /   18 JUNE',mono)),
    sunCheek:ink('gold',path('M41 99q5-9 9-5 9 37 37 46 27 7 51-21l10-15 7 4q-6 20-21 35-26 23-52 14-30-10-41-51Z')+
      cut('M49 109q14 30 36 38-24-5-36-38Zm65 37q15-7 22-17l-5 9-13 9Z')+
      path('M48 98l8-7 8 10-9 7Zm84 10 7-9 8 5-7 12Z')),
    sunOrb:ink('lake',
      path('M95 67q17 0 29 12 10 11 10 25 1 17-12 30-11 11-28 10-16 0-28-13-9-11-9-26-1-16 12-29 10-9 26-9Z')+
      cut('M64 103q3-23 23-29-14 8-18 23l-2 12ZM81 79q5-4 11-4l-1 3-13 7Zm20 54q12-3 22-15-4 12-17 17Z')+
      // A tiny inverted shelter and hedge, seen through the lens rather than drawn on top of it.
      cut('M65 106q13-6 26-5 14 1 33-7l4-3q-11 10-27 12l-3 5-4-4-2 5-3-4-8-1-1 5-3 1-1-6-11 3Zm16-2 6-1 1 5-4 3-3-3Z')+
      cut('M104 112l9-3-5 3-4 1Zm-31 2 5-2-2 2Z')+
      inkLine('M77 124q6 6 13 7',1)),
    sunCard:ink('pink',path('M39 125l2-8q34 19 62 18 28-1 52-22l4 13q-26 24-55 27-34 4-65-14l3-4Z')+
      cut('M44 121q27 14 53 17-27-1-52-14Zm6 15 2 1-1 4-2-1Zm16 6 2 1-1 4-2-1Zm18 3h2v4h-2Zm19-1 2-1 1 5-2 1Zm19-5 2-1 1 4-2 1Zm17-9 2-1 2 4-2 1Z')),
    sunScorch:ink('umber',path('M51 127q8 3 14 6l-2 2-10-4Zm18 7 14 4 1 3-14-4Zm19 4q11 1 23-1l2 2-9 3-15 1Zm29-1 5-3 1 3-6 3Zm12-5q7-4 12-9l4-2-2 4q-6 6-14 9Z')+
      circle(86,140.5,.95)+circle(124,135,1.05)+circle(144,121,1.0)),

    // Tin Toy Works: two mail-order catalogue plates. Captions are set with
    // structural blocks, not floating hints about a plate's correct position.
    finchCase:ink('rust',
      path('M21 115l16-5 3-7q4-15 17-18 15-3 26 10l9 9q18 3 43-4l29-12-17 21 11-2-27 20q-7 19-29 25-27 10-45-6-9-10-11-21l-9-6Z')+
      cut('M49 103q3-5 7-4l1 3q-3 5-7 4ZM96 142q17-4 28-14-4 9-21 16Z')+
      path('M73 151l5-1-4 14 13 1-2 3-25 1-1-3 11-2Zm26-1 5-2 4 15 10 3-1 3-24-3v-3h9Z')+
      type(23,48,6,'TIN TOY WORKS   /   PATTERN 12',mono)+
      type(22,65,16,'The water finch',serif+' font-style="italic"')+
      type(22,194,7,'Fill through the tail.',serif)+inkLine('M23 180l146 1',.8)),
    finchWing:ink('gold',path('M65 121q13-17 32-12 18 6 37-2-12 24-35 29-19 3-34-7Z')+
      cut('M78 121q16-8 43-8-14 4-33 10Zm8 6q10-5 28-6-11 5-23 8Z')+
      inkLine('M69 123l6-7',1.4)),
    finchSpout:ink('blue',path('M130 99l26-18-1-6 8-5 9 13-6 5-4-2-22 21Z')+
      cut('M138 99l23-17 1 2-22 16Z')+
      inkLine('M155 77l10 12',1.8)),
    houndRail:ink('blue',path('M42 103l98-5 10 11-3 11-13 3q-2 11-14 15-14 1-18-11l-21 1q-3 10-12 11-12-1-14-10l-11-3-4-12Z')+
      cut('M46 108l94-6 2 2-93 7Zm37 12 18-2v3l-18 2Z')+
      type(21,48,6,'TIN TOY WORKS   /   PATTERN 18',mono)+
      type(20,64,16,'The latch hound',serif+' font-style="italic"')+
      inkLine('M24 166q59 2 144-3',1)+
      type(24,187,7,'Pressed tin, two matching wheels.',serif)+type(24,198,6,'DRAWER B    ·    1931',mono)),
    houndCoat:ink('lake',path('M21 90l15-3 8-6 9-4 22 9q21 6 44 4l19-4 12-13 7 2q-3 14-13 22l-2 10-12 4-20-6-32 2-11 4-8-1-4-9-16 1q-11 0-17-6Z')+
      cut('M28 92l7-1-4 3ZM43 86l4-2v3l-4 1Zm44 11q14 2 31-1l-3 2q-16 4-28 1Z')+
      inkLine('M136 93l9-8',1)),
    houndEar:ink('rust',path('M52 80q6-7 10 1 3 7-2 15l-7 7q-6 2-5-4l1-9Z')+
      cut('M54 85q3-5 5-3 2 2-1 6l-3 7-2 1Z')),
    houndWheelL:ink('gold',wheelAt(toyAxleL)), houndWheelR:ink('gold',wheelAt(toyAxleR)),

    // Clerk's specimen: the two counterfoils carry independent cancellations.
    // Between foils, inks never meet. Only actual printed overlaps constrain order.
    counterFolio:ink('blue',
      type(24,42,6,'NORTH BRANCH  /  BOOKING OFFICE',mono+' letter-spacing=".5"')+
      type(23,59,15,'Return to Mere',serif+' font-style="italic"')+
      path('M28 71l130-4 6 116-131 5Z')+
      cut('M31 82l129-4v1l-128 5Zm3 45 126-5v2l-126 5Zm2 49 123-4v1l-122 4Z')+
      type(24,202,6,'Counterfoils     /     Drawer 17',mono)+
      inkLine('M23 64l144-4m-42 133 40-2',1)),
    counterOut:ink('gold',
      path('M24 78l139-6 1 12q-7 2-3 6l4 2 1 22-139 6-1-9q7-3 5-6l-6-3Z')+
      cut('M33 81l121-5v1L33 83Zm2 32 55-3v1l-55 4Z')+
      '<g transform="rotate(-2.6 88 98)" fill="'+PAPER+'">'+
      type(36,96,11,'OUTWARD',serif+' font-weight="bold"')+
      type(36,106,6,'VALE TO MERE',mono+' letter-spacing=".65"')+'</g>'),
    counterBack:ink('lake',
      path('M26 135l139-6 1 10q-6 1-4 6l5 2 1 22-139 7-1-12q6-2 4-6l-5-3Z')+
      cut('M36 138l118-5 1 1-118 6Zm1 29 49-3v1l-48 4Z')+
      '<g transform="rotate(-2.6 89 153)" fill="'+PAPER+'">'+
      type(39,152,11,'RETURN',serif+' font-weight="bold"')+
      type(39,162,6,'MERE TO VALE',mono+' letter-spacing=".65"')+'</g>'),
    counterPunch:ink('rust','<g transform="rotate(-11 124 95)">'+
      inkLine('M109 88q0-7 8-8l18-1q6 0 7 6l1 15q0 6-6 7l-19 1q-7 0-8-6Z',3.3)+
      inkLine('M113 86l24-1m-23 16 23-1',1.3)+
      type(114,98,9,'17A',mono+' font-weight="bold"')+
      path('M141 87l5-2 1 3-5 2Z')+'</g>'),
    counterCancel:ink('violet','<g transform="rotate(8 117 151)">'+
      inkLine('M126 135c10 3 13 15 7 24-5 8-16 11-26 5-8-5-11-15-5-23q8-11 19-8',3.2)+
      inkLine('M98 148l39 2m-36 4 35 1m-37 2-10 2m14 2-12 3',1.6)+
      type(107,145,7,'MERE',mono+' font-weight="bold"')+type(112,162,6,'6·IX',mono)+'</g>'),
    // Signal Cabin: railway ephemera in three formats. These are separations:
    // a crossing that affects the proof must be visible in the finished print.
    signalSky:ink('gold',
      path('M22 124Q42 117 58 121l16 4q18-11 33-10t27 2q15-9 35-11l-1 42-144 11Z')+
      circle(101,94,34)+cut('M68 100q24-5 56-3l-49 5Zm60 10 13-3-3 4-11 1Z')),
    signalIron:ink('blue',
      type(24,44,7,'SIGNAL CABIN   /   PL. 18',mono+' letter-spacing="1.1"')+
      type(24,193,16,'Distant signal',serif+' font-style="italic"')+
      path('M89 162 92 72l4-6 5 5-2 91 8 7-1 3-30 2-2-3Zm3-90q2-7 7-3l4 4-2 3-10 1-2-2Z')+
      cut('M93 90l3-2-1 21-3 5Zm0 43 3-4-1 19-3 5Z')+
      inkLine('M75 164 79 91m5 72 5-72m-11 7 10-1m-11 10 10-1m-11 11 10-1m-11 11 11-1m-12 11 11-1m-12 11 10-1m-11 11 10-1',1.9)+
      inkLine('M20 171q42-11 77-8t73-4m-144 17 28-6m61-4 37-2',2)),
    signalBlade:ink('rust',
      path('M39 72l7-8 49 29q7-5 13 0 6 6 0 12l15 8-5 7-19-15q-6 1-10-5Z')+
      cut('M53 69l9 5-9 14-9-5Zm43 27 4-2 4 3-3 5-5-2Z')+
      path('M111 110l8-3 12 8-7 12-11-5Z')+
      cut('M116 117l6-5 4 3-6 6Z')),
    haltRoof:ink('lake',
      path('M20 110V91l16-4 13-16 93-6 29 13-1 22-10 1-3 54-6 1 1-54-104 8-4 52-6 1 1-52Z')+
      cut('M39 87l12-10 81-6-80 10Zm11 16 93-8-18 4-74 6Z')+
      path('M19 157q47-8 83-6l67-8v10l-72 11-72 6Z')+
      type(23,45,17,'The waiting room',serif+' font-style="italic"')+type(23,193,6,'HALT NO. 4  /  SATURDAYS ONLY',mono)),
    haltDial:ink('gold',
      path('M119 60l7-3 6 4-1 10q16 5 21 20 8 22-12 34-16 9-33-1-17-10-13-29 2-17 20-24Z')+
      cut('M120 78l2-4 3 1-1 7Zm19 6 3 1-3 5-2-2Zm9 13 1 3-6 1-1-3Zm-11 17 3 1-3 4-3-1Zm-15 2 2 5-3 2-1-6Zm-14-7-3 4-2-2 4-4Zm-10-11 5-1 1 3-5 1Zm8-15 3-2 3 4-2 1Z')+
      path('M147 114l4 2-2 5-4-2Z')),
    haltBarrow:ink('rust',
      path('M23 143l6-3 4 5 31-2 7-17 5 2-6 20-39 5Zm9 0-1-15 25-3 5 16Z')+
      cut('M35 132l7-2 1 2-7 2Zm16-4 3 1 3 9-3 1Z')+
      circle(36,154,6)+circle(62,150,6)+cut('M35 152a2 2 0 1 0 1 0Zm26-4a2 2 0 1 0 1 0Z')),
    haltMinute:ink('blue',
      path('M123 98l-9-11 2-2 9 9 10-13 2 1-9 17q-2 5-6 1Z')+
      circle(125,97,3)+
      inkLine('M33 139q7 1 12-1l12-5m-8-7 2 16m-20 0 24-2',2.3)+
      path('M40 126l7-4 4 2-5 6-6 2Z')),
    tokenDusk:ink('pink',
      path('M21 111q19-3 34-15t34-7q29-17 55-16l26-8-2 71q-21-7-37 0-34 8-60 6-34-2-48 6Z')+
      cut('M28 122q24-6 44-20-16 15-43 24Zm77-23 29-15-21 14Zm36 19 19-6-6 5-15 4Z')+
      inkLine('M26 93q10-2 18-7m5-6q7-5 13-6m4-4 6-2',1.4)),
    tokenFrame:ink('blue',
      type(23,42,8,'ELECTRIC TABLET',mono+' font-weight="bold" letter-spacing="1"')+
      type(23,53,6,'Single-line instrument   /   No. 14',serif+' font-style="italic"')+
      type(124,193,7,'CABIN B',mono+' letter-spacing="1.2"')+
      path('M35 101l-1-5 4-1 1 3 6-2-1-6 5-1 3 11-14 6-3-1Zm-4 6 23-9 1 2-23 9Z')+
      path('M129 167l-2-96 8-8 7 6-2 96 13 5-1 5-45 1-1-4 12-4 1-34-31-5-7-14 6-5 8 11 31 2-1-25-18 1-1-6 26-8Z')+
      cut('M132 77l4-5-1 27-3 3Zm-3 53 6-2v16l-4 7Zm-14 40 17-3-2 3-14 2Z')+
      inkLine('M22 172q22-1 38 1t38-2m27 8 35-4m-137 2 14 1',2)),
    tokenPouch:ink('rust',
      path('M70 113q6-9 14-8l29 5 9 12-4 30q-3 6-11 7l-36-4q-8-1-8-9l3-21Z')+
      cut('M72 118q14 7 33 8l10-5-8 9q-25-1-35-9Zm-2 27 2-2 6 8-5-1Zm14 5 4 1v2l-4-1Zm8 1 5 1-1 2-4-1Z')+
      path('M105 113l7-6 7 5-3 9Z')),
    tokenHoop:ink('lake',
      '<path fill-rule="evenodd" d="M86 115q-6-12-4-24 3-20 18-32 13-10 22-4 13 9 9 28-4 22-22 38l-4 9-10-2-4-10Zm8-5q3 5 8 5 17-11 23-33 4-14-4-19-8-6-18 3-11 10-15 25-2 12 6 19Z"/>'+
      path('M97 120l8-3 5 16-9 4Z')+cut('M101 125l3-1 2 7-3 1Z')),
    tokenSeal:ink('violet',
      inkLine('M102 120q10-12 18-6 6 4 0 8-3 2-8-1t-7 0m1 3q7-1 15 9',2.3)+
      path('M119 125l10-3 12 13-10 12-15-13Z')+
      cut('M121 129l2-2 2 2-2 3Zm9 7 5-3-3 5-3 2Z')),
    // Tide Table, six separate commissions from the field station. Marks
    // crossing a seam (not invisible IDs) establish the order of the pulls.
    strandWash:ink('lake',path('M23 94Q47 86 70 93T116 87Q141 81 165 87L154 146Q128 143 107 150T49 153L24 154Z')+
      inkLine('M24 102q21-7 31-4m48-5 22-4m-90 53 29-5m61 1 21-4',1.5)+
      cut('M35 107q18-9 34-2-16-2-29 5ZM104 139q18-7 33-4l-26 7Z')+type(24,192,6,'WEST BEACH   /   06:10',mono+' letter-spacing="1"')),
    strandPost:ink('blue',path('M63 155l1-93 7-8 7 5 1 94-8 11Z')+cut('M68 68l2-2v23h-2Zm3 34h7v2h-7Zm0 11h5v2h-5Zm0 11h7v2h-7Z')+type(23,43,16,'Water mark',serif+' font-style="italic"')),
    strandWrack:ink('rust',inkLine('M26 156q29-1 46-13t42-7q26 6 44-9',4)+
      path('M51 150q-2-13 6-16l1 4-3 10ZM80 141q4-14 15-14-4 9-15 14Zm26-5q1 10 12 12-1-8-12-12Zm36-4q2-11 12-14-1 9-12 14Z')+circle(41,153,2)),
    ternBank:ink('gold',path('M18 137q36-21 62-22 46-3 95-29l-4 37q-29 24-84 30-32 4-64 22Z')+
      cut('M30 144l29-12-18 11Zm90-16 33-13-16 10Z')+type(21,44,18,'Little tern',serif+' font-style="italic"')+type(22,194,6,'BIRD RINGING STATION   /   07:45',mono)),
    ternWing:ink('blue',path('M28 93q25 0 60 12 12-7 23-25l12-18q5-7 15-13-10 18-12 36-4 22-23 36l-4 9q-9 4-23-2l-26 9 14-12-24 4 22-12q-21-13-34-24Z')+
      circle(103,112,10)+path('M111 111l16 4-17 3Z')+cut('M107 109a2 2 0 1 0 .1 0ZM98 108q18-15 26-40-6 24-21 40Zm-41-7 27 12-11-2Z')),
    ternFlag:ink('rust',path('M82 124l5-1 2 13 6 6-2 3-8-6Zm5 12 9-4 3 6-9 5Zm13 2 14 6-1 3-14-6Z')+
      inkLine('M99 138q13 1 23 8t24 3',1.6)+type(134,161,7,'K 17',mono+' letter-spacing=".8"')),
    compassSheet:ink('blue',path('M25 75l113-14 22 98-110 26Z')+cut('M33 81l99-12v2L35 84Zm18 89 101-20v2L52 173Z')+
      '<g fill="'+PAPER+'">'+type(49,104,8,'W  111°',mono)+'</g>'+type(24,44,16,'Bearing book',serif+' font-style="italic"')),
    // This brass bezel is bilateral about x=108 on the paper, one pin
    // step right of center. The maker ground matching ticks on both sides.
    compassRing:ink('gold','<path fill-rule="evenodd" d="M108 78a37 37 0 1 1 0 74a37 37 0 1 1 0-74Zm0 10a27 27 0 1 0 0 54a27 27 0 1 0 0-54Z"/>'+
      path('M104 79V70h8v9Zm0 36 4-21 4 21-4 14Z')+
      cut('M107 81h2v5h-2ZM78 113h5v2h-5Zm55 0h5v2h-5ZM84 93l2-2 4 5-2 2Zm48 0-2-2-4 5 2 2Z')),
    compassCord:ink('rust',inkLine('M111 74q-17-23-45-12-12 7-5 23t1 31q-3 13-18 21t-6 25q5 8 15 4',4)+
      path('M47 164l9-7 2 2-4 7 5-2-5 7Z')+type(43,195,6,'HAND COMPASS   /   NO. 3',mono+' letter-spacing=".8"')),
    compassWax:ink('violet',path('M28 144q6-12 17-11l10 5 4 11-7 10-15 2-10-8Z')+
      cut('M34 150q7-10 17-10l-2 3-7 2-3 8-4 1Z')+circle(23,155,2)),
    herbPaper:ink('gold',path('M28 61l125 5-3 108-124 8Z')+cut('M32 65l114 5-1 1-113-4Zm-1 104 108-6v2l-108 6Z')+
      type(26,41,16,'Wrack press',serif+' font-style="italic"')+type(26,194,6,'HERBARIUM   /   INTERTIDAL SHEET 04',mono)),
    herbFrond:ink('lake',path('M48 162q23-33 47-52 18-16 33-37l4 1q-11 20-29 37 15-10 36-10-12 10-38 14l-13 12q12-2 25 2-15 6-32 3l-23 24-6 11Z')+
      path('M78 131q-17-12-17-31 11 3 19 23Zm15-16q-9-16-3-31 8 5 7 23Zm17-17q-2-14 6-22 4 9-1 16Z')+circle(88,86,3)+circle(140,100,3)),
    herbTape:ink('pink',path('M65 108l6-5 16 15-6 6Zm49-20 7-7 12 10-5 7Z')+cut('M69 108l2-2 11 12-1 1Zm49-18 3-4 6 4-1 1Z')),
    herbSlip:ink('blue',path('M52 148l62-6 3 23-62 7Z')+'<g fill="'+PAPER+'" transform="rotate(-6 80 154)">'+type(59,156,6,'F. VESICULOSUS',mono)+type(59,163,5,'ST. ANNE’S BAY',mono)+'</g>'),
    loadChart:ink('lake',path('M25 74q30 4 51-4t48 5q21 9 44 4l-3 64q-28 12-59 8-24-4-55 6l-26 4Z')+
      cut('M29 93q29 5 49-5 25-10 50 2-23-8-47 1-25 10-52 5Zm4 47q27-4 47-11 19-6 35 0-17-3-34 3l-48 11Z')+
      type(24,44,17,'Take a sounding',serif+' font-style="italic"')),
    loadReel:ink('blue',path('M40 83q6-9 15-4l35 30-8 11-34-31Z')+circle(58,88,13)+circle(84,109,9)+
      cut('M56 83a4 4 0 1 0 .1 0ZM81 106l4-2 4 4-4 4Z')+inkLine('M36 71l6 4m-9 1 6 4',1.4)),
    loadLine:ink('gold',inkLine('M72 99q26 10 52 1 17-6 18 4 0 6-11 13t-10 25l-3 15',4)+
      path('M119 128l11 1-1 6-11-2Zm11-21 9-3 2 4-9 4Z')+type(26,193,6,'CAST 05   /   4½ FATHOMS',mono+' letter-spacing="1"')),
    loadWeight:ink('violet',path('M113 149l4-7 6 2 4 11-1 19-20-3Z')+cut('M117 150l2-4 2 1v4Zm0 9 2-3-4 12-2 1Z')),
    loadTag:ink('rust',path('M113 162l27-3 6 8-5 9-29 3-5-7Z')+
      '<g fill="'+PAPER+'" transform="rotate(-6 126 169)">'+type(116,172,7,'4½',serif+' font-weight="bold"')+'</g>'+cut('M138 165a2 2 0 1 0 .1 0Z')),
    returnWrap:ink('gold',path('M23 96l102-33 40 70-110 47Z')+cut('M27 98l94-29-29 47-3 1 27-42ZM54 171l43-51 59 12-1 2-56-11Z')+
      type(23,43,17,'Return bag',serif+' font-style="italic"')),
    returnMap:ink('lake',path('M65 93l53-19 34 61-55 22Z')+cut('M71 96l7-2 8 7-2 2-6-6-6 2Zm15 5q12-4 16 6 4 8 17 5l-1 3q-14 1-19-8-4-7-11-4Zm32 19 13-5 2 3-13 4Z')+
      path('M135 175l15-5 2 4-16 5Z')),
    returnTwine:ink('blue',inkLine('M45 91l29 40q4 7 14 0l52-35m-60 37 26 26',3.8)+
      inkLine('M84 132q-13-20-20-15-3 6 16 15m4 0q9-23 15-18 6 7-15 18',2.6)+type(24,193,6,'FIELD STATION   /   BOUND FOR HOME',mono)),
    returnStamp:ink('rust',path('M103 94l19-7 12 27-21 8Z')+cut('M106 96l15-5 1 2-16 5Zm4 14 4-8 6-3 6 10-6-4-7 10Z')),
    returnCancel:ink('violet',inkLine('M119 109q11-7 20-3 6 3 14 0m-32 8q9-6 18-2 8 3 17-1m-31 9q7-5 15-2 9 3 17-1',2.2)+
      '<circle cx="139" cy="101" r="13" fill="none" stroke="currentColor" stroke-width="2"/>'+type(133,103,6,'PM',mono+' font-weight="bold"')),
    // Four- and five-ink overprints. Adjacent colours visibly meet in the
    // canopy, ticket and stage floor; the stack is part of the actual picture.
    rainWindow:ink('lake',path('M30 72h132v91H30Z')+cut('M36 77h120v2H36Zm4 7h1v73h-1Zm103 0h1v73h-1Z')+
      cut('M48 86h20v21H48Zm30 0h20v21H78Zm30 0h20v21h-20Z')+type(28,54,15,'Closing Rain',serif+' font-style="italic" font-weight="bold"')+
      type(28,200,6,'LAST PLATFORM / EVENING SERVICE',mono+' letter-spacing=".7"')),
    rainCanopy:ink('gold',path('M48 114Q57 85 100 88Q138 87 148 114Q135 111 123 117Q111 111 99 118Q87 111 75 117Q60 110 48 114Z')+
      cut('M71 97Q93 88 112 94Q90 92 74 100Z')+path('M96 85q3-6 6 0Z')),
    rainPorter:ink('blue',path('M100 105h4v30h-4Zm-16 33q2-12 13-13q9 1 12 10l10 11l2 17h-17l-5-11l-2 17H84Z')+
      circle(97,124,7)+path('M108 147h28v10h-28Zm-10 17h5l8 14H98Zm-13 0h8l-5 14H76Z')+
      inkLine('M51 121l-4 9m22 1-5 11m77-20-4 9m9 15-4 9',2)),
    rainStub:ink('rust',path('M111 152l41-5l6 26l-43 6z')+cut('M112 158l2 6l-2 2-2-7Zm41-5l2 6-2 2-1-7Z')+
      '<g fill="'+PAPER+'" transform="rotate(-7 132 159)">'+type(119,165,7,'04',mono+' font-weight="bold"')+'</g>'),
    encoreHouse:ink('blue',path('M25 66h142v110H25Z')+cut('M37 76h117v1H37Zm0 83h117v1H37Z')+
      type(23,43,16,'Last Encore',serif+' font-style="italic" font-weight="bold"')+type(22,198,6,'THE LATE SET / ONE NIGHT ONLY',mono+' letter-spacing=".65"')),
    encoreDrape:ink('violet',path('M25 76q27 3 37 19l-14 56H25Zm143 0q-29 3-42 19l14 52h28ZM43 81h105v14q-13-5-20 5-20-10-32 1-13-10-31-1-9-10-22-5Z')+
      path('M37 142h27l-7 17H40Z')+cut('M32 91q17 18 4 49 6-23-4-49Zm124 3q-11 19-2 39-3-19 2-39Z')),
    encoreBeam:ink('gold',path('M128 82L144 144q-36 17-96 9l69-71Z')+circle(123,79,7)+
      path('M83 115l3-6 2 7-2 4Zm35-18 5-3 1 5-4 4Z')+cut('M104 95l7-8-4 10Z')),
    encoreSinger:ink('rust',circle(98,116,9)+path('M94 126q9-7 17 2l15 7-5 7-13-4 6 24H86l4-20-9 9-5-7Z')+
      path('M123 132l17-11 3 4-17 12Z')+circle(141,121,4)+cut('M95 116l6 1-1 2-5-1Z')),
    encoreRail:ink('lake',path('M34 153H158v12H34Zm11 11h104v13H45Z')+cut('M40 157h112v2H40Zm13 11h24v2H53Zm31 0h12v2H84Zm20 0h37v2h-37Z')+
      type(129,187,7,'11 PM',mono+' font-weight="bold"')),
    // After Hours. Six commissions left on the printshop counter at closing.
    // Holes in a block are genuine knockout contours, not paper paint.
    puppetLight:ink('gold',
      path('M27 148L136 48Q144 43 146 51L157 132Q158 138 152 140L44 174Z')+
      path('M19 163l10-12 12 17-12 6ZM17 172l7-3 2 4-7 4Z')+
      inkLine('M126 44l7-8m9 7 3-8m7 12 5-5',1.8)),
    puppetHare:ink('rust',
      path('M48 172Q53 161 66 152L89 121Q95 113 95 104Q94 93 98 83L103 70Q105 66 108 68Q111 70 108 78L105 95L120 66Q123 60 126 62Q129 64 126 70L117 92Q121 91 127 96L140 101Q148 103 148 108Q147 113 135 113Q134 121 124 125L118 134Q106 139 100 146L79 175L69 183Z')+
      cut('M128 99a2.5 2.5 0 1 0 .1 0ZM58 169l14-12-7 10ZM111 126q6 1 11-4-3 6-11 7Z')+
      type(66,199,6,'PAPER SHADOW THEATRE',mono+' letter-spacing="1.1"')),
    puppetStage:ink('blue',
      path('M18 50h155v10H18ZM18 59h31q-2 31-19 54l6 5-2 4 7 35H18Zm124 0h31v103h-24l7-39-4-4 3-5q-13-19-13-55Z')+
      path('M16 175h160v7H16ZM19 183h35v2H19Zm125 0h28v2h-28Z')+
      cut('M24 68l2 31-4 6Zm136-4 4 35 1-25-3-11Zm-137 70 4 16h-4Z')+
      type(19,42,15,'Shadow Show',serif+' font-weight="bold" font-style="italic"')+
      type(172,41,6,'SEAT 15',mono+' text-anchor="end"')),
    keyBoard:ink('blue',
      path('M23 61l7-9h132l8 9v115l-8 9H30l-7-9Z')+
      cut('M28 63l6-6h124l8 7-9-4H34Zm1 104v7l6 6h112l-113 2-7-8Z')+
      '<g fill="'+PAPER+'">'+type(96,81,14,'KEY SERVICE',serif+' text-anchor="middle" letter-spacing="1.9" font-weight="bold"')+'</g>'+
      type(24,195,6,'SPARES CUT WHILE YOU WAIT',mono+' letter-spacing=".9"')),
    // The brass plate is bilaterally symmetric about paper x = 108. Its
    // machined keyway and both screw slots are symmetric too.
    keyEscutcheon:'<path fill-rule="evenodd" d="M108 82Q128 82 128 100L121 105V144L128 151V163Q120 173 108 175Q96 173 88 163V151L95 144V105L88 100Q88 82 108 82Z M108 113a8 8 0 1 0 0 16a8 8 0 1 0 0-16Z M105 129h6l3 13h-12Z M102 92h12v3h-12Z M103 158h10v3h-10Z"/>',
    keyCut:ink('rust','<g transform="rotate(-26 91 143)">'+
      '<path fill-rule="evenodd" d="M41 134Q48 121 60 127Q69 129 70 137H139v12h-6v-5h-5v7h-6v-8h-7v-2H69Q65 151 54 153Q39 153 39 141Q39 137 41 134Z M46 138Q46 144 51 146Q58 148 61 141Q63 134 56 133Q49 131 46 138Z"/>'+
      inkLine('M75 136h40',1.2)+'</g>'+path('M142 186h21v3h-21Zm6 5h15v2h-15Z')),
    supperCloth:ink('lake',
      path('M19 101l72-30 84 40-5 69-64 14-85-19Z')+
      '<g fill="'+PAPER+'">'+Array.from({length:5},(_,j)=>Array.from({length:7},(_,i)=>(i+j)%2===0?path('M'+(28+i*18+j*1.3)+' '+(125+j*10-i*2.6)+'l9-1.4 3.7 5-9.5 1.3Z'):'').join('')).join('')+'</g>'+
      type(24,202,5.8,'COUNTER PRINT / NIGHT WINDOW',mono+' letter-spacing=".55"')),
    supperBowl:ink('rust',
      path('M39 126Q40 153 68 163L71 168H105L110 162Q129 153 135 134Q147 136 154 126Q159 118 153 115Q147 111 136 117V115Q86 102 39 119Z')+
      cut('M43 121Q86 110 130 117Q110 128 70 128Q50 127 43 124ZM138 121Q146 116 150 119Q149 126 136 128Z')+
      path('M66 102Q73 94 66 87Q58 80 69 68Q64 79 72 85Q83 95 66 102ZM91 100Q101 90 93 77Q87 67 97 57Q93 67 99 75Q111 91 91 100Z')+
      path('M108 96q11-8 7-16q-4-7 3-15-3 8 1 13 8 12-11 18Z')),
    supperSlip:ink('blue','<g transform="rotate(12 137 132)">'+
      '<path fill-rule="evenodd" d="M115 84h45v84l-4-3-4 3-4-3-5 3-4-3-5 3-4-3-4 3-4-3-3 2Z M119 124h36v11h-36Z"/>'+
      '<g fill="'+PAPER+'">'+type(119,94,5.2,'NIGHT SHIFT',mono)+type(119,106,11,'No. 3',serif+' font-style="italic"')+
      path('M119 111h34v1.5h-34Zm0 5h21v1.5h-21Zm0 25h10v2h-10Zm0 7h25v1.8h-25Zm0 5h33v1.8h-33Z')+'</g></g>'+
      type(23,48,18,'Soup at Nine',serif+' font-style="italic" font-weight="bold"')+
      inkLine('M24 55h72m4 0h9',1.6)),
    washCabinet:ink('lake',
      '<path fill-rule="evenodd" d="M24 88l5-6h136l4 6v83H24Z M37 125a25 25 0 1 0 50 0a25 25 0 1 0-50 0Z M105 116a25 25 0 1 0 50 0a25 25 0 1 0-50 0Z"/>'+
      path('M21 174h53v5H21Zm109 0h42v5h-42ZM26 72h52v5H26Z')+
      '<g fill="'+PAPER+'">'+type(74,96,4.5,'WASH / 14',mono+' letter-spacing=".5"')+
      inkLine('M96 90v65',1).replace('currentColor',PAPER)+
      type(34,161,5,'TWELVE MIN.',mono+' letter-spacing=".5"')+circle(155,93,3.2)+circle(144,94,1.3)+
      path('M31 97h20v1H31Zm0 3h15v1H31Zm72-7h19v1h-19Zm49 14h8v2h-8Zm-119 29h5v10h-5Z')+'</g>'+
      path('M155 90l1 4 2-2-1-3Z')+
      cut('M30 91h25v4H30Zm108 65h24v4h-24Zm-1 6h21v2h-21Z')+
      type(23,61,16,'Coin Laundry',serif+' font-style="italic" font-weight="bold"')+
      type(23,195,5.8,'WASH • RINSE • HIGH SPIN',mono+' letter-spacing=".6"')),
    washDrums:washPort+'<g transform="rotate(180 96 120)">'+washPort+'</g>',
    washTag:ink('blue','<g transform="rotate(-9 130 143)">'+
      path('M105 131h49l10 10-9 20h-50Z')+
      '<g fill="'+PAPER+'">'+type(111,142,6,'MACHINE B',mono+' letter-spacing=".3"')+type(110,154,9,'SPIN',serif+' font-weight="bold"')+circle(154,140,2.2)+'</g></g>'+
      inkLine('M152 136q12-8 12-20q0-6-3-9',1.8)+
      path('M30 184h40v2H30Zm52 0h3v5h-3Z')),
    floristStems:ink('lake',
      inkLine('M100 179Q92 120 52 85m48 94q15-73 43-110m-43 110q-9-55-6-111m6 111q13-51 33-66',4)+
      path('M75 116q-25 2-36-20 26 1 36 20Zm8 12q2-20 14-27-1 21-14 27Zm37-13q12-23 30-22-8 19-30 22Zm-18 33q-14-18-12-27 13 9 12 27Z')+
      cut('M52 103q12 8 19 11-11-3-19-11Zm78 2q8-7 13-8-5 1-13 8Z')+
      type(23,42,18,'Late Blooms',serif+' font-style="italic" font-weight="bold"')+
      type(24,53,5.6,'CUT FLOWERS AFTER SIX',mono+' letter-spacing=".9"')),
    floristHeads:ink('rust',
      flower(51,82,1.05,-19)+bellflower(95,72,.78,11)+bellflower(143,72,.97,29)+
      flower(127,116,.88,-5)+
      path('M73 92q5-4 10-1-4 6-10 1Zm72 26q7 1 8 7-7-1-8-7Z')),
    floristWrap:ink('blue',
      '<path fill-rule="evenodd" d="M37 102l42 17 43-12 38-20-19 53-29 49-13-7-8 10-36-55Z M61 118l36 39-19-33Z M114 130l26-24-12 24-20 13Z M98 169l29-24-5 8-21 20Z"/>'+
      cut('M95 161l-25-35 28 32Zm10 17 23-39 2-2-22 43Z')+
      path('M92 177q-10-10-15-3 5 9 15 8l-13 11 3 2 15-13 9 14 3-2-9-14q19 12 23 3-4-7-23-5Z')+
      inkLine('M24 207h84m14 0h41',1)+type(24,201,5.6,'PAPER FOR ONE BUNCH',mono+' letter-spacing=".7"')),
    sleeveJacket:ink('rust',
      path('M23 61h146v124H23Z')+
      cut('M29 68l19-2-18 6Zm129 103h5v9h-13l8-2Z')+
      '<g fill="'+PAPER+'">'+type(31,81,8,'COUNTER CUTS',mono+' letter-spacing="1"')+type(30,171,11,'SIDE B',serif+' font-weight="bold"')+'</g>'+
      type(23,46,14,'After Midnight',serif+' font-style="italic" font-weight="bold"')+
      type(23,197,5.8,'A FORTY-FIVE FOR THE WALK HOME',mono+' letter-spacing=".4"')),
    sleeveDisc:ink('blue','<path fill-rule="evenodd" d="M154 121a55 55 0 1 1-110 0a55 55 0 1 1 110 0Z M90 118a7 7 0 1 0 14 0a7 7 0 1 0-14 0Z"/>'+
      cut('M62 96q13-25 42-26-29 4-39 27Zm3 4q9-21 28-25-17 7-25 25Zm69 47q-12 17-29 18 16-4 26-19Zm3 3q-15 21-37 20 22-3 34-21Z')+
      path('M144 183h23v3h-23Zm7 6h16v1h-16Z')),
    // Ordinary numbered centre label. The ink numerals establish upright orientation.
    sleeveSpider:'<rect x="78" y="107" width="42" height="25" rx="7"/>'+
      '<path d="M93 113l-6 8v2h8m-2-10v14m17-14h-7l-1 6h4q5 0 5 4t-5 4h-4" fill="none" stroke="#203b51" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
    // A baggage-room waybill. The cancelling wheel really breaks the border:
    // its ink, not its bounding box, has to print last.
    parcelForm:ink('blue',
      inkLine('M24 42H154L170 58V193H24ZM30 47H151M30 186H164M24 122H170M24 125H170M35 151H156M35 175H108',1.8)+
      path('M30 63h7v42h-7zM41 63h3v42h-3zM48 63h3v42h-3zM29 34h39v3H29Z')+
      type(57,61,6,'NORTH YARD BAGGAGE OFFICE',mono+' letter-spacing=".6"')+
      type(54,93,33,'PARCEL',serif+' font-style="italic" font-weight="bold" textLength="106" lengthAdjust="spacingAndGlyphs"')+
      type(56,107,7,'EXPRESS   •   WAYBILL  12',mono)+
      type(34,137,6,'CONSIGNEE',mono)+type(35,148,10,'M. Bell, Station Road',serif+' font-style="italic"')+
      type(34,165,6,'ROUTE',mono)+type(75,171,10,'via Larch',serif+' font-style="italic"')+
      circle(159,54,2.2)+type(118,183,6,'STUB  068',mono)),
    parcelCancel:ink('rust','<g transform="rotate(-13 105 118)">'+
      inkLine('M127 107c12-6 20 7 34 1m-33 5c10-4 21 7 34 2m-34 5c11-4 21 7 31 2m-31 5c10-4 18 6 26 3',2.3)+
      '<circle cx="102" cy="116" r="25.5" fill="none" stroke="currentColor" stroke-width="3"/>'+
      inkLine('M83 108q18-21 37-2M83 124q15 20 32 7M81 111h39m-38 10h37',1.2)+
      type(102,119,8,'17·40',mono+' text-anchor="middle" font-weight="bold"')+
      path('M97 102l3-6 3 6Zm10 26h5v2h-5Z')+'</g>'),
    // The coloured water is behind an enamel gauge. The key numerals and
    // knife-edge waterline cross the staff; hiding them is a different print.
    gaugeWater:path('M24 115q19-7 37 0t43-1t34 4q19 4 30-2v59q-19 7-38 0t-40 1t-39-1q-18-5-27-1Z')+
      cut('M29 130q19-6 34 0q-18-2-34 3Zm79 23q18-8 43-3q-19-1-43 6Zm-62 10q16-6 32-1q-17-2-32 4Zm78-31q15-4 29-1q-15 0-29 4Z')+
      path('M24 179q14-4 30 1l-17-1-13 3Zm105-1q15 4 37-1l-1 3q-22 4-36-2Z'),
    gaugeStaff:path('M79 51l5-5h17l4 5v131l-5 5H79Z')+
      cut('M82 58h11v3H82Zm0 10h6v2h-6Zm0 10h11v3H82Zm0 10h6v2h-6Zm0 10h11v3H82Zm0 10h6v2h-6Zm0 10h11v3H82Zm0 10h6v2h-6Zm0 10h11v3H82Zm0 10h6v2h-6Zm0 10h11v3H82Zm0 10h6v2h-6Z')+
      '<g fill="'+PAPER+'">'+circle(97,52,1.4)+circle(97,178,1.4)+'</g>',
    gaugeReadings:ink('blue',type(23,40,18,'Low Water',serif+' font-style="italic" font-weight="bold"')+
      type(23,51,5.6,'BEND SURVEY / STATION 4',mono+' letter-spacing=".3"')+
      type(94,81,8,'3',mono+' font-weight="bold"')+type(94,101,8,'2',mono+' font-weight="bold"')+
      type(94,121,8,'1',mono+' font-weight="bold"')+type(94,141,8,'0',mono+' font-weight="bold"')+
      path('M61 111l12 4-12 4v-3H31v-2h30ZM105 115l10-4v3h23v2h-23v3Z')+
      type(122,108,6,'06:15',mono)+inkLine('M23 192h146',.9)+
      type(23,203,6,'ALDER BEND',mono+' letter-spacing="1"')+type(170,203,6,'L.W. / 13',mono+' text-anchor="end"')),
    // Two foreground blocks never meet. The track's wires cross each one.
    tramLine:ink('blue',type(22,45,20,'Last tram',serif+' font-style="italic" font-weight="bold"')+
      type(23,57,5.8,'NORTH LOOP  /  NIGHT SERVICE',mono+' letter-spacing=".65"')+
      inkLine('M20 95l151-30M20 99l151-29M28 154l139-28M31 160l137-29M24 168l146 14m-137-8 132 15',2)+
      path('M36 149l4-1 8 11-4 1Zm20-4 4-1 8 10-5 2Zm22-5 4-1 8 11-5 1Zm21-4 4-1 8 11-5 1Zm21-5 4-1 8 11-4 1Zm20-4 4-1 7 10-4 1Z')+
      type(23,205,6,'GATE C',mono+' font-weight="bold"')+type(169,205,6,'TRANSFER / 14',mono+' text-anchor="end"')),
    tramCar:ink('rust',inkLine('M68 104l19-23 21 11-16 12m-13-20 16-4',2.6)+
      path('M37 113l82-18 19 5q7 3 9 13l3 13-22 11-86 18-5-5Zm-4-1 4-5 82-18 17 6-17-1Z')+
      circle(57,151,5)+circle(116,138,5)+
      cut('M43 117l9-2 1 12-9 2Zm14-3 10-2 1 12-10 2Zm15-3 10-2 1 12-10 2Zm16-3 10-2 1 12-10 2Zm16-4 10-2 2 12-10 2Zm19-3 12 3 3 11-12 1Zm17 5 2 2 2 7-3 1ZM44 136l73-16v2l-73 16ZM130 125l14-6 1 2-14 6Z')+
      path('M145 123l7-1v3l-6 2Z')),
    // This die is bilaterally symmetric about paper x=108 (one pin step to
    // the right of centre), but NOT about its mounting pin or a horizontal axis.
    tramTransfer:path('M59 165h98v6q-7 3 0 7v7q-7 4 0 8v4H59v-4q7-4 0-8v-7q7-4 0-7Z')+
      cut('M65 169h86v1H65Zm0 22h86v2H65Zm11-14 5-4 5 4-5 3Zm54 0 5-4 5 4-5 3ZM91 184l4-5 4 5-4 3Zm26 0 4-5 4 5-4 3ZM103 176l5-5 5 5-5 6Z'),
    flywayA:swiftAt(west),flywayB:swiftAt(east),
    flywayMoon:circle(93,111,35)+
      path('M18 53h27v1H18Zm0 4h15v1H18Zm133 108h25v1h-25Zm8 4h17v1h-17ZM26 170q26-12 50-8q-24 0-50 10Zm63-6q31-11 64-6q-37-1-64 9Z')+
      '<text x="22" y="47" font-family="monospace" font-size="6" letter-spacing="1.2">NORTH PASS / 11</text>'+
      '<text x="22" y="194" font-family="Georgia,serif" font-style="italic" font-weight="bold" font-size="25" letter-spacing="1.8">Flyway</text>'+
      '<text x="23" y="206" font-family="monospace" font-size="5.3" letter-spacing="1.2">EVENING MIGRATION SURVEY</text>',
    sun:circle(115,84,47)+path('M68 86h-13v-2h13M149 118h28v2h-28M105 40v-13h2v13'),
    heron:path('M33 178Q37 144 63 128Q78 118 90 114Q98 107 85 100Q69 92 70 79Q73 66 93 67L123 71L140 83L102 78Q83 76 81 81Q80 86 98 92Q114 100 110 115Q107 123 96 131Q83 146 74 155Q58 172 33 178ZM72 150L76 151L62 198H58ZM61 155L65 155L52 198H48ZM43 199H116L107 202H35ZM53 205H93L90 208H47Z')+
      cut('M47 164Q60 146 79 137L75 145Q65 151 47 164ZM91 73a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0')+
      path('M120 198Q122 168 136 153Q129 170 125 198ZM128 198Q140 174 151 175Q143 180 133 198ZM115 200Q111 178 102 172Q107 182 110 200Z'),
    swell:path('M24 133Q52 99 91 124Q122 141 153 118L167 118Q154 164 120 172Q86 182 62 162Q40 145 24 161ZM26 171Q43 155 62 172Q90 191 122 181L102 191Q68 196 47 178L27 183Z')+
      cut('M45 141Q68 128 92 143Q112 155 134 149Q118 163 94 154Q67 139 45 141Z'),
    moon:path('M127 52Q153 56 157 79Q163 107 137 120Q106 135 90 107Q114 117 130 98Q149 78 127 52Z')+
      path('M79 69h13v2H79zM86 63h2v14h-2zM154 44h12v2h-12zM159 39h2v12h-2zM60 102h7v2h-7z'),
    train:path('M24 135H93V158H24ZM95 126H107V119H120V126H137L151 140V158H95ZM30 129h50v4H30zM151 151h12v5h-12z')+
      circle(40,160,8)+circle(79,160,8)+circle(110,160,8)+circle(137,160,8)+cut('M102 133H117V143H102ZM121 133H134L141 143H121ZM31 140H86V145H31Z'),
    peaks:path('M23 127L73 58L93 88L122 49L164 150H23Z')+cut('M57 80L73 58L90 82L76 78L69 86ZM103 75L122 49L142 77L124 70L118 82Z')+
      path('M25 172H163V175H25ZM34 180H161V182H34ZM42 186H130V188H42Z'),
    steam:path('M104 118Q99 108 111 103Q126 99 126 94Q128 90 122 86Q145 82 147 93Q149 104 130 109Q119 115 117 130H107Z')+
      circle(152,79,4)+circle(143,74,3),
    fox:path('M35 137Q20 115 31 99Q43 125 65 122L87 114L97 83L113 96L130 78L133 109L158 119L138 131L118 128L114 148L132 165L120 170L102 156L95 155L78 173L66 173L69 152Q49 151 35 137Z')+
      cut('M33 102Q47 130 66 125Q55 138 45 140Q30 129 33 102ZM118 119L140 127L152 120L138 123ZM120 112L126 110L126 115Z'),
    meadow:path('M17 181Q78 151 174 174L166 180L139 183L173 188Q102 205 29 192ZM34 179Q34 161 43 152L39 179ZM144 175Q145 150 161 142Q150 156 150 175ZM139 175Q132 156 121 156L134 177Z'),
    halo:circle(97,101,57)+path('M21 69H31V71H21ZM25 65H27V75H25ZM151 82H163V84H151ZM156 77H158V89H156Z'),
    branch:path('M33 55Q107 68 154 146L147 149Q105 81 30 62ZM69 67Q53 41 80 38Q93 45 69 67ZM94 82Q95 51 115 48Q126 67 94 82ZM112 97Q128 78 151 89Q142 108 112 97ZM125 117Q105 137 95 116Q112 106 125 117Z'),
    fruit:circle(74,96,18)+circle(108,118,20)+circle(142,145,17)+path('M67 168h37v3H67ZM59 174h44v2H59Z'),
    blossom:path('M51 105c-9-12 1-17 7-9c1-12 13-12 12 0c11-4 16 7 5 10c3 11-8 15-13 5c-8 8-17 1-11-6ZM106 157c-10-8-2-15 5-10c0-12 11-12 12-1c8-4 15 5 6 10c4 8-4 14-11 7c-7 6-15 1-12-6Z'),
    coast:path('M18 178Q38 161 58 159L64 146L98 146L105 159L157 172L176 188L165 195H22ZM25 200h134v3H25zM57 207h92v2H57z')+
      cut('M33 184Q67 170 104 176L102 179Q70 175 40 185Z'),
    tower:path('M72 158L78 96H99L107 158ZM75 96L77 83H101L103 96ZM74 81L89 69L105 81Z')+
      cut('M85 85h10v7H85zM84 143h10v15H84zM79 108h21v7H79zM77 126h25v6H77z'),
    beam:path('M90 88L176 54L168 83L90 93ZM77 86L28 72L30 90L77 93Z')+
      circle(133,53,3)+circle(144,45,2),
    // The band must sit behind the sail, and the spars must print over the sail.
    gust:path('M16 72Q47 51 75 58L112 72Q141 81 175 54L173 82Q141 103 111 92L74 79Q47 71 16 93ZM18 105Q49 89 78 98L111 111Q144 119 173 102L171 109Q141 127 109 118L76 106Q44 98 17 112Z')+
      path('M29 132h23v3H29zM35 139h10v2H35zM150 125h16v2h-16z'),
    kite:path('M98 32L150 78L110 147L55 88Z')+
      cut('M66 85L97 45L89 75ZM114 102L139 80L116 123Z')+
      path('M46 63h17v3H46zM40 70h11v2H40z'),
    rigging:path('M97 33L101 36L113 144L109 147ZM56 86L148 76L150 79L58 90Z')+
      '<path d="M110 145C125 166 86 173 96 185S127 196 120 211" fill="none" stroke="#203b51" stroke-width="3" stroke-linecap="round"/>'+
      path('M117 157L133 153L127 164ZM99 173L81 167L88 180ZM107 190L124 181L122 194Z')+
      circle(104,83,4),
    // Both spot inks overlap the façade, but never each other.
    marketFacade:path('M35 180V92H62V62H78V42H129V57H139V87H158V180H171V185H21V180Z')+
      circle(104,86,25)+
      cut('M69 63h5v14h-5ZM135 94h12v13h-12ZM135 112h12v5h-12ZM54 147h24v33H54Zm29 0h30v15H83Zm43 0h17v33h-17Z')+
      path('M28 193h120v3H28Zm18 9h107v2H46Zm-24 6h53v2H22Z'),
    marketClock:circle(104,86,19)+
      cut('M102 70H106V73H102ZM117 84H120V88H117ZM102 99H106V102H102ZM88 84H91V88H88ZM102 84L112 77L114 80L107 87L110 94L107 96L101 87Z'),
    marketAwning:path('M32 119H154L163 137Q154 145 145 137Q136 145 127 137Q118 145 109 137Q100 145 91 137Q82 145 73 137Q64 145 55 137Q46 145 37 137Q28 144 22 136Z')+
      cut('M47 121h5l-6 15h-5ZM73 121h5l-4 15h-5ZM101 121h5l-1 15h-5ZM128 121h5l2 15h-5Z')+
      path('M150 151H169V163H150ZM163 146h2v5h-2Z')+
      cut('M154 155h11v2h-11Z'),
    // The emulsion is a single perforated silhouette. Do not paint the
    // windows paper-coloured: both lower inks must show *through* them.
    cinemaMoon:circle(99,105,47)+
      cut('M109 65Q129 70 136 90Q126 78 111 77ZM73 91q7-5 12 1q-5 6-12-1ZM112 133q9-8 15-5q-5 9-15 5Z')+
      path('M49 65l3-7 2 6 6 2-7 2-2 6-2-6-5-1ZM128 47l3-5 1 5 5 1-5 2-1 4-2-4-4-2Z')+
      circle(135,53,1.6),
    cinemaComet:'<g transform="translate(0 8)">'+path('M20 158Q63 124 111 99Q126 88 137 88Q149 88 147 98Q145 107 131 112Q96 122 32 166Q56 141 87 122Q59 134 20 158Z')+
      path('M36 173Q71 143 96 133Q65 152 40 173ZM17 166l11-9-4 7Z')+
      cut('M133 95q8-5 9-1q1 4-6 6q-6 0-3-5Z')+'</g>',
    cinemaFilm:'<g transform="rotate(8 96 120)"><path fill-rule="evenodd" d="M18 86H174V105l-5 4 5 5V151H18Z '+
      'M28 98h58v40H28Z M95 98h68v40H95Z '+
      Array.from({length:11},(_,i)=>'M'+(23+14*i)+' 89h7v5h-7Z M'+(23+14*i)+' 143h7v5h-7Z').join(' ')+'"/></g>'+
      // A clipped tail and an off-centre frame division identify the feed direction.
      path('M31 183h26v2H31Zm0 6h17v2H31Zm31-6h3v8h-3Zm5 0h1v8h-1Zm3 0h3v8h-3Z'),
    danceSteps:danceSole+'<g transform="rotate(180 '+(96+12*danceHalfTurn[0])+' '+(120+12*danceHalfTurn[1])+')">'+danceSole+'</g>',
    danceFloor:path('M42 51L102 31L155 102L162 145L131 192L57 196L33 139Z')+
      cut('M42 86L120 56L123 60L41 92ZM39 103L129 67L132 71L38 109ZM35 121L140 81L142 85L35 127ZM34 139L149 95L152 99L36 144ZM39 152L155 109L156 113L42 157ZM47 166L158 124L159 128L50 170ZM54 179L160 139L161 143L57 184Z'),
    danceType:'<g transform="rotate(-7 96 173)">'+
      path('M20 175H149L145 208H20Z')+
      '<text x="27" y="194" fill="'+PAPER+'" font-family="Georgia,serif" font-size="17.5" font-weight="bold" letter-spacing=".5">CROSS STEP</text>'+
      '<text x="27" y="202" fill="'+PAPER+'" font-family="monospace" font-size="5.7" letter-spacing="1">FRIDAY • THE ASH ROOM</text></g>'+
      path('M145 47l9-15v10l12-4-9 8 5 7-10-3-5 9ZM44 71l-8-7 6 2 3-7 1 8 5 2-6 1Z')+
      '<path d="M88 92q13-1 20 15t15 9m-1 -4l3 4-5 3" stroke="'+colors.rust+'" stroke-width="2" stroke-linecap="round" fill="none"/>'
  };
  // The artwork is authored in final page coordinates. Each plate’s registration data
  // describes how its physical origin differs from the page, allowing different puzzles.
  const p=(id,name,color,want={},start={})=>({id,name,color:colors[color],want:{x:0,y:0,r:0,f:false,...want},start:{x:0,y:0,r:0,f:false,...start}});
  const jobs=[
    {id:'heron',title:'Marsh Heron',issue:'01',subtitle:'Wildlife proof / two inks',intro:'One plate is out of register. Move the orange plate until its sun sits where it belongs.',tip:'Use the dashed grid or nudge buttons. The blue plate is already lined up.',plates:[
      p('sun','Sun','rust',{}, {x:-1,y:1}),p('heron','Heron','blue')], order:[['sun','heron']]},
    {id:'tide',title:'Moon Tide',issue:'02',subtitle:'Harbour circular / two inks',intro:'One plate was mounted backwards. The crescent on the reference shows which way round it goes.',tip:'Mirror changes left and right. Moving the plate does not change which way the crescent faces.',plates:[
      p('moon','Crescent','gold',{x:1,f:true},{x:0}),p('swell','Swell','blue',{y:-1},{y:-1})],order:[]},
    {id:'switchback',title:'Switchback',issue:'03',subtitle:'Railway broadside / three inks',intro:'The train should pass in front of the mountains. Stack the plates to keep the carriage visible.',tip:'The plate marked “Printed last” sits on top. Moving a plate up in the stack does not move it on the paper.',plates:[
      p('train','Carriage','blue'),p('steam','Steam','gold',{f:true},{f:false,y:-1}),p('peaks','Summits','lake',{y:1},{y:1})],order:[['steam','peaks'],['peaks','train']]},
    {id:'fox',title:'Fox at Dusk',issue:'04',subtitle:'Woodland study / three inks',intro:'Rebuild the separations for this wildlife print. Check the moon, then look at the fox’s nose and paws.',tip:'Turn rotates a plate a quarter turn at a time. Turn and Mirror are independent.',plates:[
      p('fox','Fox','rust',{r:0,f:true},{r:1}),p('meadow','Grass','lake',{x:1,y:0},{x:1,y:-1}),p('halo','Moon','pink',{y:1},{y:1})],order:[['halo','fox'],['fox','meadow']]},
    {id:'orchard',title:'Night Orchard',issue:'05',subtitle:'Growers’ print / three inks',intro:'The fruit and paper blossoms overlap the branch. This edition needs a careful stack as well as exact alignment.',tip:'Use the small registration marks while nudging. Study which ink is visible where two shapes cross.',plates:[
      p('fruit','Fruit','rust',{x:1,y:-1,r:3},{x:-1,y:0,r:3}),p('blossom','Blossoms','gold',{f:true,y:0},{y:0,f:false}),p('branch','Branch','violet',{x:-1,r:1},{x:0,r:0})],order:[['branch','fruit'],['fruit','blossom']]},
    {id:'lighthouse',title:'Last Light',issue:'06',subtitle:'Coast station / three inks',intro:'Finish the coast station’s last order. Find the beacon, keep the tower crisp, then bring in the land.',tip:'The beam needs to vanish behind the lantern and emerge on the other side. Watch the coastline along the foot of the tower.',plates:[
      p('tower','Tower','blue',{x:1,y:-1,r:1},{x:0,y:0,r:0}),p('coast','Headland','lake',{x:0,y:-1,f:true},{x:0,y:0,f:false}),p('beam','Beacon','gold',{x:-1,y:1,r:2},{x:0,y:0,r:1,f:true})],order:[['beam','tower'],['tower','coast']]},
    {id:'kite-weather',title:'Kite Weather',issue:'07',subtitle:'Seafront festival / three inks',intro:'A gust, a paper sail, and the rigging. All three plates slipped, and the festival print came out backwards in the stack.',tip:'Check where the wind disappears at the paper edge and where the dark spars cross the sail. The loose ribbons make a good landmark.',plates:[
      p('rigging','Rigging','blue',{x:0,y:1,r:0},{x:1,y:0,r:3,f:true}),
      p('kite','Paper sail','gold',{x:1,y:-1,r:1},{x:0,y:0,r:2}),
      p('gust','Wind band','lake',{x:-1,y:0,f:true},{x:0,y:1,f:false})],order:[['gust','kite'],['kite','rigging']]},
    {id:'market-clock',title:'Market Clock',issue:'08',subtitle:'Market opening / three inks',intro:'Restore the market hall’s opening-day print. The clock and striped awning have both slipped off their stonework.',tip:'Watch the clock hands and the sign at the awning’s right edge. The two spot inks never overlap each other.',plates:[
      p('marketAwning','Awning','rust',{y:1,r:3,f:true},{x:2,y:-1,r:1}),
      p('marketFacade','Façade','blue',{x:1,f:true},{x:-1,y:1,r:3,f:true}),
      p('marketClock','Clock face','gold',{x:-1,y:-1,r:2},{y:1,r:1,f:true})],
      order:[['marketFacade','marketAwning'],['marketFacade','marketClock']]},
    {id:'lunar-matinee',title:'Lunar Matinee',issue:'09',subtitle:'16 mm film society / three inks',intro:'A hand-tinted comet travels across two frames of a borrowed film reel. Return the society’s print to its signed proof.',tip:'Compare the comet on either side of the frame divider. Small sprocket holes are windows too, not cream ink.',plates:[
      p('cinemaComet','Comet','rust',{x:1,f:true},{x:-1,y:1,r:3}),
      p('cinemaFilm','Film strip','blue',{x:-1,y:1,r:1},{y:-1,r:1,f:true}),
      p('cinemaMoon','Moon','gold',{x:1,y:-1,r:1},{x:1,y:1})],
      order:[['cinemaMoon','cinemaComet'],['cinemaComet','cinemaFilm']]},
    {id:'cross-step',title:'Cross Step',issue:'10',subtitle:'Dance hall broadside / three inks',intro:'Two shoe prints, cut into opposite ends of one carving. The hall wants both steps on the beat.',tip:'The two blue shoes trade places with a half-turn. The pin is off-centre, so check where both heels land after a turn.',plates:[
      {...p('danceSteps','Footprints','blue',{r:3,f:true},{x:2,r:0,f:true}),halfTurnAt:danceHalfTurn},
      p('danceFloor','Dance floor','gold',{x:-1,y:1},{x:1,r:3}),
      p('danceType','Hall lettering','rust',{y:1},{y:-1,f:true})],
      order:[['danceFloor','danceSteps'],['danceFloor','danceType']]},
    {id:'flyway',title:'Flyway',issue:'11',subtitle:'Migration survey / two inks, three blocks',intro:'Two swifts cross the evening moon. The survey printer cut one bird and used it twice.',tip:'Either blue block can print either bird. Look for the wing that disappears behind the moon and the wing that stays dark.',plates:[
      p('flywayA','Swift A','blue',west,{x:0,y:1,r:3}),
      p('flywayB','Swift B','blue',east,{x:-1,y:-2,r:3}),
      p('flywayMoon','Survey moon','rust',{x:-1,y:1,r:1,f:true},{x:1,y:0,r:2})],
      interchangeable:['flywayA','flywayB'],order:[['flywayA','flywayMoon'],['flywayMoon','flywayB']]},
    {id:'parcel-label',title:'Parcel Label',issue:'12',subtitle:'Baggage-room waybill / two inks',intro:'One parcel for the evening train. The office kept a proof of the last label in the drawer.',tip:'The cancellation runs across the double rule. A patch of missing ink changes which mark looks freshly stamped.',plates:[
      p('parcelCancel','Cancel wheel','rust',{x:1,r:3},{x:-1,y:1,r:2,f:true}),
      p('parcelForm','Waybill','blue',{x:-1},{y:-1})],order:[['parcelForm','parcelCancel']]},
    {id:'river-gauge',title:'River Gauge',issue:'13',subtitle:'Alder Bend / survey field sheet',intro:'Produce the dawn reading for the river log. The field office files the print, not the measurement.',tip:'Read the edges at the waterline. A pale notch belongs to the enamel, not the water; a dark reading crosses the enamel.',plates:[
      p('gaugeReadings','Survey key','blue',{x:1,y:-1,r:3},{y:1,r:2}),
      p('gaugeStaff','Enamel staff','gold',{x:-1,y:1,f:true},{x:1,r:3,f:true}),
      p('gaugeWater','River','lake',{y:-1,r:1},{x:1,y:1,f:true})],
      order:[['gaugeWater','gaugeStaff'],['gaugeStaff','gaugeReadings']]},
    {id:'last-tram',title:'Last Tram',issue:'14',subtitle:'North Loop / night transfer',intro:'A transfer for the last car out. The conductor punched the coupon before the tracks went quiet.',tip:'The coupon has no writing. Compare the holes rather than the edge of the block.',plates:[
      p('tramCar','Night car','rust',{y:1,r:1,f:true},{x:-2,y:2,r:2}),
      {...p('tramTransfer','Fare punch','gold',{y:-1,r:1},{x:2,y:1,r:3}),mirrorAxisX:1},
      p('tramLine','North Loop','blue',{x:-1,r:3},{x:1,y:-1,r:1,f:true})],
      order:[['tramLine','tramCar'],['tramLine','tramTransfer']]},
    {id:'shadow-show',title:'Shadow Show',issue:'15',subtitle:'The Lantern Room / theatre bill',intro:'A paper hare takes a bow at the Lantern Room. Reprint the bill before the last performance.',tip:'The silhouette breaks the beam. Its cuff disappears at the wooden sill.',plates:[
      p('puppetStage','Proscenium','blue',{x:1,r:3},{x:-1,y:1,r:1,f:true}),
      p('puppetLight','Footlight','gold',{y:-1,f:true},{x:1,y:1,f:false}),
      p('puppetHare','Shadow hand','rust',{x:-1,y:1,r:1},{y:-1,r:3})],order:[['puppetLight','puppetHare'],['puppetHare','puppetStage']]},
    {id:'key-service',title:'Key Service',issue:'16',subtitle:'The all-night locksmith / shop card',intro:'One heavy key, one polished keyway. Match the locksmith’s shop card.',tip:'Both sides of the brass fitting are cut alike. The toothed edge of the key is not.',plates:[
      p('keyCut','Cut key','rust',{x:-1,y:1,r:2},{x:1,y:0,r:3,f:true}),
      p('keyBoard','Enamel sign','blue',{x:1,y:-1,r:1},{x:0,y:1,r:3,f:true}),
      {...p('keyEscutcheon','Brass fitting','gold',{x:0,y:-1,r:3},{x:2,y:1,r:0,f:true}),mirrorAxisX:1}],order:[['keyBoard','keyEscutcheon'],['keyEscutcheon','keyCut']]},
    {id:'soup-at-nine',title:'Soup at Nine',issue:'17',subtitle:'Supper counter / service slip',intro:'The night cook saves a copy of every special. Rebuild the counter print, down to the cut in the slip.',tip:'One open line in the order slip lets ink through. Its solid lines block the same ink.',plates:[
      p('supperSlip','Order ticket','blue',{x:0,y:-1,r:1,f:true},{x:1,y:1,r:3}),
      p('supperBowl','Soup bowl','rust',{x:-1,y:1,r:3},{x:1,y:0,r:1}),
      p('supperCloth','Check cloth','lake',{x:1,r:2},{x:-1,y:-1,r:0,f:true})],order:[['supperCloth','supperBowl'],['supperBowl','supperSlip']]},
    {id:'coin-laundry',title:'Coin Laundry',issue:'18',subtitle:'Self-service machines / service plate',intro:'Two machines share a single drum block. Restore the laundrette’s service plate.',tip:'Both drums are on the same block. A half turn exchanges them; watch the water sloshing in each window.',plates:[
      p('washTag','Service tag','blue',{x:1,y:-1,r:2,f:true},{x:-1,y:1,r:0}),
      p('washCabinet','Machine case','lake',{x:-1,y:1,r:3},{x:1,y:0,r:1,f:true}),
      {...p('washDrums','Twin drums','gold',{x:1,y:0,r:1},{x:-2,y:2,r:2}),halfTurnAt:[0,0]}],order:[['washDrums','washCabinet'],['washCabinet','washTag']]},
    {id:'late-blooms',title:'Late Blooms',issue:'19',subtitle:'Station flower stall / wrapping sheet',intro:'The last bouquet is wrapped for the train home. Register the flower stall’s three blocks.',tip:'Some petals disappear under folded paper. Others show through the slits where the wrapper doubles back.',plates:[
      p('floristWrap','Paper cone','blue',{x:-1,y:0,r:2,f:true},{x:1,y:-1,r:3}),
      p('floristHeads','Flower heads','rust',{x:1,y:1,r:3},{x:-1,y:-1,r:1,f:true}),
      p('floristStems','Cut stems','lake',{y:-1,r:1,f:true},{x:-1,y:1,r:3,f:true})],order:[['floristStems','floristHeads'],['floristHeads','floristWrap']]},
    {id:'midnight-forty-five',title:'After Midnight',issue:'20',subtitle:'Counter Cuts / seven-inch single',intro:'File the final forty-five in its paper jacket. The numbered center label is printed as a separate ink.',tip:'Center the 45 label on the record and turn it upright.',plates:[
      p('sleeveSpider','45 label','gold',{y:-1,r:1},{x:-2,y:2,r:1,f:true}),
      p('sleeveDisc','Groove plate','blue',{x:-1,y:1,r:1,f:true},{x:1,y:-1,r:2}),
      p('sleeveJacket','Paper jacket','rust',{x:1,y:-1,r:2},{x:-1,y:1,r:3,f:true})],order:[['sleeveJacket','sleeveDisc'],['sleeveDisc','sleeveSpider']]},
    {id:'closing-rain',title:'Closing Rain',issue:'21',subtitle:'Station circular / four inks',
      intro:'The last porter is waiting beneath a rain canopy. Look for the small places where the window, canopy, figure and ticket cover one another.',
      tip:'Follow the edge of the canopy and the ticket corner. A small overlap can tell you which ink printed later.',
      plates:[
        p('rainStub','Ticket','rust',{},{x:-1,y:1,r:1,f:true}),
        p('rainWindow','Window','lake',{},{x:1,y:-1,r:2}),
        p('rainPorter','Porter','blue',{},{x:-1,y:0,r:1}),
        p('rainCanopy','Canopy','gold',{},{x:1,y:1,r:3,f:true})],
      order:[['rainWindow','rainCanopy'],['rainCanopy','rainPorter'],['rainPorter','rainStub']]},
    {id:'last-encore',title:'Last Encore',issue:'22',subtitle:'Late set poster / five inks',
      intro:'A small concert poster in five inks. Each separation still has a visible piece somewhere in the print.',
      tip:'Read the top of the curtain, the light around the performer, and the rail at the bottom. Small covered corners tell the story.',
      plates:[
        p('encoreRail','Rail','lake',{},{x:2,y:1,r:1,f:true}),
        p('encoreSinger','Singer','rust',{},{x:1,y:-1,r:2}),
        p('encoreHouse','Hall','blue',{},{x:0,y:2,r:1}),
        p('encoreBeam','Beam','gold',{},{x:-2,y:-1,r:3,f:true}),
        p('encoreDrape','Drape','violet',{},{x:1,y:-2,r:2,f:true})],
      order:[['encoreHouse','encoreDrape'],['encoreDrape','encoreBeam'],['encoreBeam','encoreSinger'],['encoreSinger','encoreRail']]},
    {id:"strand-mark",title:"Water Mark",issue:"23",subtitle:"Tide gauge at first light",
      intro:"A fresh strand of wrack caught on the tide gauge overnight. Its shadow is gone but the high-water mark stayed.",tip:"Read the gauge notches where the weed crosses the post.",plates:[
        p("strandWrack","Wrack","rust",{x:1,r:1},{x:-1,f:true}),
        p("strandWash","Tide wash","lake",{},{x:1,y:-1,r:1}),
        p("strandPost","Gauge","blue",{x:-1},{x:-1,y:1,r:3,f:true})],
      order:[["strandWash","strandPost"],["strandPost","strandWrack"]]},
    {id:"ringing-slip",title:"Little Tern",issue:"24",subtitle:"A ringer's field card",
      intro:"The wind took the bird before the sketch was finished. The thin flag on the leg is the only trace of the ringing station.",tip:"Look at how the bird's narrow leg joins the numbered flag.",plates:[
        p("ternWing","Bird","blue",{x:1,f:true},{x:-1,y:1,r:1}),
        p("ternFlag","Leg flag","rust",{y:1,r:3},{x:1,f:true}),
        p("ternBank","Sand bar","gold",{y:-1,r:1},{x:1,y:1,r:3})],
      order:[["ternBank","ternWing"],["ternWing","ternFlag"]]},
    {id:"bearing-book",title:"Bearing Book",issue:"25",subtitle:"The surveyor’s pocket compass",
      intro:"A brass compass, a chart leaf and a seal from the instrument room. The maker cut identical ticks on either side of the bezel.",tip:"The brass bezel has no left or right face. Read the crown and centre of the needle, not the pin.",plates:[
        p("compassWax","Wax seal","violet",{x:-1,y:1,f:true},{y:-1,r:3,f:true}),
        p("compassCord","Lanyard","rust",{y:-1,r:1},{x:1,r:3,f:true}),
        p("compassSheet","Chart leaf","blue",{},{x:-2,y:-2,r:1,f:true}),
        {...p("compassRing","Brass ring","gold",{r:3},{x:2,y:1,r:1,f:true}),mirrorAxisX:1}],
      order:[["compassSheet","compassRing"],["compassRing","compassCord"],["compassCord","compassWax"]]},
    {id:"herbarium-four",title:"Wrack Press",issue:"26",subtitle:"Herbarium sheet 04",
      intro:"Two strips of linen hold the dried wrack to its mount. Read the stalk through its label without treating the tape as another leaf.",tip:"The label is a separate block. Ink that never crosses can be pulled in either order.",plates:[
        p("herbTape","Linen","pink",{y:-1,r:3},{x:-1,f:true}),
        p("herbSlip","Label","blue",{},{x:1,y:1,r:2,f:true}),
        p("herbFrond","Specimen","lake",{r:1,f:true},{x:1,y:-1}),
        p("herbPaper","Folio","gold",{x:1,y:-1},{x:-1,y:1,r:2})],
      order:[["herbPaper","herbFrond"],["herbFrond","herbTape"],["herbFrond","herbSlip"]]},
    {id:"sounding-five",title:"Take a Sounding",issue:"27",subtitle:"Cast sheet from the inlet",
      intro:"The line paid out, the lead touched bottom, and a paper tally marked the cast. Each contact happens at a different height on the card.",tip:"Start with the lead and the loose tally, then trace the rope back to the reel.",plates:[
        p("loadLine","Sounding line","gold",{x:1,r:1},{x:-1,y:1,r:3,f:true}),
        p("loadTag","Cast tally","rust",{x:-1,f:true},{x:1,y:1,r:2,f:true}),
        p("loadWeight","Lead","violet",{r:2},{x:1,y:-1}),
        p("loadChart","Depth wash","lake",{y:-1,r:1},{x:1,y:1,f:true}),
        p("loadReel","Reel","blue",{y:1,f:true},{x:-1,r:2})],
      order:[["loadChart","loadReel"],["loadReel","loadLine"],["loadLine","loadWeight"],["loadWeight","loadTag"]]},
    {id:"return-bag",title:"Return Bag",issue:"28",subtitle:"Mailbag / last collection",
      intro:"The final mailing holds the folded chart and its cancellation. The field station gets one dispatch per tide. Look for the small crossings around the postage.",tip:"At the top corner the postmark cuts across the stamp. Elsewhere the string has its own crossing.",plates:[
        p("returnCancel","Postmark","violet",{},{x:-1,y:1,r:2}),
        p("returnTwine","Twine","blue",{y:-1,r:1,f:true},{x:1,y:1,r:3}),
        p("returnStamp","Postage","rust",{x:-1,r:3},{x:1,y:1,f:true}),
        p("returnMap","Fold-out","lake",{x:1,y:1,r:3},{x:-1,y:-1,f:true}),
        p("returnWrap","Wrapper","gold",{r:1},{x:1,y:-2,r:3,f:true})],
      order:[["returnWrap","returnMap"],["returnMap","returnTwine"],["returnTwine","returnStamp"],["returnStamp","returnCancel"]]},
    {id:'distant-signal',title:'Distant Signal',issue:'29',subtitle:'A lineside identification print',
      intro:'An amber sky, a semaphore and a ladder set into the verge. The printer kept this one in his cabin drawer.',tip:'The cabin kept the first good pull. The original postcard is available at the bench.',plates:[
        p('signalBlade','Blade','rust',{x:1,y:-1,r:3},{x:-2,y:1,r:1,f:true}),
        p('signalIron','Ironwork','blue',{x:-1,r:1,f:true},{x:1,y:-1,r:3}),
        p('signalSky','Evening','gold',{y:1},{x:1,y:-1,r:2,f:true})],
      order:[['signalSky','signalIron'],['signalIron','signalBlade']]},
    {id:'waiting-room',title:'The Waiting Room',issue:'30',subtitle:'A Saturday halt timetable',
      intro:'The porter has left a packed trolley below a clock that runs a minute fast. One copy went up in every waiting room.',tip:'Match the station print to the original postcard. No ink on the paper is decorative.',plates:[
        p('haltMinute','Minute hand & strap','blue',{x:-1,y:1,r:2},{x:1,y:-1,r:3,f:true}),
        p('haltBarrow','Barrow','rust',{x:1,r:2,f:true},{x:-1,y:1,r:3}),
        p('haltDial','Clock brass','gold',{y:-1,r:3},{x:1,y:1,r:1,f:true}),
        p('haltRoof','Canopy','lake',{x:1,y:1,r:1},{x:-1,y:-1,r:3,f:true})],
      order:[['haltRoof','haltDial'],['haltRoof','haltBarrow'],['haltDial','haltMinute'],['haltBarrow','haltMinute']]},
    {id:'tablet-exchange',title:'Tablet Exchange',issue:'31',subtitle:'Single-line token collection',
      intro:'A leather pouch passed the token for the single-track line from hand to hand. The line closed; the last one stayed at Cabin B.',tip:'The original is a print from the signal cabin’s archive.',plates:[
        p('tokenSeal','Seal & cord','violet',{x:1,y:-1,r:1,f:true},{x:-1,y:1,r:3}),
        p('tokenHoop','Catching hoop','lake',{y:1,r:3},{x:1,y:-1,r:1,f:true}),
        p('tokenPouch','Leather pouch','rust',{x:-1,r:2,f:true},{x:1,y:1,r:3}),
        p('tokenFrame','Catcher','blue',{x:1,y:1,r:3},{x:-1,y:-1,r:1,f:true}),
        p('tokenDusk','Hillside','pink',{x:-1,y:-1,r:1},{x:1,y:1,r:3,f:true})],
      order:[['tokenDusk','tokenFrame'],['tokenFrame','tokenPouch'],['tokenPouch','tokenHoop'],['tokenHoop','tokenSeal']]}
    ,{id:'return-to-mere',title:'Return to Mere',issue:'32',subtitle:'Two halves of a railway ticket',
      intro:'Two stubs filed together. Rain got into the booking office; these are the last legible impressions of the outward and return punches.',tip:'The booking clerk kept a specimen with the counterfoils still attached.',plates:[
        p('counterCancel','Mere stamp','violet',{x:1,r:3},{x:-1,y:1,r:1,f:true}),
        p('counterPunch','Vale punch','rust',{y:-1,r:2},{x:1,y:1,r:3}),
        p('counterBack','Return stub','lake',{x:-1,r:1},{x:1,y:-1,r:3,f:true}),
        p('counterOut','Outward stub','gold',{x:1,y:1,r:2,f:true},{x:-1,y:1,r:3}),
        p('counterFolio','Specimen book','blue',{x:1,r:2},{x:-1,y:1,r:1,f:true})],
      order:[['counterFolio','counterOut'],['counterFolio','counterBack'],['counterOut','counterPunch'],['counterBack','counterCancel']]}
    ,{id:'water-finch',title:'The Water Finch',issue:'33',subtitle:'A pressed-tin bird whistle',
      intro:'A water whistle from the toy works. Dip the tail in a teacup, blow softly, and the whole kitchen chirps.',tip:'The catalogue illustrator kept a specimen print for each toy.',plates:[
        p('finchSpout','Filling tube','blue',{x:-1,y:1,r:2,f:true},{x:1,y:0,r:3}),
        p('finchWing','Wing pressing','gold',{x:1,y:-1,r:0},{x:-1,y:1,r:2,f:true}),
        p('finchCase','Bird shell','rust',{x:0,y:1,r:1},{x:1,y:-1,r:2})],
      order:[['finchCase','finchWing'],['finchCase','finchSpout']]}
    ,{id:'latch-hound',title:'The Latch Hound',issue:'34',subtitle:'Two wheels from one die',
      intro:'The toy-shop dog rattles when you roll it. Its wheels came out of the same stamping press; the works never bothered to number them.',tip:'The set sold for sixpence. The bent tin ear was usually the first part lost.',plates:[
        p('houndEar','Loose ear','rust',{x:-1,r:1,f:true},{x:1,y:1,r:3}),
        p('houndWheelR','Wheel A','gold',toyAxleR,{x:-1,y:-1,r:2}),
        p('houndCoat','Enamel coat','lake',{x:1,y:1,r:3,f:true},{x:-1,y:-1,r:1}),
        p('houndWheelL','Wheel B','gold',toyAxleL,{x:1,y:-1,r:1,f:true}),
        p('houndRail','Clockwork frame','blue',{y:1,r:1},{x:1,y:-1,r:3,f:true})],
      interchangeable:['houndWheelL','houndWheelR'],
      order:[['houndRail','houndWheelL'],['houndRail','houndWheelR'],['houndRail','houndCoat'],['houndCoat','houndEar']]}
    ,{id:'weather-glass',title:'The Weather Glass',issue:'35',subtitle:'Storm glass, indigo and cork',
      intro:'A glassmaker fitted the narrow spout by hand. Indigo water made the rising meniscus visible across the kitchen.',tip:'The instrument maker filed a print beside each completed order.',plates:[
        p('rainStop','Cork','rust',{x:1,y:-1,r:3},{x:0,y:0,r:2,f:true}),
        p('rainLevel','Indigo water','blue',{x:-1,y:0,r:2},{x:1,y:-1,r:3}),
        p('rainBoard','Shelf bracket','blue',{x:0,y:1,r:1},{x:-1,y:1,r:0}),
        p('rainFlask','Blown glass','lake',{x:1,y:0,r:0,f:true},{x:-1,y:1,r:3})],
      order:[['rainBoard','rainFlask'],['rainFlask','rainLevel'],['rainFlask','rainStop']]}
    ,{id:'sunshine-recorder',title:'The Sunshine Recorder',issue:'36',subtitle:'Curved card and glass sphere',
      intro:'Each clear spell burns a mark in the paper strip. The observer changed the card at sunset, even on days when it came out blank.',tip:'The June card came in with the instrument when the station closed.',plates:[
        p('sunScorch','Burn record','umber',{x:-1,y:1,r:3,f:true},{x:1,y:0,r:1}),
        p('sunCard','Day card','pink',{x:0,y:-1,r:2},{x:-1,y:1,r:3,f:true}),
        p('sunOrb','Glass sphere','lake',{x:1,y:0,r:1},{x:-1,y:-1,r:3,f:true}),
        p('sunBench','Pedestal','blue',{x:1,y:1,r:0},{x:0,y:-1,r:3}),
        p('sunCheek','Brass cradle','gold',{x:-1,y:-1,r:2,f:true},{x:1,y:0,r:0})],
      order:[['sunBench','sunCheek'],['sunCheek','sunOrb'],['sunOrb','sunCard'],['sunCard','sunScorch']]}

    ,{id:'wind-register',title:'The Wind Register',issue:'37',subtitle:'Four cups from one carving',
      intro:'Above the station roof, the register kept turning when there was nobody left to read it. The ridge observer filed this impression with the daily figures.',tip:'This instrument was still in use when the lower station closed.',plates:[
        p('windIndex','Index flag','umber',{x:-1,y:1,r:0,f:true},{x:2,y:-1,r:1}),
        p('windFace','Dial face','pink',{x:1,y:1,r:2},{x:-1,y:-1,r:3,f:true}),
        {...p('windRotor','Cup rotor','lake',{x:1,y:0,r:0},{x:-2,y:-2,r:2,f:true}),quarterTurnAt:[0,0]},
        p('windMast','Cast mast','blue',{x:-1,y:0,r:3},{x:1,y:-2,r:0,f:true}),
        p('windSweep','Wind bands','gold',{x:0,y:1,r:2,f:true},{x:1,y:-1,r:3})],
      order:[['windSweep','windMast'],['windMast','windRotor'],['windRotor','windFace'],['windFace','windIndex']]}
    ,{id:'shutter-signal',title:'The Shutter Signal',issue:'38',subtitle:'Paired scarlet shutters',
      intro:'On the north head they raised red shutters when the wind cut off the road. The print joined the tide cards in the station drawer.',tip:'The card outlasted the signal. Salt wore the paint off the original leaves.',plates:[
        p('semCord','Haul cord','blue',{x:-1,y:2,r:1},{x:2,y:-1,r:2,f:true}),
        p('semLeafE','Leaf A','rust',flapEast,{x:1,y:-2,r:1,f:true}),
        p('semLeafW','Leaf B','rust',flapWest,{x:-1,y:2,r:3}),
        p('semStile','Signal frame','lake',{x:1,y:-1,r:2,f:true},{x:-2,y:2,r:3}),
        p('semGlow','Low cloud','gold',{x:-1,y:1,r:1},{x:2,y:-1,r:2,f:true})],
      interchangeable:['semLeafW','semLeafE'],
      order:[['semGlow','semStile'],['semStile','semLeafW'],['semStile','semLeafE'],['semLeafW','semCord'],['semLeafE','semCord']]}

    ,{id:'moon-door',title:'The Moon Door',issue:'39',subtitle:'A set for one figure',
      intro:'A cut-paper moon, a painted arch and a match struck at the foot of the stairs. The ticket cost one penny; the view from the wings was free.',tip:'Set No. 2 belonged to the North Street Playhouse.',plates:[
       p('moonDoor','Stage arch','blue',{x:-1,y:1,r:3},{x:0,y:-1,r:1}),
       p('moonPage','Match seller','rust',{x:1,y:-1,r:1},{x:0,y:1,r:2,f:true}),
       {...p('doorMoon','Moon spot','gold',{x:2,y:-1,r:1},{x:1,y:1,r:2,f:true}),mirrorAxisX:1},
       p('moonTreads','Cut steps','lake',{x:0,y:1,r:2,f:true},{x:-1,y:-1,r:1}),
       p('moonFloor','Rose ground','pink',{x:-1,y:0,r:0},{x:0,y:-1,r:3,f:true})],
       order:[['moonFloor','doorMoon'],['doorMoon','moonTreads'],['moonTreads','moonDoor'],['moonTreads','moonPage']]}
    ,{id:'lantern-whale',title:'The Lantern Whale',issue:'40',subtitle:'Sea piece for a paper stage',
      intro:'Two wires held up the whale. The lantern came from a dollhouse, and the waves ran on grooves cut in a cigar box.',tip:'The company travelled with the whole stage folded into a hat box.',plates:[
       p('whaleFloat','Front roller','rust',{x:0,y:-1,r:1},{x:2,y:1,r:3,f:true}),
       p('whaleRig','Lantern rig','violet',{x:-1,y:1,r:3},{x:1,y:0,r:0,f:true}),
       p('whaleBill','Cloud sheet','pink',{x:1,y:-1,r:2,f:true},{x:0,y:1,r:0}),
       p('whaleHull','Whale puppet','blue',{x:-1,y:0,r:0},{x:-2,y:-2,r:1,f:true}),
       p('whaleSwell','Back roller','lake',{x:1,y:1,r:1},{x:-1,y:0,r:2,f:true})],
       order:[['whaleBill','whaleRig'],['whaleBill','whaleSwell'],['whaleRig','whaleHull'],['whaleSwell','whaleHull'],['whaleHull','whaleFloat']]}

    ,{id:'ribbon-trick',title:'The Ribbon Trick',issue:'41',subtitle:'A conjuring bill',
      intro:'The magician always asked to borrow a scarf. On Thursdays the same red one turned up in the front row.',tip:'The two rings lived under the seat of the prop trunk.',plates:[
       p('hoopHand','Glove','gold',{x:1,y:0,r:0},{x:-1,y:1,r:3,f:true}),
       p('hoopFront','Near brass','blue',{x:-1,y:1,r:1},{x:1,y:0,r:0}),
       p('hoopBill','Poster ground','pink',{x:0,y:-1,r:0},{x:-1,y:0,r:2,f:true}),
       p('hoopSilk','Borrowed scarf','rust',{x:1,y:0,r:3,f:true},{x:-1,y:-1,r:2}),
       p('hoopBack','Far brass','lake',{x:0,y:1,r:1},{x:1,y:-1,r:0,f:true})],
       order:[['hoopBill','hoopBack'],['hoopBack','hoopSilk'],['hoopSilk','hoopFront'],['hoopSilk','hoopHand']]}

    ,{id:'uninvited-guest',title:'The Uninvited Guest',issue:'42',subtitle:'A mirror-room entertainment',
      intro:'Before the last bell the stage manager put out a chair. Nobody touched it, though the audience saw someone sit.',tip:'The glass travelled in its own padded case. The chair rode on the roof.',plates:[
       p('ghostKeeper','Stage keeper','blue',{x:1,y:1,r:2,f:true},{x:0,y:-1,r:0}),
       p('ghostScrim','Silver gauze','lake',{x:-1,y:0,r:0},{x:1,y:1,r:2,f:true}),
       p('ghostRoom','Pink room','pink',{x:0,y:-1,r:1},{x:-1,y:1,r:0}),
       p('ghostChair','Carved chair','rust',{x:1,y:-1,r:3},{x:-1,y:0,r:2,f:true}),
       p('ghostGuest','Visitor','gold',{x:-1,y:1,r:1,f:true},{x:0,y:-1,r:3})],
       order:[['ghostRoom','ghostChair'],['ghostRoom','ghostGuest'],['ghostChair','ghostScrim'],['ghostGuest','ghostScrim'],['ghostScrim','ghostKeeper']]}

    ,{id:'missing-key',title:'Found Loose',issue:'43',subtitle:'A rubbing from the returns drawer',
      intro:'The postman brought in a railway key with no parcel attached. The clerk took a rubbing before it went in the brass drawer.',tip:'Unclaimed effects, tray 17. One key, one tag, a length of string.',plates:[
        p('lostTag','Number tag','umber',{x:1,y:-1,r:1},{x:-1,y:0,r:3,f:true}),
        p('lostRub','Graphite rubbing','blue',{x:-1,y:1,r:2},{x:1,y:-1,r:1}),
        p('lostDocket','Ledger margin','lake',{x:0,y:-1,r:0},{x:1,y:1,r:2,f:true}),
        p('lostString','Red string','rust',{x:1,y:1,r:3,f:true},{x:0,y:-1,r:2}),
        p('lostEnvelope','Old wrapper','gold',{x:-1,y:0,r:1},{x:1,y:-1,r:0,f:true})],
      order:[['lostDocket','lostTag'],['lostEnvelope','lostRub'],['lostRub','lostString'],['lostString','lostTag']]}
    ,{id:'blind-letter',title:'The Blind Letter',issue:'44',subtitle:'An undelivered address',
      intro:'The address was four little drawings. Its brass reader was filed under the wrong name for twenty years.',tip:'A sorter added the tally mark when the evening bag came back.',plates:[
        p('blindSeal','Return seal','rust',{x:1,y:-1,r:3},{x:-1,y:1,r:1,f:true}),
        p('blindBand','Cotton band','gold',{x:-1,y:1,r:0},{x:1,y:-1,r:2,f:true}),
        p('blindLetter','Private letter','blue',{x:1,y:0,r:2,f:true},{x:-1,y:1,r:3}),
        p('blindGrille','Sorting grille','lake',{x:0,y:-1,r:3},{x:1,y:1,r:0,f:true}),
        p('blindCover','Letter cover','pink',{x:-1,y:1,r:1},{x:1,y:0,r:3})],
      order:[['blindCover','blindLetter'],['blindLetter','blindGrille'],['blindGrille','blindBand'],['blindBand','blindSeal']]}

    ,{id:'short-reed',title:'One Tooth Short',issue:'45',subtitle:'A reed kept for its missing tooth',
      intro:'The maker kept this broken reed because the gap left a stripe she could pick out from across the room.',tip:'Domestic loom. The original tooth went down between the floorboards.',plates:[
        p('reedShuttle','Thread shuttle','umber',{x:1,y:-1,r:3},{x:-1,y:1,r:1,f:true}),
        p('reedBraid','Pick of brick wool','rust',{x:0,y:-1,r:0},{x:1,y:1,r:2,f:true}),
        p('reedEast','Short bank','violet',{x:-1,y:1,r:1},{x:1,y:0,r:3}),
        p('reedWest','Long bank','blue',{x:1,y:0,r:2,f:true},{x:-1,y:1,r:3}),
        p('reedBoard','Sample card','gold',{x:0,y:1,r:0},{x:-1,y:-1,r:2})],
      order:[['reedBoard','reedWest'],['reedBoard','reedEast'],['reedWest','reedBraid'],['reedEast','reedBraid'],['reedBraid','reedShuttle']]}
    ,{id:'proper-mend',title:'A Proper Mend',issue:'46',subtitle:'Five inks to close a hole',
      intro:'The seat of the Sunday chair was mended twice, once in wool and once in this sample book.',tip:'No one remembers which guest put a heel through it.',plates:[
        p('mendNeedle','Bent darning needle','violet',{x:-1,y:1,r:2},{x:1,y:-1,r:3,f:true}),
        p('mendPicks','Brick picks','rust',{x:1,y:-1,r:0,f:true},{x:-1,y:1,r:1}),
        p('mendWarp','Blue warp','blue',{x:-1,y:1,r:3},{x:1,y:-1,r:0}),
        p('mendLinen','Frayed linen','gold',{x:1,y:0,r:1},{x:-1,y:1,r:3,f:true}),
        p('mendEgg','Darning egg','lake',{x:0,y:-1,r:0},{x:1,y:1,r:1,f:true})],
      order:[['mendEgg','mendLinen'],['mendLinen','mendWarp'],['mendWarp','mendPicks'],['mendPicks','mendNeedle']]}

    ,{id:'last-side',title:'The Last Side',issue:'47',subtitle:'One shellac side in a split sleeve',
      intro:'The lending room never charged for a scratched B-side. This one came back with its wax pencil still in the sleeve.',tip:'Elm Street lending library. Part of the price label was scraped away.',plates:[
        p('shellSticker','Dealer’s sticker','lake',{x:0,y:-1,r:1},{x:1,y:1,r:3,f:true}),
        p('shellSleeve','Torn paper sleeve','rust',{x:1,y:1,r:3},{x:-1,y:0,r:0}),
        {...p('shellDisc','Shellac grooves','blue',{x:1,y:-1,r:0},{x:0,y:1,r:1,f:true}),halfTurnAt:[0,-1]},
        p('shellChinagraph','Wax pencil','umber',{x:-1,y:1,r:1},{x:1,y:-1,r:3,f:true}),
        p('shellChit','Loan chit','gold',{x:-1,y:0,r:1},{x:1,y:-1,r:3})],
      order:[['shellChit','shellDisc'],['shellDisc','shellSleeve'],['shellSleeve','shellSticker'],['shellSticker','shellChinagraph']]}
    ,{id:'razor-splice',title:'Razor Splice',issue:'48',subtitle:'A field tape repaired on location',
      intro:'Halfway through the interview the tape broke. There is a breath missing where the operator joined it again.',tip:'Field tape, take eleven. Rain on the roof is audible just before the break.',plates:[
        p('tapeFeedDie','Reel A','blue',tapeFeed,{x:1,y:0,r:3,f:true}),
        p('tapeKnife','Splicing blade','lake',{x:-1,y:1,r:3},{x:2,y:-2,r:0,f:true}),
        p('tapeStock','Recording tape','rust',{x:1,y:-1,r:2},{x:-1,y:1,r:3,f:true}),
        p('tapeDeck','Felt deck','gold',{x:-1,y:-1,r:1,f:true},{x:1,y:1,r:2}),
        p('tapeTakeDie','Reel B','blue',tapeTake,{x:-1,y:1,r:2})],
      interchangeable:['tapeFeedDie','tapeTakeDie'],order:[['tapeDeck','tapeFeedDie'],['tapeFeedDie','tapeStock'],['tapeStock','tapeTakeDie'],['tapeTakeDie','tapeKnife']]}

    ,{id:'link-stitch',title:'The Link Stitch',issue:'49',subtitle:'A naked text block from the bindery',
      intro:'Only the boards came off. The binder kept the sewing and mounted the spine just as it came out of the book.',tip:'Larch Street, job 61. Both cut ends were left untrimmed.',plates:[
        p('sewTapeRight','Bent tape','rust',{x:0,y:1,r:3},{x:1,y:-1,r:2,f:true}),
        p('sewThread','Waxed linen','umber',{x:1,y:0,r:1},{x:-2,y:0,r:0}),
        p('sewCover','Blue bookcloth','blue',{x:1,y:0,r:3},{x:-1,y:1,r:1}),
        p('sewPages','Folded sections','gold',{x:1,y:-1,r:1,f:true},{x:0,y:1,r:2}),
        p('sewTapeLeft','Straight tape','lake',{x:-1,y:1,r:0},{x:1,y:0,r:2,f:true})],
      order:[['sewCover','sewTapeLeft'],['sewCover','sewTapeRight'],['sewTapeLeft','sewPages'],['sewTapeRight','sewPages'],['sewPages','sewThread']]}
    ,{id:'brass-corner',title:'The Brass Corner',issue:'50',subtitle:'The corner saved from an old atlas',
      intro:'The brass outlived two covers. On the third, the old pinholes still fitted.',tip:'Larch Street, job 62. The awl was made from an umbrella handle.',plates:[
        p('bindPunch','Scratch awl','umber',{x:1,y:-1,r:0},{x:0,y:0,r:2,f:true}),
        p('bindLeather','Goatskin','blue',{x:-1,y:1,r:1},{x:1,y:-1,r:2,f:true}),
        p('bindLining','Pastedown','lake',{x:1,y:-1,r:3},{x:-1,y:0,r:1}),
        {...p('bindCorner','Mitred brass','gold',{x:1,y:-1,r:1},{x:-1,y:1,r:3,f:true}),diagonalMitreAt:[0,-1]},
        p('bindSilk','Silk marker','rust',{x:-1,y:0,r:2,f:true},{x:1,y:1,r:3})],
      order:[['bindLining','bindLeather'],['bindLeather','bindSilk'],['bindSilk','bindCorner'],['bindCorner','bindPunch']]}

    ,{id:"penny-eclipse",title:"The Penny Eclipse",issue:"51",subtitle:"A working lantern slide from the lending cabinet",
      intro:"The lecturer brought the heavens into a room over the post office. Admission was a penny; wet boots were left downstairs.",tip:"Cabinet III. There is a little soot on the keeper.",plates:[
        p("eclipseCatch","Steel clip","violet",{x:1,y:-1,r:0},{x:-2,y:1,r:2}),
        p("eclipseLimb","Sun face","rust",{x:0,y:-1,r:1},{x:-1,y:-2,r:0}),
        p("eclipseTransit","Shade glass","lake",{x:0,y:0,r:1},{x:2,y:-2,r:2}),
        p("eclipseRegister","Loan slip","blue",{x:0,y:1,r:3},{x:2,y:2,r:0}),
        p("eclipseCell","Brass rim","gold",{x:-1,y:0,r:3},{x:2,y:0,r:3,f:true})],
      order:[["eclipseRegister", "eclipseLimb"], ["eclipseLimb", "eclipseCell"], ["eclipseCell", "eclipseTransit"], ["eclipseCell", "eclipseCatch"]]}

    ,{id:"seven-mile-fold",title:"Seven-Mile Fold",issue:"52",subtitle:"A Sunday walk borrowed from the library",
      intro:"The borrower marked the dry way round. After every walk the desk clerk folded the map along the same pale crease.",tip:"Sheet 7. The pencilled distance on the wrapper does not include the walk back.",plates:[
        {...p("foldBone","Bone tool","umber",{x:1,y:0,r:1},{x:-2,y:-1,r:3,f:true}),halfTurnAt:[1,-1]},
        p("foldMoor","Moor ink","lake",{x:-1,y:-1,r:3,f:true},{x:2,y:-2,r:3}),
        p("foldTurn","Map flap","rust",{x:1,y:-1,r:0},{x:1,y:-1,r:1}),
        p("foldWater","River","blue",{x:-1,y:0,r:1},{x:-2,y:-1,r:0,f:true}),
        p("foldCase","Cloth case","gold",{x:1,y:0,r:3},{x:-2,y:2,r:1})],
      order:[["foldCase", "foldMoor"], ["foldMoor", "foldWater"], ["foldWater", "foldTurn"], ["foldTurn", "foldBone"]]}

  ];
  function newProof(job){
    return {stack:job.plates.map(q=>q.id),plates:Object.fromEntries(job.plates.map(q=>[q.id,{...q.start}])),moves:0};
  }
  const bounded=x=>Math.max(-2,Math.min(2,x));
  function apply(proof,id,op,val){
    if(!Object.hasOwn(proof.plates,id))return false;
    const t=proof.plates[id];
    if(op==='order'){
      const i=proof.stack.indexOf(id),j=Math.max(0,Math.min(proof.stack.length-1,i+Math.sign(val)));
      if(i===j)return false;
      [proof.stack[i],proof.stack[j]]=[proof.stack[j],proof.stack[i]];
    }else if(op==='place'){
      const [x,y]=val.map(n=>bounded(Math.trunc(n)));
      if(t.x===x&&t.y===y)return false;
      t.x=x;t.y=y;
    }else if(op==='turn')t.r=(t.r+1)%4;
    else if(op==='mirror')t.f=!t.f;
    else return false;
    proof.moves++;
    return true;
  }
  function targetProof(job){
    const stack=[];
    for(let pass=0;pass<10&&stack.length<job.plates.length;pass++){
      for(const q of job.plates){
        if(!stack.includes(q.id)&&!job.order.some(([a,b])=>b===q.id&&!stack.includes(a)))stack.push(q.id);
      }
    }
    return {stack,plates:Object.fromEntries(job.plates.map(q=>[q.id,{...q.want}])),moves:0};
  }
  function acceptedPoses(q){
    const {want,halfTurnAt,mirrorAxisX}=q;
    if(q.diagonalMitreAt){
      // Reflection across the +45-degree mitre through (cx,cy). Reflect
      // the actual sheet position AND the carried basis R(r)·F, not just f.
      const [cx,cy]=q.diagonalMitreAt,x=cx+want.y-cy,y=cy+want.x-cx;
      return x===bounded(x)&&y===bounded(y)?[want,{x,y,r:(3-want.r+4)%4,f:!want.f}]:[want];
    }
    if(q.quarterTurnAt){
      const [cx,cy]=q.quarterTurnAt,poses=[];
      let {x,y,r}=want;
      for(let i=0;i<4;i++){
        if(x===bounded(x)&&y===bounded(y))poses.push({...want,x,y,r});
        [x,y,r]=[cx-(y-cy),cy+(x-cx),(r+1)%4];
      }
      return poses;
    }
    if(mirrorAxisX!==undefined){
      // Reflect the mounted plate across a vertical line on the *paper*.
      // Reflect its pin and basis together, not just its mirror setting.
      const x=2*mirrorAxisX-want.x;
      return x===bounded(x)?[want,{...want,x,r:(4-want.r)%4,f:!want.f}]:[want];
    }
    if(!halfTurnAt)return [want];
    // A half turn about the nominal pin sends the carving's centre to
    // its reflection in that pin. Shift the pin twice the offset so the
    // same artwork lands on the same paper, without requiring the same pose.
    const x=2*halfTurnAt[0]-want.x,y=2*halfTurnAt[1]-want.y;
    return x===bounded(x)&&y===bounded(y)?[want,{...want,x,y,r:(want.r+2)%4}]:[want];
  }
  const identity=id=>id;
  // A physical die may take either printing role. Change its stacking
  // constraints WITH its target pose: two swifts cannot share a landing.
  const roles=job=>job.interchangeable?[identity,id=>{
    const [a,b]=job.interchangeable;return id===a?b:id===b?a:id;
  }]:[identity];
  function checkLayout(job,proof,role){
    let registration=0,orientation=0;
    for(const q of job.plates){
      const t=proof.plates[role(q.id)], poses=acceptedPoses(q);
      const facing=poses.filter(p=>p.r===t.r&&p.f===t.f);
      if(!facing.length)orientation++;
      if(!(facing.length?facing:poses).some(p=>p.x===t.x&&p.y===t.y))registration++;
    }
    const stack=job.order.some(([a,b])=>proof.stack.indexOf(role(a))>proof.stack.indexOf(role(b)));
    return {ok:!registration&&!orientation&&!stack,registration,orientation,stack};
  }
  function check(job,proof){
    const cost=v=>v.registration+v.orientation+Number(v.stack);
    return roles(job).map(role=>checkLayout(job,proof,role)).reduce((a,b)=>cost(b)<cost(a)?b:a);
  }
  // Plate adjustments commute with the stacking operations. A drag is scored
  // in horizontal plus vertical grid steps, the same as keyboard nudges.
  function minimumLayout(job,role){
    const adjustments=job.plates.reduce((n,q)=>{
      const {start}=job.plates.find(piece=>piece.id===role(q.id));
      return n+Math.min(...acceptedPoses(q).map(want=>
        Math.abs(want.x-start.x)+Math.abs(want.y-start.y)
        +(want.r-start.r+4)%4+Number(want.f!==start.f)));
    },0);
    const start=job.plates.map(p=>p.id),queue=[[start,0]],seen=new Set([start.join('|')]);
    for(const [stack,d] of queue){
      if(job.order.every(([a,b])=>stack.indexOf(role(a))<stack.indexOf(role(b))))return adjustments+d;
      for(let i=0;i+1<stack.length;i++){
        const next=[...stack];[next[i],next[i+1]]=[next[i+1],next[i]];
        const key=next.join('|');
        if(!seen.has(key)){seen.add(key);queue.push([next,d+1]);}
      }
    }
    throw new Error('Invalid press order: '+job.id);
  }
  function minimumMoves(job){return Math.min(...roles(job).map(role=>minimumLayout(job,role)));}
  function restore(job,raw){
    const fresh=newProof(job);
    if(!raw||!Array.isArray(raw.stack)||raw.stack.length!==job.plates.length||new Set(raw.stack).size!==job.plates.length||!raw.stack.every(id=>Object.hasOwn(fresh.plates,id)))return fresh;
    const output={...fresh,stack:[...raw.stack],moves:Math.max(0,Math.min(99999,Number.isInteger(raw.moves)?raw.moves:0))};
    for(const id of output.stack){
      const q=raw.plates?.[id];
      if(q&&Number.isInteger(q.x)&&Number.isInteger(q.y)&&Number.isInteger(q.r)&&q.r>=0&&q.r<=3)output.plates[id]={x:bounded(q.x),y:bounded(q.y),r:q.r,f:q.f===true};
    }
    return output;
  }
  // The affine composition is T_current × inverse(T_reference). Its inverse
  // explicitly reverses rotation before reflection, including translated pivots.
  const t=(x,y)=>'translate('+x+' '+y+')';
  const rot=r=>'rotate('+(r*90)+')';
  const reflect=f=>'scale('+(f?-1:1)+' 1)';
  function plateTransform(now,want){
    return [t(96+now.x*12,120+now.y*12),rot(now.r),reflect(now.f),reflect(want.f),rot(-want.r),t(-96-want.x*12,-120-want.y*12)].join(' ');
  }
  function layer(q,now){
    return '<g fill="'+q.color+'" transform="'+plateTransform(now,q.want)+'">'+art[q.id]+'</g>';
  }
  return {PAPER,colors,jobs,newProof,targetProof,apply,check,restore,layer,plateTransform,minimumMoves};
});
