'use strict';
(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const {animate,swipe,floatIn,reduced,ease,cross}=window.exhibitMotion;
  const setPressed=(node,flag)=>node.setAttribute('aria-pressed',String(flag));
  const pad = (n,length=2)=>String(n).padStart(length,'0');
  const clean = s=>s.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/g,' ').trim();
  const toast = $('#toast');
  let toastTimer;
  function notify(message){
    clearTimeout(toastTimer);
    toast.textContent=message;
    toast.classList.add('show');
    toastTimer=setTimeout(()=>toast.classList.remove('show'),2100);
  }
  function show(dialog){
    const from=$('dialog[open]');
    if(from)from.close();
    dialog.showModal();
    dialog.scrollTop=0;
    $$('.saved-row,nav a',dialog).forEach((el,i)=>floatIn(el,90+Math.min(i*45,385)));
  }
  function dismiss(dialog){
    if(!dialog?.open||dialog.dataset.closing)return;
    const effect=animate(dialog,dialog.id==='zoom'?[{opacity:1},{opacity:0}]:[{transform:'translateX(0)'},{transform:'translateX(100%)'}],dialog.id==='zoom'?185:320,0,cross);
    const end=()=>{dialog.close();delete dialog.dataset.closing};
    if(!effect)return end();
    dialog.dataset.closing='1';
    effect.onfinish=end;
  }
  for(const dialog of $$('dialog')){
    dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss(dialog)});
    dialog.addEventListener('click',e=>{
      if(e.target.closest('[data-close]')|| (dialog===e.target && e.clientX<dialog.getBoundingClientRect().left))dismiss(dialog);
      if(e.target.closest('a'))dialog.close();
    });
  }
  for(const b of $$('[data-open]'))b.onclick=()=>show($('#'+b.dataset.open));


  // Personal selections stay on this device. No account or network is required.
  const key='shopsart:paintings:v1';
  const items=new Map($$('.saved-row',$('#saved-template').content).map(el=>[el.dataset.id,el]));
  let saved=new Set();
  function readSaved(){
    try{
      const data=JSON.parse(localStorage.getItem(key)||'[]');
      if(Array.isArray(data))saved=new Set(data.filter(id=>items.has(id)));
    }catch{}
  }
  function available(ids){return ids.filter(id=>items.get(id)?.dataset.sold==='false')}
  const dock=$('.selection-dock');
  function dockPosition(){
    const visible=saved.size>0 && window.scrollY>innerHeight*.72 &&
      window.scrollY+innerHeight<document.documentElement.scrollHeight-95;
    if(visible && dock.hidden){dock.hidden=false;floatIn(dock)}
    if(!visible)dock.hidden=true;
  }
  window.addEventListener('scroll',dockPosition,{passive:true});
  window.addEventListener('resize',dockPosition);
  function refresh(){
    $('span',dock).textContent=saved.size;
    dockPosition();
    $('[data-count]').textContent=saved.size;
    $('.saved').classList.toggle('has-items',!!saved.size);
    $('.saved').setAttribute('aria-label','Избранное ('+saved.size+')');
    $('.saved-list').replaceChildren(...Array.from(saved,id=>items.get(id).cloneNode(true)));
    $('.saved-empty').hidden=!!saved.size;
    $('[data-inquire="saved"]').hidden=!available([...saved]).length;
    for(const btn of $$('[data-save]')){
      const id=btn.dataset.save;
      const active=saved.has(id);
      setPressed(btn,active);
      btn.setAttribute('aria-label',(active?'Убрать из избранного':'В избранное')+' · '+items.get(id).dataset.name);
    }
  }
  function sync(){readSaved();refresh()}
  sync();
  addEventListener('pageshow',sync);
  addEventListener('storage',e=>{if(e.key===key)sync()});
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-save]');
    if(!button)return;
    const id=button.dataset.save;
    const removing=saved.has(id);
    if(removing)saved.delete(id);else saved.add(id);
    let persisted=true;
    try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{persisted=false}
    refresh();
    if($('#favorites').open){
      ($('#favorites .saved-list button')||$('#favorites .x')).focus({preventScroll:true});
    }else{
      notify(!persisted?'Изменения действуют до обновления страницы':removing?'Удалено из избранного':'Добавлено в избранное');
      if(!removing){
        const art=$('.plinth .hang',button.parentElement)||$('.stage .plate');
        const to=(dock.hidden?$('.saved'):dock).getBoundingClientRect();
        if(art&&to.top>=0&&!reduced.matches){
          const from=art.getBoundingClientRect();
          const echo=art.cloneNode(true);
          // Reuse the visible frame's clip instead of duplicating an ID.
          $('defs',echo)?.remove();

          echo.setAttribute('aria-hidden','true');
          Object.assign(echo.style,{position:'fixed',width:from.width+'px',height:from.height+'px',left:from.x+'px',top:from.y+'px',pointerEvents:'none',zIndex:12,transition:'none'});
          document.body.append(echo);
          const effect=animate(echo,[{transform:'scale(1)',opacity:.78},{transform:`translate(${to.x+10-from.x-from.width/2}px,${to.y+20-from.y-from.height/2}px) scale(.05)`,opacity:0}],780,0,cross);
          effect.onfinish=effect.oncancel=()=>echo.remove();
        }
      }
    }
  });

  // Contacts are only turned into links after the owner has supplied them.
  const settings=window.galleryContacts||{};
  const tel=String(settings.phone||'').trim();
  const digits=tel.replace(/[\s()–-]/g,'');
  const email=String(settings.email||'').trim();
  const hasTel=/^\+?\d{6,15}$/.test(digits);
  const hasEmail=/^[^@\s?#&]+@[^@\s?#&]+\.[^@\s?#&]+$/.test(email);
  const message=$('#message');
  const status=$('#copy-status');
  const mailto='mailto:'+email;
  if(hasTel)for(const link of $$('[data-phone]')){
    link.hidden=false;
    link.textContent=tel;
    link.href='tel:'+digits;
  }
  if(hasEmail)for(const link of $$('[data-email]')){
    link.hidden=false;
    link.textContent=email;
    link.href=mailto;
  }
  function updateDraft(){
    status.textContent='';
    $('#copy').disabled=!message.value.trim();
    if(hasEmail)$('#inquiry [data-email]').href=mailto+'?subject='+encodeURIComponent('Shops Art · Запрос о покупке')+'&body='+encodeURIComponent(message.value);
  }
  message.addEventListener('input',updateDraft);
  function inquiry(ids){
    const choices=available(ids);
    $('.inquiry-art').replaceChildren(...choices.map(id=>$('.plate',items.get(id)).cloneNode(true)));
    const titles=choices.map(id=>`«${items.get(id).dataset.name}» (№ ${pad(id,3)})`);
    const selectText = titles.length===0?'Меня интересует ваша коллекция картин.':titles.length===1?'Меня интересует картина '+titles[0]+'.':'Меня интересуют следующие работы.\n'+titles.join('\n');
    message.value='Здравствуйте! '+selectText+'\n\nПодскажите, пожалуйста, '+(titles.length===1?'доступна ли она, какова актуальная цена':'какие работы доступны, каковы актуальные цены')+' и можно ли договориться о просмотре или доставке?';
    $('.directions').textContent=hasEmail&&hasTel?'Уточните детали по телефону или нажмите на адрес почты, чтобы открыть письмо с этим текстом.':
      hasEmail?'Нажмите на адрес почты, чтобы открыть письмо с этим текстом.':hasTel?'Позвоните по номеру ниже или скопируйте запрос для сообщения продавцу.':
      'Скопируйте запрос для продавца. Контакты пока не указаны. Сайт ничего не отправляет.';
    updateDraft();show($('#inquiry'));
  }
  for(const btn of $$('[data-inquire]'))btn.onclick=()=>{
    const choice=btn.dataset.inquire;
    const ids=choice==='saved'||!choice?[...saved]:[choice];
    if(choice&&available(ids).length===0)return;
    inquiry(ids);
  };
  $('#copy').addEventListener('click',async()=>{
    if(!message.value.trim())return;
    let copied=false;
    try{
      await navigator.clipboard.writeText(message.value);
      copied=true;
    }catch{
      message.focus(); message.select();
      try{copied=document.execCommand('copy')}catch{}
    }
    status.textContent=copied?'Запрос скопирован. Отправьте его продавцу.':'Выделенный текст можно скопировать вручную.';
  });
  // The catalogue is usable on file:// as well as under a subdirectory.
  function catalog(){
    const works=$('.works');
    const cards=$$('.tile',works);
    // Mount the photograph as it approaches the viewport.
    const nearby=new IntersectionObserver(entries=>{
      for(const {isIntersecting,target} of entries){
        if(!isIntersecting)continue;
        if(target.dataset.full){target.src=target.dataset.full;delete target.dataset.full}
        const painting=$('image[data-href]',target);
        if(painting){
          painting.setAttribute('href',painting.dataset.href);
          delete painting.dataset.href;
        }
        nearby.unobserve(target);
      }
    },{rootMargin:'380px 0px'});
    for(const node of $$('.plinth,img[data-full]'))nearby.observe(node);
    works.addEventListener('click',e=>{
      const a=e.target.closest('a[data-art]');
      if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
      remember();
      try{
        sessionStorage.setItem('shopsart:catalog-origin',JSON.stringify({id:a.dataset.art, time:Date.now()}));
      }catch{}
    });
    const search=$('input[type=search]');
    const sort=$('#sort'), stock=$('#status');
    const more=$('.more');
    const genres=$$('[data-genre-filter]'), modes=$$('[data-layout]');
    const pageSize=12;
    const state={genre:'all',layout:'grid',limit:pageSize,query:'',sort:'default',status:'all'};
    Object.assign(state,history.state?.gallery||{});
    search.value=state.query;sort.value=state.sort;stock.value=state.status;
    function remember(){
      try{history.replaceState({...history.state,gallery:state},'')}catch{}
    }
    function render(effects=false,keepLimit=false){
      if(!keepLimit)state.limit=pageSize;
      const words=clean(state.query).split(' ');
      const old = new Map();
      if(effects&&!reduced.matches)for(const el of cards)if(!el.hidden)old.set(el,el.getBoundingClientRect());
      const matches=cards.filter(({dataset:d})=>
        (state.genre==='all'||d.genre===state.genre)&&
        (state.status==='all'||(d.sold==='true')===(state.status==='sold'))&&
        words.every(w=>clean(d.text).includes(w)));
      if(state.sort==='name')matches.sort((a,b)=>$('h3',a).textContent.localeCompare($('h3',b).textContent,'ru'));
      if(['asc','desc'].includes(state.sort))matches.sort((a,b)=>{
        const x=+a.dataset.price,y=+b.dataset.price;
        if(!x||!y)return Number(!!y)-Number(!!x);
        return (x-y)*(state.sort==='asc'?1:-1);
      });
      const visible=matches.slice(0,state.limit);
      for(const card of cards)card.hidden=!visible.includes(card);
      visible.forEach((card,i)=>{
        const aspect=parseFloat($('.hang',card).style.getPropertyValue('--ratio'));
        card.dataset.shape=aspect>1.5?'panorama':aspect>1?'landscape':'portrait';
        card.dataset.pos=i%3;
        card.dataset.row=Math.floor(i/3)%4;
        card.dataset.small=i%5;
        works.append(card);
      });
      // Give a landscape more wall space while keeping the reading order.
      for(let i=0;i<visible.length;i+=3){
        const row=visible.slice(i,i+3);
        const scores=row.map(card=>({portrait:3,landscape:4,panorama:5}[card.dataset.shape]));
        let remaining=12-scores.reduce((a,b)=>a+b,0);
        if(row.length<3)scores.fill(12/row.length);
        else if(scores.every(n=>n===scores[0]))scores.fill(4);
        else while(remaining){
          if(remaining>0){
            let j=scores.indexOf(Math.max(...scores));
            // Widen a central panorama, distribute spare space on other walls.
            if(scores[j]>=5 && j!==1)j=scores.indexOf(Math.min(...scores));
            scores[j]++;
            remaining--;
          }else{
            scores[scores.indexOf(Math.max(...scores))]--;
            remaining++;
          }
        }
        row.forEach((card,j)=>card.style.setProperty('--span',scores[j]));
      }
      works.classList.toggle('list',state.layout==='list');
      for(const b of genres)setPressed(b,b.dataset.genreFilter===state.genre);
      for(const b of modes)setPressed(b,b.dataset.layout===state.layout);
      $('#total').textContent=matches.length;
      works.dispatchEvent(new Event('rehang'));
      $('.no-results').hidden=!!matches.length;
      more.hidden=matches.length<=visible.length;
      $('span',more).textContent=Math.min(pageSize,matches.length-visible.length);
      if(effects&&!reduced.matches){
        const boxes=visible.map(el=>el.getBoundingClientRect());
        visible.forEach((card,i)=>{
          const current=boxes[i],last=old.get(card);
          if(current.top>innerHeight+50||current.bottom<0)return;
          if(last&&Math.abs(last.top-current.top)<innerHeight){
            const dx=last.x-current.x,dy=last.y-current.y;
            if(dx||dy)animate(card,[{transform:`translate(${dx}px,${dy}px)`,opacity:.45},{transform:'none',opacity:1}],650);
          }else floatIn(card,Math.min(175,i*42));
        });
      }
      remember();
    }
    for(const b of genres)b.onclick=()=>{
      state.genre=b.dataset.genreFilter;
      b.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
      render(true);
    };
    for(const b of modes)b.onclick=()=>{state.layout=b.dataset.layout;render(true,true)};
    search.oninput=()=>{state.query=search.value;render(true)};
    sort.onchange=()=>{state.sort=sort.value;render(true)};
    stock.onchange=()=>{state.status=stock.value;render(true)};
    $('#clear').onclick=()=>{
      state.genre='all';state.query=search.value='';state.sort=sort.value='default';state.status=stock.value='all';
      $('.genres').scrollLeft=0;render(true);search.focus();
    };
    more.onclick=()=>{
      const index=state.limit;
      state.limit+=pageSize;
      render(true,true);
      const next=$$('.tile:not([hidden]) a')[index];
      if(next){next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'})}
    };
    addEventListener('hashchange',remember);
    addEventListener('popstate',()=>{
      if(!history.state?.gallery)return;
      Object.assign(state,history.state.gallery);
      search.value=state.query;sort.value=state.sort;stock.value=state.status;render(false,true);
    });
    render(false,true);
  }
  if($('.works'))catalog();


  function album(){
    const stage=$('.stage');
    const choices=$$('[data-photo]');
    const dialog=$('#zoom');
    const space=$('.zoom-space');
    const title=$('.facts h1').textContent;
    let pos=0, scale=1, x=0, y=0, revision=0, panning=null;
    const clamp=(n,max)=>Math.max(-max,Math.min(max,n));
    const pointers=new Map();
    const makePlate=i=>{
      const el=$('.plate',choices[i]).cloneNode(true);
      const img=$('img',el);
      img.loading='eager';
      img.src=choices[i].dataset.src;
      img.alt=title+' · '+choices[i].dataset.label;
      return el;
    };
    function adjust(s=1,px=0,py=0,instant=false){
      const plate=$('.plate',space);
      if(!plate)return;
      const previous=getComputedStyle(plate).transform;
      const next=Math.max(1,Math.min(4,s));
      if(next!==scale){
        const bounds=space.getBoundingClientRect();
        const cx=px?px-bounds.x-bounds.width/2:0,cy=py?py-bounds.y-bounds.height/2:0;
        x=cx+(x-cx)*next/scale;
        y=cy+(y-cy)*next/scale;
      }
      scale=next;
      x=clamp(x,Math.max(0,(plate.offsetWidth*scale-space.clientWidth)/2));
      y=clamp(y,Math.max(0,(plate.offsetHeight*scale-space.clientHeight)/2));
      if(scale===1){x=y=0}
      const destination=`translate3d(${x}px,${y}px,0) scale(${scale})`;
      for(const effect of plate.getAnimations())effect.cancel();
      plate.style.transition='none';
      plate.style.transform=destination;
      if(!instant)animate(plate,[{transform:previous},{transform:destination}],350);
      space.classList.toggle('zoomed',scale>1);
      $('[data-zoom="0"]').textContent=Math.round(scale*100)+'%';
      $('[data-zoom="-1"]').disabled=scale<=1;
      $('[data-zoom="1"]').disabled=scale>=4;
    }
    function syncViewer(){
      $('.zoom-head span').textContent=choices[pos].dataset.label+'   ·   '+pad(pos+1)+' / '+pad(choices.length);
      const plate=makePlate(pos);
      space.replaceChildren(plate);
      adjust(1,0,0,true);
      return plate;
    }
    async function choose(index){
      const ticket=++revision;
      pos=(index+choices.length)%choices.length;
      const next=makePlate(pos);
      try{await $('img',next).decode()}catch{}
      if(ticket!==revision)return;
      choices.forEach((b,i)=>setPressed(b,pos===i));
      const belt=$('.photo-belt');
      const b=choices[pos];
      if(belt.scrollWidth>belt.clientWidth)belt.scrollLeft=b.offsetLeft-belt.offsetLeft-(belt.clientWidth-b.clientWidth)/2;
      $('.album-label span').textContent=b.dataset.label;
      $('.album-label span+span').textContent=pad(pos+1)+' / '+pad(choices.length);
      $('.plate',stage).replaceWith(next);
      stage.style.setProperty('--still','url("'+$('img',b).getAttribute('src')+'")');
      animate(dialog.open?syncViewer():next,[{opacity:.25,scale:'.96',clipPath:'inset(0 10% 0 10%)'},{opacity:1,scale:'1',clipPath:'inset(-15%)'}],555);
    }
    for(const b of choices)b.onclick=()=>choose(+b.dataset.photo);
    swipe(stage,dir=>choose(pos+dir));
    stage.addEventListener('click',()=>{
      const origin=$('.plate',stage).getBoundingClientRect();
      show(dialog);
      const plate=syncViewer();
      const bounds=plate.getBoundingClientRect();
      const offsetX=origin.x-bounds.x+(origin.width-bounds.width)/2;
      const offsetY=origin.y-bounds.y+(origin.height-bounds.height)/2;
      animate(plate,[{transform:`translate(${offsetX}px,${offsetY}px) scale(${origin.width/bounds.width})`},{transform:'none'}],595,0,cross);
    });
    for(const b of $$('[data-photo-step]'))b.onclick=()=>choose(pos+Number(b.dataset.photoStep));
    for(const b of $$('[data-zoom]'))b.onclick=()=>adjust(+b.dataset.zoom?scale+.5*Number(b.dataset.zoom):1);
    document.addEventListener('keydown',e=>{
      if(($('dialog[open]')&&!dialog.open)||e.target.matches('input,textarea,select')||e.ctrlKey||e.altKey||e.metaKey)return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();choose(pos+(e.key==='ArrowRight'?1:-1));
      }
      if(dialog.open){
        if(e.key==='+'||e.key==='=')adjust(scale+.5);
        if(e.key==='-')adjust(scale-.5);
        if(e.key==='0')adjust(1);
      }
    });
    space.addEventListener('wheel',e=>{
      e.preventDefault();
      adjust(scale-e.deltaY*.0025,e.clientX,e.clientY,true);
    },{passive:false});
    function distance(){
      const [a,b]=[...pointers.values()];
      return Math.hypot(a.x-b.x,a.y-b.y)||1;
    }
    space.onpointerdown=e=>{
      if(e.button!==0)return;
      e.preventDefault();
      space.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pointers.size===1)panning={x,y,sx:e.clientX,sy:e.clientY};
      if(pointers.size===2)panning={pinch:true,distance:distance(),scale};
    };
    space.onpointermove=e=>{
      if(!panning||!pointers.has(e.pointerId))return;
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(panning.pinch&&pointers.size===2){
        const [a,b]=[...pointers.values()];
        adjust(panning.scale*distance()/panning.distance,(a.x+b.x)/2,(a.y+b.y)/2,true);
      }else if(!panning.pinch&&scale>1){
        x=panning.x+e.clientX-panning.sx;y=panning.y+e.clientY-panning.sy;
        adjust(scale,0,0,true);
      }
    };
    space.onpointerup=e=>{
      pointers.delete(e.pointerId);
      if(!panning)return;
      const {sx,sy,pinch}=panning;
      panning=null;
      if(pinch)return;
      const dx=e.clientX-sx,dy=e.clientY-sy;
      if(scale===1&&Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.3)choose(pos+(dx<0?1:-1));
      else if(Math.hypot(dx,dy)<7)adjust(scale>1?1:2.25,e.clientX,e.clientY);
    };
    space.onpointercancel=()=>{panning=null;pointers.clear()};
    dialog.addEventListener('close',()=>{space.replaceChildren();pointers.clear();panning=null;scale=1;x=0;y=0});
    addEventListener('resize',()=>{if(dialog.open)adjust(scale,0,0,true)});
    // A tile click has a real previous catalogue entry, including filters
    // and scroll. Direct links and exhibition links lead to the full catalogue.
    try{
      const k='shopsart:catalog-origin';
      const source=JSON.parse(sessionStorage.getItem(k));
      sessionStorage.removeItem(k);
      if(source && source.id===$('.object').dataset.work && Date.now()-source.time<9000){
        history.replaceState({...history.state,fromCatalog:true},'');
      }
    }catch{}
    $('#return').onclick=e=>{
      if(history.state?.fromCatalog && !e.ctrlKey && !e.metaKey && !e.shiftKey && history.length>1){
        e.preventDefault();history.back();
      }
    };
  }
  if($('.stage'))album();
})();
