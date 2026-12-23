'use strict';
window.exhibitMotion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const one = (selector,root=document)=>root.querySelector(selector);
  const all = (selector,root=document)=>[...root.querySelectorAll(selector)];
  const ease = 'cubic-bezier(.16,.88,.26,1)';
  const cross = 'cubic-bezier(.65,.02,.18,1)';
  const animate = (node, frames, duration=600, delay=0, easing=ease) => {
    if(!node || reduced.matches) return;
    return node.animate(frames,{duration,delay,easing,fill:'backwards'});
  };
  const still = el=>el.getAnimations({subtree:true}).forEach(a=>{if(!a.animationName&&!a.transitionProperty)a.cancel()});
  const floatIn = (el,delay=0)=>animate(el,[{opacity:0,translate:'0 19px'},{opacity:1,translate:'0 0'}],680,delay);

  // Map the photographed quadrilateral to a flat rectangular wall in CSS pixels.
  function align(svg,width,height){
    if(!width || !height) return;
    const vb=svg.viewBox.baseVal;
    const [x0,y0,x1,y1,x2,y2,x3,y3]=svg.dataset.corners.split(',').map((v,i)=>+v/(i%2?vb.height:vb.width));
    const dx=x0-x1+x2-x3, dy=y0-y1+y2-y3;
    const det=(x1-x2)*(y3-y2)-(x3-x2)*(y1-y2);
    const p=(dx*(y3-y2)-dy*(x3-x2))/det;
    const q=(dy*(x1-x2)-dx*(y1-y2))/det;
    const sqToImage=new DOMMatrix([
      x1*(1+p)-x0,(y1*(1+p)-y0)*height/width,0,p/width,
      (x3*(1+q)-x0)*width/height,y3*(1+q)-y0,0,q/height,
      0,0,1,0, x0*width,y0*height,0,1
    ]);
    // Give the perspective transform enough source pixels. Otherwise the
    // browser first shrinks the entire photo to the size of the clipped frame.
    const [pw,ph]=svg.dataset.pixels.split(',').map(Number);
    const density=Math.max(1,window.devicePixelRatio || 1);
    const fx=Math.max(1,Math.min(3,pw/(width*density)));
    const fy=Math.max(1,Math.min(3,ph/(height*density)));
    svg.style.maxWidth='none';
    svg.style.width=width*fx+'px';
    svg.style.height=height*fy+'px';
    svg.style.transform=sqToImage.inverse().scale(1/fx,1/fy).toString();
  }
  function showFrame(slide){
    const svg=one('.framed',slide);
    align(svg,svg.parentElement.clientWidth,svg.parentElement.clientHeight);
  }
  function stageMotion(dir,prev,current){
    if(prev&&!reduced.matches){
      // A quick second click should continue from the pose being displayed.
      for(const effect of prev.getAnimations({subtree:true})){
        if(!effect.animationName&&!effect.transitionProperty)effect.pause();
      }
      const leave=(node,end,duration,delay=0)=>node.animate([end],{
        duration,delay,easing:cross,fill:'forwards'
      });
      leave(one('.hero-art',prev),{opacity:0,transform:`translateX(${-dir*8}%) scale(.935)`},465);
      all('.display span span,.display em',prev).forEach((el,i)=>
        leave(el,{opacity:0,transform:`translateY(${-dir*108}%)`},365,30*i));
      for(const el of all('.meta,.line-link,.eyebrow',prev))leave(el,{opacity:0},245);
      leave(prev,{opacity:0},545);
    }
    still(current);
    showFrame(current);
    const delay = prev ? 170 : 0;
    animate(one('.wall',current),[{opacity:prev?0:.45},{opacity:1}],prev?790:1100);
    animate(one('.fresco img',current),[{scale:'1.2'},{scale:'1'}],1950);
    const frame = one('.hero-art',current);
    animate(frame,[
      {opacity:0,transform:`translate3d(${prev?dir*11:0}%,${prev?0:4}%,0) scale(${prev?1.06:.93})`},
      {opacity:1,transform:'translate3d(0,0,0) scale(1)'}
    ],1080,delay+50);
    all('.display span span,.display em',current).forEach((el,i)=>
      animate(el,[
        {opacity:0,transform:`translateY(${dir*106}%) rotate(${dir*2.7}deg)`},
        {opacity:1,transform:'translateY(0) rotate(0)'}
      ],845,delay+98+i*94));
    floatIn(one('.eyebrow',current),delay+40);
    floatIn(one('.meta',current),delay+275);
    floatIn(one('.line-link',current),delay+345);
  }
  // A second view of the same photograph, clipped to a moving glass.
  // Position changes never alter the geometry or the data of the painting.
  function inspectArt(link) {
    const canHover=matchMedia('(hover:hover) and (pointer:fine)');
    const glass=document.createElement('span');
    const enlargement=document.createElement('span');
    glass.className='glass';
    glass.setAttribute('aria-hidden','true');
    glass.append(enlargement);
    link.append(glass);
    let drawing, frame, last, wait;
    function moveGlass(){
      frame=0;
      if(!last||!drawing)return;
      const rect=link.getBoundingClientRect();
      if(!rect.width)return;
      const x=last.clientX-rect.left, y=last.clientY-rect.top;
      const radius=glass.offsetWidth/2;
      const z=1.86;
      const px=x*link.offsetWidth/rect.width,py=y*link.offsetHeight/rect.height;
      // Keep the entire glass over the photograph at all four edges.
      const cx=Math.max(radius+2,Math.min(link.offsetWidth-radius-2,px));
      const cy=Math.max(radius+2,Math.min(link.offsetHeight-radius-2,py));
      const mx=Math.max(radius,Math.min(z*link.offsetWidth-radius,z*px));
      const my=Math.max(radius,Math.min(z*link.offsetHeight-radius,z*py));
      glass.style.translate=(cx-radius)+'px '+(cy-radius)+'px';
      enlargement.style.transform='translate3d('+(radius-mx)+'px,'+(radius-my)+'px,0) scale('+z+')';
    }
    function hide(){
      last=null;
      clearTimeout(wait);
      link.classList.remove('inspecting');
    }
    link.addEventListener('pointerenter',e=>{
      if(!canHover.matches||e.pointerType!=='mouse'||reduced.matches)return;
      last=e;
      clearTimeout(wait);
      wait=setTimeout(()=>{
        if(!last||!link.closest('.active')||!link.offsetWidth)return;
        drawing=one('.lit-frame svg',link).cloneNode(true);
        one('defs',drawing).remove();
        enlargement.replaceChildren(drawing);
        enlargement.style.width=link.offsetWidth+'px';
        enlargement.style.height=link.offsetHeight+'px';
        align(drawing,link.offsetWidth,link.offsetHeight);
        moveGlass();
        link.classList.add('inspecting');
      },185);
    });
    link.addEventListener('pointermove',e=>{
      if(!last)return;
      last=e;
      if(!frame)frame=requestAnimationFrame(moveGlass);
    });
    link.addEventListener('pointerleave',hide);
    link.addEventListener('pointerdown',hide);
    window.addEventListener('resize',hide);
    window.addEventListener('scroll',hide,{passive:true});
    document.addEventListener('keydown',hide);
  }
  function room(hero){
    all('.hero-art',hero).forEach(inspectArt);
    const slides=all('.slide',hero);
    const buttons=all('[data-slide]',hero);
    const bar=one('.progress span',hero);
    const num=one('#current',hero);
    const n=slides.length;
    let pos=0, intent=0, revision=0, timer;
    const loaded=new Map();
    function load(i){
      if(loaded.has(i))return loaded.get(i);
      const slide=slides[i];
      const photo=one('image',slide);
      const bg=one('.fresco img',slide);
      if(!photo.dataset.href) return Promise.resolve();
      const decode=async()=>{
        const img=new Image();
        img.src=photo.dataset.href;
        bg.src=bg.dataset.src;
        await Promise.allSettled([img.decode(),bg.decode()]);
        photo.setAttribute('href',img.src);
      };
      loaded.set(i,decode());
      return loaded.get(i);
    }
    async function move(target,direction){
      intent=(target+n)%n;
      const ticket=++revision;
      if(intent===pos)return;
      await load(intent);
      if(ticket!==revision)return;
      const prev=slides[pos],cur=slides[intent];
      const dir=direction || (intent>pos?1:-1);
      pos=intent;
      clearTimeout(timer);
      for(const el of slides){
        if(el.classList.contains('leaving'))still(el);
        el.classList.remove('leaving');
      }
      prev.classList.replace('active','leaving');
      prev.inert=true;
      prev.setAttribute('aria-hidden','true');
      cur.classList.add('active');
      cur.inert=false;
      cur.removeAttribute('aria-hidden');
      stageMotion(dir,prev,cur);
      timer=setTimeout(()=>{
        prev.classList.remove('leaving');
        still(prev);
      },reduced.matches?0:565);
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===pos)));
      bar.style.transform=`scaleX(${(pos+1)/n})`;
      num.textContent=String(pos+1).padStart(2,'0');
      animate(num,[{opacity:0,translate:'0 7px'},{opacity:1,translate:'0 0'}],480);
      one('#announcement').textContent=`${pos+1} из ${n}. ${buttons[pos].ariaLabel}`;
      if(!navigator.connection?.saveData)load((pos+1)%n);
    }
    const observer=new ResizeObserver(entries=>{
      for(const {target,contentRect:{width,height}} of entries)align(one('.framed',target),width,height);
    });
    for(const frame of all('.lit-frame'))observer.observe(frame);
    for(const button of all('[data-move]')){
      const step=Number(button.dataset.move);
      button.onclick=()=>move(intent+step,step);
      button.onpointerenter=()=>load((pos+step+n)%n);
    }
    buttons.forEach((button,i)=>{
      button.onclick=()=>move(i);
      button.onpointerenter=()=>load(i);
    });
    document.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key)||scrollY>hero.offsetHeight*.52||one('dialog[open]')||e.target.matches('input,select,textarea')||e.altKey||e.ctrlKey||e.metaKey)return;
      const dir=e.key==='ArrowRight'?1:-1;
      e.preventDefault();move(intent+dir,dir);
    });
    swipe(hero,dir=>move(intent+dir,dir));
    const dust=one('.specks');
    for(let i=1;i<=27;i++){
      const mote=document.createElement('i');
      mote.style.cssText=`top:${(i*57.17)%96}%;left:${(i*37.31)%99}%;animation-delay:-${i*3.74}s;animation-duration:${10+i%6}s;`;
      dust.append(mote);
    }
    const inRoom=new IntersectionObserver(([entry])=>hero.classList.toggle('away',!entry.isIntersecting));
    inRoom.observe(hero);
    let frame=0, dx=0,dy=0;
    function light(){
      hero.style.setProperty('--cast',-5-dx*14+'px');
      hero.style.setProperty('--beam-x',dx*17+'%');
      hero.style.setProperty('--beam-y',dy*12+'%');
      hero.style.setProperty('--depth-x',-dx*14+'px');
      hero.style.setProperty('--depth-y',-dy*12+'px');
      frame=0;
    }
    hero.onpointermove=e=>{
      if(reduced.matches||e.pointerType!=='mouse')return;
      dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5;
      if(!frame)frame=requestAnimationFrame(light);
    };
    hero.onpointerleave=()=>{dx=dy=0;light()};
    if(!location.hash&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
      stageMotion(1,null,slides[0]);
      floatIn(one('header'),90);
      floatIn(one('.hero-controls'),370);
    }else showFrame(slides[0]);
    setTimeout(()=>{
      if(hero.classList.contains('away')||navigator.connection?.saveData||matchMedia('(pointer:coarse)').matches)return;
      load(1);
    },900);
  }
  function swipe(node,callback){
    let down=null,suppress=0;
    node.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary||e.target.closest('.hero-controls, .line-link'))return;
      suppress=0;
      down=[e.clientX,e.clientY];
    });
    node.addEventListener('pointercancel',()=>down=null);
    node.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')down=null});
    node.addEventListener('pointerup',e=>{
      if(!down)return;
      const dx=e.clientX-down[0],dy=e.clientY-down[1];
      down=null;
      if(Math.abs(dx)>46 && Math.abs(dx)>Math.abs(dy)*1.5){
        suppress=performance.now()+260;
        callback(dx<0?1:-1);
      }
    });
    node.addEventListener('click',e=>{
      if(performance.now()<suppress){e.preventDefault();e.stopImmediatePropagation()}
    },true);
  }
  // Start at the clicked painting. The ordinary link also works without storage.
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-art]');
    if(!a||reduced.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented)return;
    const target=one('.plate,.lit-frame,.hang',a)||one('.lit-frame',a.closest('.slide')||a);
    if(!target)return;
    const {x,y,width,height}=(one('.mount',target)||target).getBoundingClientRect();
    const tone=a.closest('#exhibit')?.style.getPropertyValue('--deep')||a.closest('#scale-room')&&getComputedStyle(a.closest('#scale-room')).getPropertyValue('--paint')||one('.tapestry',a.closest('#catalog')||a)?.style.getPropertyValue('--tint')
      || a.closest('.slide')?.style.getPropertyValue('--base')||'#43091a';
    try{sessionStorage.setItem('shopsart:opening',JSON.stringify({x,y,width,height,tone,id:a.dataset.art,framed:!target.matches('.plate'),time:Date.now()}))}catch{}
  });
  function teaserMotion(){
    if(one('.next-work').hidden)return;
    const teaser=one('.next-frame .mount');
    const artwork=one('image',teaser);
    new ResizeObserver(([{contentRect:r}])=>align(one('svg',teaser),r.width,r.height)).observe(teaser);
    const near=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      artwork.setAttribute('href',artwork.dataset.href);
      near.disconnect();
    },{rootMargin:'520px 0px'});
    near.observe(teaser);
  }
  function detail(){
    document.addEventListener('DOMContentLoaded',teaserMotion,{once:true});
    const plate=one('.stage .plate');
    let source;
    try{source=JSON.parse(sessionStorage.getItem('shopsart:opening'));sessionStorage.removeItem('shopsart:opening')}catch{}
    const matches=source && source.id===one('[data-work]').dataset.work && Date.now()-source.time<5000;
    if(matches&&source.width&&source.framed&&!reduced.matches){
      // Carry the frame in a separate layer so the album's clipping edge
      // cannot cut it off. A direct link just reveals the full photograph.
      const moving=document.importNode(one('#arrival').content.firstElementChild,true);
      const photo=one('image',moving);
      photo.setAttribute('href',photo.dataset.href);
      moving.classList.add('arrival');
      const r=plate.getBoundingClientRect();
      const cx=source.x+source.width/2-r.x-r.width/2,cy=source.y+source.height/2-r.y-r.height/2;
      const ratio=source.width/source.height;
      const w=Math.min(r.width*1.14,r.height*ratio*1.14);
      const h=w/ratio;
      Object.assign(moving.style,{width:w+'px',height:h+'px',left:r.x+(r.width-w)/2+'px',top:r.y+(r.height-h)/2+'px'});
      const wall=document.createElement('span');
      wall.className='arrival-wall';
      wall.setAttribute('aria-hidden','true');
      wall.style.backgroundColor=source.tone;
      document.body.append(wall,moving);
      animate(wall,[{opacity:1},{opacity:0}],610,0,'cubic-bezier(.36,.08,.28,1)');
      align(one('svg',moving),w,h);
      // Match the visible opening first. The print grows only once the
      // frame clears, so the two photographs share the same scale on contact.
      const [ow,oh]=one('#arrival').dataset.opening.split(',').map(Number);
      const inset=`scale(${Math.min(w*ow/r.width,h*oh/r.height)/100})`;
      animate(moving,[
        {transform:`translate(${cx}px,${cy}px) scale(${source.width/w})`},
        {transform:'none'}],405,0,'cubic-bezier(.36,.07,.18,1)');
      const fade=animate(moving,[{opacity:1},{opacity:0}],215,374,cross);
      const finish=()=>{moving.remove();wall.remove()};
      fade.onfinish=fade.oncancel=finish;
      addEventListener('pagehide',finish,{once:true});
      animate(one('.stage'),[{opacity:.25},{opacity:1}],540);
      animate(plate,[
        {opacity:0,transform:inset},{opacity:1,transform:inset,offset:.2},
        {opacity:1,transform:inset,offset:.36,easing:'cubic-bezier(.27,.64,.24,1)'},
        {opacity:1,transform:'none'}],540,335,'linear');
    }else floatIn(plate);
    all('.facts > *').forEach((node,i)=>floatIn(node,(matches?360:100)+55*i));
    all('.photo-belt button').forEach((node,i)=>floatIn(node,125+44*i));
  }
  if(one('.hero')){room(one('.hero'))}
  if(one('.stage'))detail();
  return {animate,swipe,floatIn,reduced,ease,cross,align};
})();
