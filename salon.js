'use strict';
(() => {
  const {align,animate,swipe,reduced,cross,ease}=window.exhibitMotion;
  const $=(s,node=document)=>node.querySelector(s);
  const all=(s,node=document)=>[...node.querySelectorAll(s)];
  const clamp=x=>Math.max(0,Math.min(x,1));
  function smooth(x){x=clamp(x);return x*x*(3-2*x)}
  const interpolate=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(' ');
  const sets=[];
  const resize=new ResizeObserver(entries=>{
    for(const {target,contentRect:{width,height}} of entries)align($('.framed',target),width,height);
    queue();
  });
  for(const node of all('.mount'))resize.observe(node);
  function passages(){
    const a=$('.threshold'),b=$('.paper'),controls=$('.hero-controls');
    sets.push((h,still)=>{
      const lift=clamp(1-a.getBoundingClientRect().top/h);
      const down=clamp(1-b.getBoundingClientRect().top/h);
      for(const [el,x] of [[a,lift],[b,down]]){
        const power=still?0:smooth((x-.06)/.32);
        el.style.setProperty('--open',power);
        el.style.setProperty('--spin',(power-1)*-110+Math.max(0,x-.36)*102+'deg');
        el.style.opacity=power*smooth((1-x)*7);
      }
      const away=still?0:smooth(lift/.205);
      controls.style.opacity=1-away;
      controls.style.visibility=away>=1?'hidden':'';
    });
  }

  // An unframed study accompanies the compact inventory on pointer devices.
  function preview(works){
    const mounted=$('.floating'),source=$('#studies').content;
    const capable=matchMedia('(hover:hover) and (pointer:fine) and (min-width:951px)');
    let active=null;
    function leave(){active=null;mounted.classList.remove('shown')}
    works.addEventListener('pointermove',ev=>{
      if(!capable.matches||reduced.matches||!works.classList.contains('list'))return;
      const tile=ev.target.closest('.tile');
      if(!tile||ev.target.closest('button'))return leave();
      if(tile!==active){
        active=tile;
        const plate=document.importNode($(`[data-preview="${tile.dataset.id}"] .plate`,source),true);
        const img=$('img',plate);
        img.loading='eager';
        img.src=img.dataset.full;
        img.decode().then(()=>{
          if(active!==tile)return;
          mounted.replaceChildren(plate);
          mounted.classList.add('shown');
          animate(plate,[{clipPath:'inset(0 90% 0 0)',scale:'1.065'},{clipPath:'inset(0)',scale:'1'}],490);
        }).catch(()=>{if(active===tile)leave()});
      }
      const x=Math.min(innerWidth*.71,Math.max(innerWidth*.56,ev.clientX+95));
      const y=Math.min(innerHeight*.76,Math.max(innerHeight*.24,ev.clientY));
      mounted.style.translate=`${x}px ${y}px`;
      mounted.style.rotate=(ev.clientX/innerWidth-.5)*8-3+'deg';
    });
    works.addEventListener('pointerleave',leave);
    works.addEventListener('rehang',leave);
    addEventListener('scroll',leave,{passive:true});
    reduced.addEventListener('change',leave);
  }

  function wall(){
    const root=$('#catalog'),works=$('.works'),tapestry=$('.tapestry'),pool=$('.pool');
    preview(works);
    const lights=[[0,86,77],[124,23,53],[22,62,99],[105,51,14]];
    const drapes=all('.wash img');
    const label=$('.section-lead'),letters=all('.letters span',label);
    const ornaments=all('.flourish',label);
    const turn=$('.turn img');
    let cards=[];
    function refresh(){
      cards=all('.tile:not([hidden])').map(el=>({
        el,hang:$('.hang',el),name:$('.caption',el),fav:$('.heart-btn',el),
        side:+el.dataset.pos-1,row:+el.dataset.row
      }));
      queue();
    }
    works.addEventListener('rehang',refresh);
    refresh();
    if(innerWidth>550)$('.search input').placeholder='Найти картину';
    for(const box of all('.plinth')){
      box.addEventListener('pointermove',ev=>{
        if(reduced.matches||ev.pointerType==='touch'||works.classList.contains('list'))return;
        const r=box.getBoundingClientRect();
        box.classList.add('pointing');
        box.style.setProperty('--peek-x',ev.clientX-r.left+'px');
        box.style.setProperty('--peek-y',ev.clientY-r.top+'px');
      });
      box.addEventListener('pointerleave',()=>box.classList.remove('pointing'));
    }
    function clearPeek(){$('.plinth.pointing')?.classList.remove('pointing')}
    works.addEventListener('rehang',clearPeek);
    addEventListener('scroll',clearPeek,{passive:true});
    root.addEventListener('pointermove',ev=>{
      if(reduced.matches||ev.pointerType==='touch')return;
      const r=tapestry.getBoundingClientRect();
      pool.style.translate=`${ev.clientX-r.left}px ${ev.clientY-r.top}px`;
      pool.style.opacity=.56;
    });
    root.addEventListener('pointerleave',()=>pool.style.opacity=0);

    sets.push((h,still)=>{
      const rect=root.getBoundingClientRect();
      if(rect.top>h+3||rect.bottom<-3)return;
      const list=works.classList.contains('list'),thin=innerWidth<=950;
      const lead=label.getBoundingClientRect();
      const bounds=cards.map(({el})=>el.getBoundingClientRect());
      const amount=still?1:clamp((h-lead.top)/Math.min(h*.45,400));
      letters.forEach((letter,i)=>{
        const t=smooth((amount-.036*i)/.69);
        letter.style.transform=`translateY(${(1-t)*122}%) rotate(${(1-t)*7}deg)`;
      });
      for(const rule of ornaments)rule.style.transform='scaleX('+smooth(amount)+')';
      $('#total').style.opacity=smooth((amount-.46)*2);
      turn.style.rotate=(still?0:(h-rect.bottom)*.216)+'deg';
      // Crossfade the room between the centres of consecutive rows.
      let section=0;
      const points=[];
      for(let i=0;i<bounds.length;i++){
        const b=bounds[i];
        if(thin&&!list?cards[i].el.dataset.small==='0':i%3===0)points.push(b.top+b.height*.36);
      }
      if(!still){
        for(let i=1;i<points.length;i++){
          section+=smooth((h*.49-points[i-1])/Math.max(1,points[i]-points[i-1]));
        }
      }
      const a=Math.floor(section)%4,b=(a+1)%4,t=section%1;
      tapestry.style.setProperty('--tint','rgb('+interpolate(lights[a],lights[b],t)+')');
      tapestry.style.setProperty('--drift',still?'0%':(clamp(-rect.top/Math.max(1,rect.height-h))-.5)*16+'%');
      drapes.forEach((img,i)=>{
        img.style.opacity=i===a?1-t:i===b?t:0;
        // The small tapestry stays visible until this row's texture is decoded.
        if(rect.top>h*.79||!img.dataset.full||navigator.connection?.saveData)return;
        if(i!==a && (i!==b||t<.08))return;
        const full=new Image();
        full.src=img.dataset.full;
        delete img.dataset.full;
        full.decode().then(()=>{img.src=full.src}).catch(()=>{});
      });
      cards.forEach(({hang,name,fav,side,row},i)=>{
        const r=bounds[i];
        if(r.bottom< -h*.2||r.top>h*1.25)return;
        const dir=thin?0:side;
        const depth=list?0:dir===0?1:dir;
        const offset=list||thin?0:(dir===0?0:dir===1?.06:.025);
        const t=still||list?1:clamp((h*(1-offset)-r.top)/Math.min(h*.47,r.height*.82));
        const left=Math.pow(1-t,2.4);
        const retreat=still||list?0:smooth((h*.09-r.bottom+r.height*.12)/(r.height*.3));
        const x=left*dir*(row%2?-1:1)*-24;
        const y=left*(dir?27:23)-retreat*12;
        hang.style.transform=left||retreat?
          `translate3d(${x}%,${y}%,0) scale(${1-left*.19-retreat*.12}) rotate(${left*depth*3.5}deg)`:'';
        hang.style.opacity=smooth(t*2.7)*(1-retreat*.73);
        const q=still||list?1:smooth((h-r.top-r.height*.51)/(r.height*.29));
        name.style.translate=q===1?'':'0 '+((1-q)*18)+'px';
        name.style.opacity=fav.style.opacity=q;
      });
    });
  }

  function details(){
    const area=$('#about'),view=$('.study'),lens=$('.loupe');
    const words=all('.chapter'),buttons=all('[data-study]');
    const pigment=$('.pigment'),backs=all('.pigment img'),iris=all('.scope div');
    const macros=all('.scope img'),tabs=$('.study-tabs'),narration=$('.narration');
    const tones=[[163,35,43],[127,49,10],[13,90,64]];
    let active=0,manual=0;
    function length(){
      return Math.max(0,area.offsetHeight-view.offsetHeight);
    }
    function step(index){
      const chosen=Math.min(2,Math.max(0,index));
      if(!length()){
        manual=chosen;
        paint();
      }else{
        const y=area.getBoundingClientRect().top+scrollY+length()*[0,.5,1][chosen];
        window.scrollTo({top:y,behavior:reduced.matches?'instant':'smooth'});
      }
    }
    buttons.forEach((button,i)=>button.onclick=()=>step(i));
    swipe(view,dir=>step(active+dir));
    const coarse=matchMedia('(pointer:coarse)');
    view.addEventListener('pointermove',ev=>{
      if(reduced.matches||coarse.matches)return;
      const r=view.getBoundingClientRect();
      lens.style.setProperty('--lens-x',((ev.clientX/innerWidth-.5)*-5)+'%');
      lens.style.setProperty('--lens-y',(((ev.clientY-r.top)/r.height-.5)*-5)+'%');
    });
    function updateText(index){
      if(active===index)return;
      const dir=index>active?1:-1;
      const last=words[active],next=words[index];
      for(const node of [...last.children,...next.children,last,next]){
        for(const a of node.getAnimations())if(!a.transitionProperty)a.cancel();
      }
      active=index;
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      words.forEach((word,i)=>{
        word.inert=i!==index;
        if(i!==index)word.setAttribute('aria-hidden','true');
        else word.removeAttribute('aria-hidden');
      });
      animate(last,[{opacity:.94,transform:'none'},{opacity:0,transform:'translateY('+(-24*dir)+'px)'}],205,0,cross);
      all('.title,p,a',next).forEach((el,i)=>animate(el,[
        {opacity:0,transform:'translateY('+dir*(i===0?48:32)+'px)'},
        {opacity:1,transform:'translateY(0)'}],635,125+i*60,ease));
    }
    sets.push((h,still)=>{
      const r=area.getBoundingClientRect();
      if(r.top>h+5||r.bottom<0)return;
      const range=length();
      if(range)manual=active;
      const t=range?clamp(-r.top/range):manual/2;
      const entry=still||!range?1:smooth((h-r.top)/h);
      const exit=still||!range?0:smooth((h-r.bottom)/h);
      const stages=[1,smooth((t-.085)/.329),smooth((t-.585)/.329)];
      const current=stages[2]>.5?2:stages[1]>.5?1:0;
      const pair=stages[2]>0?1:0;
      const fraction=stages[pair+1];
      pigment.style.setProperty('--tone','rgb('+interpolate(tones[pair],tones[pair+1],fraction)+')');
      backs.forEach((art,i)=>{
        art.style.opacity=(stages[i]-(stages[i+1]||0))*.44;
        art.style.transform=`scale(${1.09+(1-entry)*.13+exit*.14}) translateX(${still?0:(t-.5)*6}%)`;
      });
      for(let i=0;i<3;i++){
        const pan=still?0:(2*t-i);
        const zoom=i===2?1.09:1.13;
        macros[i].style.transform=`scale(${zoom+Math.abs(pan)*.18}) translateY(${pan*-3}%)`;
        if(i)iris[i].style.clipPath=`circle(${stages[i]*72}% at 50% 50%)`;
      }
      updateText(current);
      pigment.style.clipPath=entry>.999?'none':`circle(${10+entry*105}% at 68% 50%)`;
      const turn=still?0:-35+t*240+(entry-1)*110+exit*45;
      $('.orbit').style.transform='rotate('+turn+'deg)';
      lens.style.setProperty('--phase',-turn*.48+'deg');
      lens.style.transform=`translate3d(${(1-entry)*-28}%,${12*(1-entry)+exit*16}%,0) scale(${1+(1-entry)*.83+exit*.18})`;
      const arrival=smooth((entry-.13)/.8);
      narration.style.opacity=tabs.style.opacity=arrival*(1-exit);
      narration.style.transform=`translateY(${(1-arrival)*20-exit*9}%)`;
      tabs.style.transform=`translateY(${(1-arrival)*52}px)`;
    });
  }

  function closing(){
    const closing=$('#buy'),items=all('.faq details'),how=$('.how');
    const signature=$('.signature'),horizon=$('.horizon'),back=$('.horizon .plate');
    const left=$('span',signature),ornament=$('img',signature),right=$('i',signature);
    for(const item of items){
      const summary=$('summary',item);
      let current=null,opening=false;
      summary.addEventListener('click',ev=>{
        ev.preventDefault();
        opening=current?!opening:!item.open;
        const height=item.offsetHeight;
        current?.cancel();
        item.open=true;
        const target=opening?item.offsetHeight:summary.offsetHeight+1;
        item.style.overflow='hidden';
        const finish=()=>{
          item.open=opening;
          item.style.overflow='';
          current=null;
          queue();
        };
        current=animate(item,[{height:height+'px'},{height:target+'px'}],opening?505:310,0,opening?ease:cross);
        if(!current)return finish();
        current.onfinish=finish;
        animate($('p',item),opening?[{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}]:[{opacity:1},{opacity:0}],opening?365:225);
      });
    }
    sets.push((h,still)=>{
      const r=closing.getBoundingClientRect();
      if(r.top>h+3)return;
      const low=horizon.getBoundingClientRect();
      const bounds=items.map(e=>e.getBoundingClientRect());
      const t=still?1:smooth((h-r.top)/(h*.66));
      how.style.transform='translateY('+((1-t)*58)+'px)';
      how.style.opacity=smooth(t*1.95);
      $('em',how).style.translate=still?'0 0':(1-t)*21+'% 0';
      bounds.forEach(({top},i)=>{
        const k=still?1:smooth((h-top)/Math.min(h*.31,172));
        items[i].style.translate=((1-k)*50)+'px 0';
        items[i].style.opacity=Math.max(.08,smooth(k*1.6));
      });
      const seen=still?1:clamp((h-low.top)/low.height);
      const reveal=smooth((seen-.12)/.77);
      back.style.transform=`scale(${1+(1-seen)*.12}) translateY(${(1-seen)*11}%)`;
      signature.style.opacity=reveal;
      left.style.translate=((1-reveal)*-55)+'% 0';
      right.style.translate=((1-reveal)*70)+'% 0';
      ornament.style.rotate=((reveal-1)*153)+'deg';
      ornament.style.scale=.46+.54*reveal;
    });
  }

  let pending=0;
  function paint(){
    pending=0;
    for(const render of sets)render(innerHeight,reduced.matches);
  }
  function queue(){if(!pending)pending=requestAnimationFrame(paint)}
  passages();
  wall();
  details();
  closing();
  for(const e of ['scroll','resize','pageshow','load'])addEventListener(e,queue,{passive:true});
  reduced.addEventListener('change',queue);
  document.fonts.ready.then(queue);
  new ResizeObserver(queue).observe(document.body);
  paint();
})();
