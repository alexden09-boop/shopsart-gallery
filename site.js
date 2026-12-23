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
    if(from&&!(from.id==='scale-room'&&['share','inquiry'].includes(dialog.id)))from.close();
    dialog.showModal();
    dialog.scrollTop=0;
    $$('.saved-row,nav a',dialog).forEach((el,i)=>{
      floatIn(el,90+Math.min(i*45,385));
      const art=$('.plate',el);
      if(art)animate(art,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],590,115+Math.min(i*55,375),cross);
    });
  }
  function dismiss(dialog,closeAll=false){
    if(!dialog?.open||dialog.dataset.closing)return;
    if(!closeAll&&dialog.id==='exhibit'&&dialog.classList.contains('solo')){
      $('.expo-back').click();return;
    }
    const viewer=dialog.id==='zoom'||dialog.classList.contains('exhibit-room');
    if(viewer)dialog.dispatchEvent(new Event('return-to-album'));
    const effect=animate(dialog,viewer?
      [{opacity:1},{opacity:.94,offset:.46},{opacity:0}]:
      [{transform:getComputedStyle(dialog).transform},{transform:'translateX(100%)'}],viewer?365:310,0,cross);
    const end=()=>{dialog.close();delete dialog.dataset.closing};
    if(!effect)return end();
    dialog.dataset.closing='1';
    effect.onfinish=end;
  }
  for(const dialog of $$('dialog')){
    dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss(dialog)});
    dialog.addEventListener('click',e=>{
      if(e.target.closest('[data-close]')|| (dialog===e.target && e.clientX<dialog.getBoundingClientRect().left))dismiss(dialog,true);
      if(e.target.closest('a')&&!dialog.classList.contains('exhibit-room')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)setTimeout(()=>dialog.close(),0);
    });
  }
  for(const b of $$('[data-open]'))b.onclick=()=>show($('#'+b.dataset.open));


  // Personal selections stay on this device. No account or network is required.
  const key='shopsart:paintings:v1';
  const items=new Map($$('.saved-row',$('#saved-template').content).map(el=>[el.dataset.id,el]));
  const pigments={"palette":[{"key":"ruby","name":"Бордовый","cut":104,"light":"#c71525","color":"#b0303a","dark":"#bf5b51"},{"key":"copper","name":"Терракота","cut":169,"light":"#c16a26","color":"#a0512b","dark":"#a3775e"},{"key":"gold","name":"Золотистый","cut":132,"light":"#efac3c","color":"#f4de72","dark":"#c6b989"},{"key":"leaf","name":"Оливковый","cut":18,"light":"#bccf54","color":"#94bf59","dark":"#838b64"},{"key":"jade","name":"Изумрудный","cut":10,"light":"#81d2a4","color":"#7bc9b3","dark":"#4f9b8d"},{"key":"blue","name":"Синий","cut":29,"light":"#1fbeeb","color":"#51d5ef","dark":"#82b7c8"},{"key":"ivory","name":"Слоновая кость","cut":65,"light":"#e9eee8","color":"#e2e0e4","dark":"#c3dbd7"}],"data":{"1":{"strength":[57,109,41,0,0,26,10],"hist":[647,72,1,29,27,11,5,29,58,0,35,8,0,0,0,0,0,0,33,35,0,0,0,10]},"2":{"strength":[46,398,84,1,0,27,113],"hist":[247,78,4,1,9,27,15,86,233,40,69,15,0,1,0,0,0,0,17,44,1,0,0,113]},"3":{"strength":[50,168,153,11,20,246,48],"hist":[242,41,6,12,30,12,18,89,60,3,123,81,0,13,7,4,17,10,14,77,91,0,0,48]},"4":{"strength":[14,561,226,0,0,0,8],"hist":[99,38,5,4,13,1,33,503,80,8,146,62,0,0,0,0,0,0,0,0,0,0,0,8]},"5":{"strength":[0,21,7,0,1,457,76],"hist":[172,224,16,0,0,0,3,10,14,0,6,5,0,0,0,0,2,1,54,210,207,0,0,76]},"6":{"strength":[837,90,15,0,0,0,12],"hist":[355,14,2,4,144,382,0,16,56,0,1,12,0,0,0,0,0,0,1,0,0,0,0,12]},"7":{"strength":[169,89,30,5,1,19,12],"hist":[529,73,9,30,129,18,9,49,37,2,44,12,0,10,0,0,1,0,27,9,0,0,0,12]},"8":{"strength":[98,95,51,0,0,4,10],"hist":[583,71,3,38,108,4,9,71,33,2,43,16,0,0,0,0,0,0,1,7,1,0,0,10]},"9":{"strength":[148,364,373,9,0,10,19],"hist":[187,29,0,14,57,46,54,125,129,17,137,151,2,11,1,0,0,0,3,18,0,0,0,19]},"10":{"strength":[261,185,44,0,0,106,10],"hist":[300,59,5,21,266,25,1,43,102,0,3,33,0,0,0,0,0,0,0,65,66,0,0,10]},"11":{"strength":[55,159,7,0,0,148,28],"hist":[405,113,3,0,29,24,0,35,102,0,1,6,0,0,0,0,0,0,62,162,30,0,0,28]},"12":{"strength":[177,145,24,8,32,43,218],"hist":[33,254,28,9,57,59,8,119,10,0,39,2,0,23,0,1,64,11,6,24,34,0,0,218]},"13":{"strength":[591,109,3,0,1,31,73],"hist":[341,21,16,14,134,249,0,13,71,0,0,3,0,0,0,0,2,1,9,42,10,0,0,73]},"14":{"strength":[133,82,0,0,0,0,1],"hist":[724,9,0,43,122,16,12,25,47,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]},"15":{"strength":[126,67,149,0,0,6,133],"hist":[242,100,23,54,102,9,24,79,17,1,53,154,0,0,0,0,0,0,0,4,5,0,0,133]},"16":{"strength":[46,276,532,27,0,0,7],"hist":[110,0,0,4,29,2,71,160,48,34,296,199,3,37,0,0,1,0,0,0,0,0,0,7]},"17":{"strength":[0,336,543,24,20,0,99],"hist":[36,0,4,0,0,0,135,205,15,11,193,226,0,0,36,0,0,39,0,0,0,0,0,99]},"18":{"strength":[67,223,95,2,1,4,43],"hist":[439,118,7,0,25,35,2,84,125,0,40,65,0,3,1,0,1,0,7,3,0,0,0,43]},"19":{"strength":[0,9,314,40,4,39,38],"hist":[415,40,6,0,0,0,8,5,0,94,202,55,56,30,0,2,8,1,0,7,33,0,0,38]},"20":{"strength":[164,297,472,0,0,0,9],"hist":[50,42,3,22,106,20,54,159,71,38,318,108,0,1,0,0,0,0,0,0,0,0,0,9]},"21":{"strength":[7,100,160,34,22,0,212],"hist":[134,45,72,2,7,0,11,108,17,28,221,36,1,27,39,0,4,36,0,0,0,0,0,212]},"22":{"strength":[3,150,339,1,0,60,40],"hist":[117,176,7,0,4,0,2,34,104,13,367,71,0,3,0,0,1,0,0,18,44,0,0,40]},"23":{"strength":[119,314,333,6,0,2,123],"hist":[56,44,12,32,85,17,27,203,90,9,179,111,0,5,3,0,0,1,0,0,2,0,0,123]},"24":{"strength":[70,59,18,53,3,8,14],"hist":[330,406,3,0,43,27,0,28,27,0,11,9,0,48,35,0,6,1,5,4,5,0,0,14]},"25":{"strength":[306,83,165,149,11,0,0],"hist":[269,38,0,5,46,144,3,17,40,10,91,54,14,241,2,2,22,0,0,0,0,0,0,0]},"26":{"strength":[150,246,81,8,0,16,31],"hist":[224,24,2,12,103,27,150,247,26,10,77,25,0,10,4,0,0,0,1,18,8,0,0,31]},"27":{"strength":[9,20,6,0,0,2,559],"hist":[32,173,158,0,11,5,0,6,38,0,1,13,0,0,0,0,0,0,4,1,0,0,0,559]},"28":{"strength":[0,199,145,10,4,1,171],"hist":[131,153,35,0,1,0,13,53,184,34,149,38,9,14,0,0,10,0,0,3,0,0,0,171]},"29":{"strength":[17,3,6,132,475,188,46],"hist":[19,47,4,0,21,4,0,1,2,0,1,5,0,6,89,0,295,177,52,191,40,0,0,46]}}},inventory={"1":{"name":"Монах с бокалом вина","genre":"scene","order":19,"price":"55 000 ₽","caption":"Льняной холст, масло · 46 × 41 см","cost":55000,"sides":[41,46],"thumb":"photos/01-5-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.89\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"20,53,291,34,298,288,26,278\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-1\"><path d=\"M25.46 53.97Q47.08 50.19 68.92 54.64Q82.64 60.21 98.84 56.83Q120.42 51.63 125.79 49.37Q152.74 41.78 182.70 45.11Q207.35 53.12 231.61 46.40Q261.14 34.33 285.62 35.77Q291.07 36.54 291.46 50.76Q291.84 64.48 285.89 85.12Q277.02 98.18 280.29 118.27Q280.70 133.43 291.98 148.35Q295.45 166.07 292.68 178.80Q282.30 191.53 282.72 206.69Q280.35 219.29 290.15 239.63Q300.30 272.84 294.94 285.35Q279.03 289.82 243.40 278.65Q226.95 273.37 205.25 274.83Q161.86 277.92 118.23 272.01Q96.43 269.81 80.22 273.45Q45.10 280.97 29.48 275.88Q22.98 266.66 31.38 235.36Q37.48 219.62 37.12 206.03Q36.82 194.71 25.53 178.98Q22.46 165.51 25.35 151.94Q35.31 138.12 34.94 124.53Q34.52 108.69 27.65 95.43Q17.71 68.92 23.58 55.01Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-1)\" data-href=\"photos/01-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"2":{"name":"Монах — дегустатор вина","genre":"scene","order":24,"price":"55 000 ₽","caption":"Льняной холст, масло · 40 × 35 см","cost":55000,"sides":[35,40],"thumb":"photos/02-4-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.875\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"26,45,295,42,296,272,30,272\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-2\"><path d=\"M34.09 46.27 Q60.97 44.61 93.28 46.53 L106.76 48.66 Q160.60 52.64 214.34 47.48 L227.77 45.04 Q257.34 42.42 289.63 44.13 Q295.02 46.60 292.51 85.72 L287.22 104.17 Q279.43 152.49 287.70 205.33 L293.14 228.31 Q295.98 267.40 290.67 269.70 L226.80 267.42 L216.12 262.84 Q165.51 258.29 109.68 262.88 L99.10 267.44 L35.28 269.73 Q29.72 256.11 31.75 219.78 L36.85 206.14 Q43.97 153.87 35.16 108.50 L29.44 88.11 Q26.08 49.54 34.09 46.27Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-2)\" data-href=\"photos/02-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"3":{"name":"Монах — дегустатор пива","genre":"scene","order":21,"price":"Цена по запросу","caption":"Льняной холст, масло · 46 × 41 см","cost":0,"sides":[41,46],"thumb":"photos/03-4-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.89\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"12,40,314,42,304,294,12,286\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-3\"><path d=\"M18.04 41.52Q42.20 39.21 66.32 45.80Q81.34 52.83 99.46 50.49Q123.65 46.70 129.72 44.75Q160.02 38.99 193.11 44.82Q220.01 54.89 247.30 49.88Q280.84 40.02 307.91 43.35Q313.90 44.52 313.34 58.63Q312.80 72.24 304.80 92.32Q294.13 104.80 296.36 124.97Q295.79 140.07 307.12 155.36Q309.69 173.06 305.78 185.59Q293.60 197.97 293.03 213.07Q289.61 225.59 298.85 245.96Q307.53 278.96 300.89 291.39Q283.47 295.96 245.84 284.98Q228.44 279.70 204.98 281.28Q158.11 284.72 111.42 278.80Q88.04 276.59 70.46 280.58Q32.43 289.02 15.80 283.64Q9.08 273.62 19.05 239.42Q26.14 222.35 26.17 207.57Q26.19 195.26 14.37 177.80Q11.41 162.99 14.98 148.29Q26.31 133.69 26.34 118.91Q26.38 101.67 19.20 86.82Q8.99 57.20 15.92 42.49Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-3)\" data-href=\"photos/03-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"4":{"name":"Натюрморт с виноградом и грушей","genre":"still","order":8,"price":"70 000 ₽","caption":"Холст, масло · 32 × 42 см","cost":70000,"sides":[42,32],"thumb":"photos/04-6-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.325\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"924,687\" data-corners=\"1,1,318,2,318,318,3,318\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-4\"><path d=\"M1 1 318 2 318 318 3 318Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-4)\" data-href=\"photos/04-6.webp\" />\n      </svg>\n    </span>\n  </span>"},"5":{"name":"Свидание с рыцарем","genre":"scene","order":10,"price":"55 000 ₽","caption":"Льняной холст, масло · 40 × 35 см","cost":55000,"sides":[35,40],"thumb":"photos/05-4-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.875\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"16,22,301,28,292,269,11,266\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-5\"><path d=\"M24.52 23.64 Q53.05 22.78 87.19 25.93 L101.38 28.66 Q158.22 34.70 215.34 31.04 L229.67 28.92 Q261.10 27.16 295.22 30.05 Q300.82 32.82 296.45 73.74 L290.05 92.91 Q279.70 143.41 286.15 198.99 L290.89 223.17 Q292.18 264.18 286.47 266.53 L219.10 263.38 L208.01 258.42 Q154.73 252.98 95.55 257.18 L84.18 261.92 L16.67 263.62 Q11.35 248.92 14.97 209.92 L20.91 195.36 Q30.58 139.39 23.12 90.47 L17.89 68.41 Q15.90 26.88 24.52 23.64Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-5)\" data-href=\"photos/05-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"6":{"name":"Кардинал — ценитель вина","genre":"scene","order":2,"price":"Цена по запросу","caption":"Льняной холст, масло · 46 × 41 см","cost":0,"sides":[41,46],"thumb":"photos/06-4-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.89\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"5,43,297,33,302,284,14,280\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-6\"><path d=\"M8 47 Q12 42 39 45 Q74 53 94 52 Q121 51 138 42 Q157 38 179 44 Q208 56 237 42 Q265 31 293 35 Q301 50 290 80 Q277 104 294 135 Q303 156 295 182 Q283 199 290 222 Q306 254 300 281 Q293 286 259 281 Q224 267 200 270 Q155 276 107 270 Q80 270 53 279 Q23 283 16 278 Q10 256 23 231 Q33 202 18 179 Q9 153 18 132 Q29 113 16 91 Q4 69 8 47Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-6)\" data-href=\"photos/06-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"7":{"name":"Натюрморт с фазаном","genre":"still","order":26,"price":"Продана","caption":"Фанера, масло · 77 × 93 см","cost":0,"sides":[93,77],"thumb":"photos/07-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.21\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"7,74,311,73,314,258,9,261\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-7\"><path d=\"M7 74 311 73 314 258 9 261Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-7)\" data-href=\"photos/07-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"8":{"name":"Монах — ценитель вина","genre":"scene","order":25,"price":"Цена по запросу","caption":"Льняной холст, масло · 46 × 41 см","cost":0,"sides":[41,46],"thumb":"photos/08-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.89\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"10,34,306,34,306,281,13,281\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-8\"><path d=\"M15.94 35.48Q39.59 33.01 63.33 39.43Q78.20 46.35 95.93 43.88Q119.57 39.93 125.47 37.95Q155.03 32.02 187.62 37.58Q214.29 47.34 240.90 42.20Q273.44 32.27 300.08 35.36Q306.00 36.47 306.00 50.30Q306.00 63.64 298.91 83.40Q288.88 95.75 291.84 115.51Q291.85 130.33 303.64 145.15Q306.88 162.44 303.50 174.79Q291.88 187.14 291.89 201.96Q288.96 214.31 298.95 234.07Q308.93 266.18 302.78 278.53Q285.49 283.47 247.38 273.69Q229.78 268.95 206.34 271.12Q159.47 275.76 112.54 271.12Q89.08 269.54 71.53 273.99Q33.54 283.47 16.78 278.53Q9.92 268.65 19.48 234.07Q26.32 216.78 26.15 201.96Q26.01 189.61 14.03 172.32Q10.91 157.50 14.27 142.68Q25.29 127.86 25.12 113.04Q24.92 95.75 17.66 80.93Q7.25 51.29 13.88 36.47Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-8)\" data-href=\"photos/08-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"9":{"name":"Цветочная фантазия","genre":"still","order":0,"price":"50 000 ₽","caption":"Холст, масло · 72 × 82 см","cost":50000,"sides":[72,82],"thumb":"photos/09-5-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.878\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"12,99,912,82,914,1090,48,1102\" viewBox=\"0 0 960 1280\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-9\"><path d=\"M17 101 Q37 98 50 106 Q81 94 99 110 L135 116 Q140 110 137 100 Q148 93 164 112 L176 116 Q171 100 180 99 Q189 96 205 114 L226 113 Q232 93 245 110 L266 108 Q267 99 284 99 L304 101 L331 108 L351 98 Q371 108 399 106 Q406 90 421 94 L456 98 Q464 90 475 98 Q505 81 525 98 Q541 101 556 92 L567 107 Q588 89 611 95 L642 102 Q650 90 658 103 L681 100 Q702 91 711 103 L738 103 Q748 89 760 91 L760 103 L773 103 Q789 87 797 90 L796 104 Q837 103 858 86 L882 86 Q892 81 908 85 L911 98 Q902 124 910 144 Q902 179 893 197 L890 209 L908 205 Q912 216 891 230 L891 241 L908 240 Q911 248 892 260 L893 279 Q911 290 894 300 L894 321 Q908 339 895 348 L900 381 L892 418 Q891 432 905 414 L910 421 L897 451 Q919 482 905 497 Q914 507 894 532 L909 546 L906 569 Q919 578 905 595 Q925 614 907 633 Q920 659 897 675 Q899 691 906 706 L905 721 Q895 722 893 710 L898 747 L913 763 L909 773 L897 765 L893 782 Q916 802 903 828 L895 868 Q914 878 899 888 L898 928 L911 941 L907 946 L894 943 L894 968 L908 966 Q912 974 895 983 L895 1001 Q919 1016 903 1021 L898 1018 Q916 1042 903 1058 L913 1079 Q908 1097 880 1088 Q849 1097 817 1073 L803 1070 Q808 1091 793 1088 L782 1072 L763 1073 Q769 1092 756 1087 L742 1074 L726 1076 Q711 1102 698 1077 Q639 1098 620 1081 L585 1083 L561 1092 L546 1080 Q528 1101 502 1092 L485 1091 Q474 1097 469 1088 Q435 1106 407 1083 L390 1096 L363 1088 L336 1090 Q298 1110 284 1093 Q267 1102 240 1088 Q231 1081 219 1094 L198 1094 L185 1084 L172 1087 Q172 1100 164 1100 L154 1089 L134 1090 Q109 1106 88 1099 L55 1101 Q45 1099 52 1066 Q36 1055 55 1023 L66 984 L50 984 Q47 970 64 964 L62 947 Q38 938 61 931 L62 912 Q36 900 60 891 L56 864 Q42 852 53 828 Q53 819 62 813 L51 784 L57 768 Q55 749 43 758 Q35 745 53 729 Q26 707 48 689 L34 660 L40 636 Q20 621 39 606 Q22 573 46 556 Q29 524 45 510 L55 487 Q23 457 53 449 L43 416 Q23 431 28 411 L41 392 L38 357 Q22 339 40 310 L37 285 Q19 281 19 265 L36 268 L36 253 Q15 240 19 228 L34 232 L32 208 Q13 202 20 181 L14 155 L25 140 Q9 119 17 101Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-9)\" data-href=\"photos/09-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"10":{"name":"Винодел с бокалом вина","genre":"scene","order":22,"price":"Цена по запросу","caption":"Льняной холст, масло · 46 × 41 см","cost":0,"sides":[41,46],"thumb":"photos/10-5-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.89\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"16,46,294,36,291,256,42,257\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-10\"><path d=\"M21.71 47.07Q43.71 44.15 66.50 48.88Q80.91 54.35 97.32 51.64Q119.23 47.44 124.66 45.53Q152.13 39.38 182.92 43.14Q208.14 50.83 232.95 45.44Q263.42 35.57 288.43 37.41Q293.97 38.20 293.80 50.52Q293.64 62.40 286.87 80.20Q277.55 91.45 280.13 108.94Q280.03 122.11 290.53 135.05Q293.23 150.38 290.07 161.44Q279.66 172.61 279.56 185.79Q276.91 196.80 285.46 214.27Q293.69 242.78 288.29 253.81Q273.56 258.26 241.12 249.74Q226.04 245.64 206.07 247.66Q166.26 251.93 126.01 248.10Q105.88 246.84 91.23 250.76Q59.67 259.05 44.98 254.88Q38.20 246.46 43.17 216.84Q47.55 201.98 46.08 189.29Q44.85 178.72 32.65 164.12Q28.47 151.51 30.09 138.78Q38.70 125.86 37.22 113.18Q35.50 98.38 27.48 85.89Q15.06 60.86 19.87 47.98Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-10)\" data-href=\"photos/10-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"11":{"name":"Монах — знаток вина","genre":"scene","order":28,"price":"Продана","caption":"Льняной холст, масло · 46 × 41 см","cost":0,"sides":[41,46],"thumb":"photos/11-6-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.89\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"933,1244\" data-corners=\"16,36,308,37,295,280,17,273\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-11\"><path d=\"M21.84 37.44Q45.20 35.15 68.53 41.42Q83.05 48.15 100.56 45.84Q123.94 42.11 129.81 40.22Q159.13 34.57 191.09 40.09Q217.01 49.71 243.43 44.80Q275.96 35.19 302.09 38.32Q307.87 39.43 307.14 53.04Q306.44 66.16 298.46 85.55Q288.02 97.60 289.92 117.05Q289.18 131.61 299.86 146.32Q302.09 163.37 298.18 175.47Q286.34 187.43 285.60 202.00Q282.17 214.08 290.73 233.69Q298.57 265.49 292.07 277.49Q275.42 281.94 239.70 271.44Q223.18 266.40 200.81 267.98Q156.13 271.41 111.67 265.82Q89.40 263.75 72.65 267.64Q36.46 275.86 20.61 270.72Q14.16 261.08 23.55 228.11Q30.26 211.64 30.24 197.40Q30.22 185.54 18.83 168.75Q15.93 154.49 19.30 140.32Q30.14 126.22 30.12 111.98Q30.10 95.37 23.13 81.08Q13.16 52.58 19.80 38.38Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-11)\" data-href=\"photos/11-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"12":{"name":"Горничная","genre":"scene","order":12,"price":"55 000 ₽","caption":"Льняной холст, масло · 40 × 35 см","cost":55000,"sides":[35,40],"thumb":"photos/12-6-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.875\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"29,47,291,42,287,273,25,263\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-12\"><path d=\"M36.84 48.15 Q63.06 46.35 94.46 47.95 L107.52 49.91 Q159.84 53.44 212.32 48.03 L225.46 45.52 Q254.32 42.70 285.72 44.18 Q290.92 46.62 287.62 85.91 L282.06 104.40 Q273.36 152.75 280.30 205.84 L285.14 229.04 Q287.08 268.38 281.80 270.49 L218.96 265.86 L208.56 260.94 Q158.86 254.68 103.76 257.18 L93.20 261.20 L30.28 261.04 Q25.28 247.88 28.54 213.39 L34.02 200.53 Q42.80 150.81 35.74 107.46 L30.86 88.02 Q28.92 51.32 36.84 48.15Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-12)\" data-href=\"photos/12-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"13":{"name":"Дама с бокалом вина","genre":"scene","order":16,"price":"55 000 ₽","caption":"Льняной холст, масло · 46 × 41 см","cost":55000,"sides":[41,46],"thumb":"photos/13-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.89\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"16,35,304,34,305,276,19,274\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-13\"><path d=\"M21.78 36.41Q44.79 33.94 67.90 40.09Q82.37 46.75 99.62 44.30Q122.61 40.39 128.36 38.45Q157.10 32.59 188.83 37.89Q214.81 47.33 240.69 42.23Q272.31 32.42 298.25 35.35Q304.01 36.42 304.07 49.97Q304.12 63.04 297.30 82.41Q287.57 94.51 290.54 113.86Q290.60 128.37 302.15 142.90Q305.38 159.84 302.13 171.93Q290.86 184.00 290.92 198.51Q288.11 210.59 297.94 229.99Q307.80 261.50 301.84 273.56Q284.99 278.28 247.76 268.45Q230.57 263.71 207.69 265.68Q161.96 269.90 116.15 265.08Q93.24 263.39 76.13 267.60Q39.05 276.53 22.69 271.64Q15.99 262.03 25.30 228.62Q31.97 211.92 31.80 197.57Q31.65 185.61 19.98 168.85Q16.93 154.50 20.19 140.16Q30.93 125.83 30.75 111.48Q30.55 94.74 23.47 80.40Q13.33 51.74 19.77 37.38Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-13)\" data-href=\"photos/13-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"14":{"name":"Монах — любитель вина","genre":"scene","order":23,"price":"55 000 ₽","caption":"Льняной холст, масло · 41 × 46 см","cost":55000,"sides":[46,41],"thumb":"photos/14-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.12\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"8,79,308,75,307,274,14,274\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-14\"><path d=\"M14.04 80.09Q37.98 77.82 62.10 82.59Q77.22 87.88 95.16 85.69Q119.08 82.24 125.05 80.58Q154.98 75.46 188.03 79.46Q215.06 86.92 242.02 82.46Q275.00 74.05 302.00 76.17Q307.99 76.99 307.93 88.13Q307.88 98.88 300.63 114.88Q290.45 124.92 293.38 140.80Q293.34 152.73 305.18 164.57Q308.37 178.47 304.91 188.44Q293.19 198.45 293.15 210.38Q290.17 220.33 300.13 236.21Q309.99 262.06 303.79 272.01Q286.48 275.99 248.39 268.13Q230.78 264.34 207.32 266.09Q160.45 269.82 113.48 266.15Q89.99 264.90 72.47 268.44Q34.57 275.95 17.75 272.05Q10.77 264.25 19.92 236.93Q26.59 223.25 26.25 211.54Q25.97 201.78 13.73 188.19Q10.41 176.50 13.61 164.78Q24.55 152.98 24.21 141.27Q23.82 127.61 16.31 115.97Q5.42 92.69 11.96 80.90Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-14)\" data-href=\"photos/14-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"15":{"name":"Девочка с кошкой","genre":"scene","order":3,"price":"85 000 ₽","caption":"Холст, масло · 57 × 77 см","cost":85000,"sides":[57,77],"thumb":"photos/15-3-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.743\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"18,31,874,12,866,1161,39,1163\" viewBox=\"0 0 900 1200\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-15\"><path d=\"M18 31 874 12 866 1161 39 1163Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-15)\" data-href=\"photos/15-3.webp\" />\n      </svg>\n    </span>\n  </span>"},"16":{"name":"Играющие дети","genre":"scene","order":7,"price":"68 000 ₽","caption":"Доска, масло · 50 × 60 см","cost":68000,"sides":[60,50],"thumb":"photos/16-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.2\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"13,71,317,71,309,255,19,253\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-16\"><path d=\"M13 71 317 71 309 255 19 253Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-16)\" data-href=\"photos/16-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"17":{"name":"Пейзаж","genre":"landscape","order":15,"price":"78 000 ₽","caption":"Доска, масло · 30 × 50 см","cost":78000,"sides":[50,30],"thumb":"photos/17-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.67\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"7,101,304,99,302,225,15,229\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-17\"><path d=\"M7 101 304 99 302 225 15 229Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-17)\" data-href=\"photos/17-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"18":{"name":"Материнская нежность","genre":"scene","order":27,"price":"Продана","caption":"Холст, масло · 95 × 80 см","cost":0,"sides":[80,95],"thumb":"photos/18-6-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.84\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"19,21,295,23,296,270,22,274\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-18\"><path d=\"M19 21 295 23 296 270 22 274Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-18)\" data-href=\"photos/18-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"19":{"name":"Лесной ручей в сосновом бору","genre":"landscape","order":17,"price":"Цена по запросу","caption":"Холст, масло · 67 × 86 см","cost":0,"sides":[86,67],"thumb":"photos/19-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.28\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"900,1200\" data-corners=\"10,72,311,70,315,241,16,244\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-19\"><path d=\"M9 73 L19 72 Q93 77 156 70 Q250 74 308 70 L304 100 Q302 129 316 147 Q306 176 311 204 L316 241 Q220 237 159 242 Q72 239 16 244 Q25 181 11 158 Q20 128 9 73Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-19)\" data-href=\"photos/19-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"20":{"name":"Натюрморт с виноградом и вином","genre":"still","order":18,"price":"28 000 ₽","caption":"Холст, масло · 52 × 42 см","cost":28000,"sides":[52,42],"thumb":"photos/20-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.24\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"15,84,307,90,301,257,18,267\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-20\"><path d=\"M15 84 307 90 301 257 18 267Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-20)\" data-href=\"photos/20-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"21":{"name":"Пейзаж с коровами","genre":"landscape","order":11,"price":"28 000 ₽","caption":"Холст, масло · 58 × 77 см","cost":28000,"sides":[77,58],"thumb":"photos/21-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.33\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"1,75,306,75,313,245,4,255\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-21\"><path d=\"M1 75 306 75 313 245 4 255Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-21)\" data-href=\"photos/21-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"22":{"name":"Тихая река. Летний берег","genre":"landscape","order":5,"price":"38 000 ₽","caption":"Холст, масло · 71 × 102 см","cost":38000,"sides":[102,71],"thumb":"photos/22-4-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.437\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"1280,960\" data-corners=\"76,102,1170,110,1165,853,92,881\" viewBox=\"0 0 1280 960\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-22\"><path d=\"M76 102 1170 110 1165 853 92 881Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-22)\" data-href=\"photos/22-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"23":{"name":"Натюрморт с цветами и персиками","genre":"still","order":4,"price":"55 000 ₽","caption":"Оргалит, масло · 66 × 55 см","cost":55000,"sides":[55,66],"thumb":"photos/23-5-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.83\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"14,30,301,31,296,282,20,279\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-23\"><path d=\"M19.77 31.51Q42.68 29.10 65.69 32.31Q80.08 35.06 97.27 34.16Q120.21 32.69 125.96 34.39Q154.63 28.49 186.19 34.23Q212.00 35.93 237.83 34.00Q269.46 29.13 295.23 32.36Q300.95 33.51 300.67 47.57Q300.40 61.12 296.44 81.18Q289.80 93.70 292.27 113.79Q291.98 128.85 296.49 143.93Q299.24 161.53 295.76 174.05Q290.90 186.56 290.61 201.62Q287.59 214.14 293.47 234.28Q299.07 266.97 293.01 279.46Q276.64 284.30 240.83 278.53Q224.28 276.48 202.18 277.10Q158.00 278.45 113.80 276.15Q91.70 275.29 75.16 276.86Q39.37 281.70 23.53 276.55Q16.93 266.52 22.34 231.72Q25.41 214.32 25.07 199.38Q24.78 186.93 19.61 169.46Q16.44 154.50 19.46 139.58Q23.35 124.66 23.01 109.72Q22.61 92.29 18.70 77.33Q11.56 47.42 17.79 32.50Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-23)\" data-href=\"photos/23-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"24":{"name":"Натюрморт с виноградом","genre":"still","order":13,"price":"31 000 ₽","caption":"Холст на фанере, масло · 60 × 70 см","cost":31000,"sides":[60,70],"thumb":"photos/24-2-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.86\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"9,21,315,22,302,284,14,281\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-24\"><path d=\"M9 21 315 22 302 284 14 281Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-24)\" data-href=\"photos/24-2.webp\" />\n      </svg>\n    </span>\n  </span>"},"25":{"name":"Летний букет. Гладиолусы","genre":"still","order":6,"price":"21 000 ₽","caption":"Холст, масло · 67 × 74 см","cost":21000,"sides":[67,74],"thumb":"photos/25-3-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.905\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"16,45,303,44,302,287,23,291\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-25\"><path d=\"M16 45 303 44 302 287 23 291Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-25)\" data-href=\"photos/25-3.webp\" />\n      </svg>\n    </span>\n  </span>"},"26":{"name":"Плоды изобилия","genre":"still","order":9,"price":"28 000 ₽","caption":"Холст на подрамнике · 105 × 75 см","cost":28000,"sides":[105,75],"thumb":"photos/26-2-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.4\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"1280,960\" data-corners=\"45,30,1208,64,1215,872,20,882\" viewBox=\"0 0 1280 960\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-26\"><path d=\"M46 30 L144 33 Q181 40 202 40 L524 48 Q558 46 567 43 L721 48 Q733 55 772 55 L1065 68 Q1095 68 1115 60 L1208 64 L1207 154 Q1194 172 1201 329 Q1202 384 1213 396 L1213 546 Q1200 563 1206 711 Q1208 765 1214 774 L1215 873 L1122 873 Q1105 869 1068 870 L764 872 Q717 874 708 879 L566 879 Q552 873 502 873 L166 877 Q149 877 134 882 L20 882 L24 775 Q32 761 33 694 L36 566 Q36 538 29 520 L34 361 Q48 340 48 281 L51 177 Q49 140 42 129Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-26)\" data-href=\"photos/26-2.webp\" />\n      </svg>\n    </span>\n  </span>"},"27":{"name":"Ребе","genre":"portrait","order":14,"price":"25 000 ₽","caption":"Масло и акрил на фанере · 32 × 26 см","cost":25000,"sides":[26,32],"thumb":"photos/27-4-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.815\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"8,36,282,23,289,281,24,282\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-27\"><path d=\"M8 36 282 23 289 281 24 282Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-27)\" data-href=\"photos/27-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"28":{"name":"Камни на берегу реки","genre":"landscape","order":1,"price":"120 000 ₽","caption":"Холст, масло · 86 × 143 см","cost":120000,"sides":[143,86],"thumb":"photos/28-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:1.663\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"1280,960\" data-corners=\"46,139,1133,155,1108,764,83,802\" viewBox=\"0 0 1280 960\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-28\"><path d=\"M46 139 1133 155 1108 764 83 802Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-28)\" data-href=\"photos/28-1.webp\" />\n      </svg>\n    </span>\n  </span>"},"29":{"name":"Виноград и персики","genre":"still","order":20,"price":"3 500 ₽","caption":"Репродукция с прорисовкой маслом на холсте · 48 × 38 см","cost":3500,"sides":[38,48],"thumb":"photos/29-1-s.webp","frame":"<span class=\"hang\" style=\"--ratio:0.795\">\n    <span class=\"mount\">\n      <svg class=\"framed\" data-pixels=\"960,1280\" data-corners=\"22,37,296,33,303,290,31,297\" viewBox=\"0 0 320 320\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <defs><clipPath id=\"frame-29\"><path d=\"M22 37 296 33 303 290 31 297Z\"/></clipPath></defs>\n        <image width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" clip-path=\"url(#frame-29)\" data-href=\"photos/29-1.webp\" />\n      </svg>\n    </span>\n  </span>"}},etudes=[{"slug":"gesture","name":["Один","жест"],"tone":["#75232c","#290912"],"line":32.9,"hint":["Три картины связывает бокал.","Посмотрите на руки."],"pieces":[[13,1,"У губ","Край стекла почти касается носа. Дама чуть подняла бокал, и сквозь чашу всё ещё виден её профиль.",54.1,38.42,63,362],[6,4,"На кончиках пальцев","Кардинал держит бокал за основание. От пальцев к подбородку тянется золотистая полоска света.",25.5,42.1,20.9,149.2],[8,4,"На просвет","Монах вытянул руку вдоль картины. По тёмному рукаву взгляд скользит к светлому стеклу и возвращается к прищуренным глазам.",12.8,29.3,12.3,118]]},{"slug":"water","name":["Линия","воды"],"tone":["#096261","#051e2a"],"line":56,"hint":["От тихого берега до отмели.","Ищите реку в каждом пейзаже."],"pieces":[[22,4,"Тропа у реки","Светлая тропа огибает кусты. Между травой и дальним берегом проступает синее окно воды.",43,53,35,121],[28,1,"Вдали","Реку за камнями легко принять за полоску неба. Приглядитесь, как она уходит в долину за ближним склоном.",43,51,46,237],[21,4,"На отмели","У самого берега вода становится розоватой. В отражении ноги коров прерываются короткими светлыми мазками.",66,78,59,211]]},{"slug":"white","name":["Белый","мазок"],"tone":["#925524","#350f19"],"line":56,"hint":["Лепесток, ягода, стекло.","Где свет становится белым?"],"pieces":[[9,6,"Лепесток","На сгибе лепестка тёплый розовый переходит в белый. Чуть ниже тень снова набирает цвет.",41,59,49,133],[4,6,"Виноградина","Светлые штрихи повторяют изгиб ягод. Там, где они сходятся, гроздь кажется почти прозрачной.",40,46,45,278],[25,7,"Край вазы","На ободке вазы тянется тонкая светлая линия. Ниже стебли исчезают за широкими вертикальными бликами.",44,76,45,189]]}],points={"1":[["Чаша",32,35],["Трость",35,72],["На столе",73,79]],"2":[["Улыбка",48,36],["Бокал",72,55],["Руки",57,77]],"3":[["Кружка",26,19],["Фартук",51,58],["Бочка",20,78]],"4":[["Гроздь",31,52],["Груша",81,66],["Подпись",69,53,3,2]],"5":[["Забрало",32,31],["Доспехи",25,58],["Складки",75,67]],"6":[["Отблеск",25,42],["Пальцы",21,49],["Мантия",62,73]],"7":[["Цветы",57,22],["Фрукты",36,65],["Подпись",50,50,3,1.3]],"8":[["Бокал",13,29,4,2],["Лицо",71,34,4,2],["Рукав",45,47,4,1.65]],"9":[["Бутон",56,14],["Лепестки",45,60,4,1.55],["Листья",40,68,5,1.55]],"10":[["Профиль",48,24],["Вино",71,36],["Фартук",28,70]],"11":[["Взгляд",43,29],["Бокал",82,27],["Мантия",53,62]],"12":[["Бокал",56,13],["Профиль",72,33],["Посуда",27,77]],"13":[["Вуаль",44,19,0,1.7],["Стекло",61,24,0,1.8],["Отделка",45,55,0,1.7]],"14":[["Портрет",45,36,3,1.6],["Пальцы",69,44,4,1.9],["Бокал",72,34,4,2.1]],"15":[["Бант",75,17],["Взгляд",52,48,3,1.25],["Котёнок",50,50,4,1.2]],"16":[["Слева",28,61],["В центре",51,52],["Дети",50,50,4,1.35]],"17":[["Тропа",24,70],["Даль",51,47],["Деревья",75,51]],"18":[["Лица",59,27],["Объятие",47,40],["Складки",56,76]],"19":[["Сосны",59,38],["Ручей",48,80],["Подпись",50,50,4,1.4]],"20":[["Вино",34,35],["Гроздь",17,72],["Фрукты",73,57]],"21":[["Кроны",39,38],["Стадо",66,76,3,1.65],["Отражения",65,86,3,2.1]],"22":[["Тропа",57,73],["Отражения",50,49,4,1.45],["Подпись",50,50,3,1.3]],"23":[["Цветы",41,20],["Гроздь",19,68],["Персики",72,79]],"24":[["Бант",45,15],["Ягоды",36,40],["Левый угол",9,89,1,3.8]],"25":[["Гладиолусы",55,35,4,1.45],["Стекло",44,76,4,2.1],["Подпись",50,61,3,1.65]],"26":[["Чаша",47,34],["Виноград",27,42,4,1.6],["Фактура",50,50,5,1.2]],"27":[["Шляпа",45,23],["Взгляд",57,44],["Подпись",50,50,4,1.3]],"28":[["Долина",39,54],["Камни",71,75],["Мазки",48,40,5,1.4]],"29":[["Листья",31,22],["Виноград",43,60],["Персики",53,46]]};
// Catalogue state is portable. Only validated IDs refer to the embedded data.
  const canonical='https://alexden09-boop.github.io/shopsart-gallery/';
  const workPath=id=>'work-'+pad(id,3)+'.html';
  const workId=$('[data-work]')?.dataset.work;
  const readIds=s=>[...new Set((s||'').split(',').filter(id=>items.has(id)))];
  const query=new URLSearchParams(location.search);
  const toQuery=values=>{
    const params=new URLSearchParams();
    for(const [k,v] of Object.entries(values))if(v)params.set(k,v);
    return params.size?'?'+params.toString().replaceAll('%2C',','):'';
  };
  const selection=ids=>'index.html'+toQuery({pick:ids.join(',')})+'#catalog';
  const publicLink=path=>new URL(path,canonical).href;
  const galleryDefaults={...numberFilters(new URLSearchParams()),color:'',genre:'all',layout:'grid',limit:12,query:'',sort:'default',status:'all'};
  let route=[],compared=[],catalogLink='index.html#catalog',pick=readIds(query.get('pick'));
  const queryFor=state=>toQuery({
    pick:pick.join(','),genre:state.genre!=='all'&&state.genre,status:state.status!=='all'&&state.status,
    sort:state.sort!=='default'&&state.sort,view:state.layout==='list'&&'list',
    ...Object.fromEntries(Object.keys(numberFilters(query)).map(k=>[k,state[k]])),color:state.color,
    q:state.query,n:state.limit>12&&Math.min(36,state.limit)
  });
  function readCatalog(){
    const valid=(key,allowed,fallback)=>allowed.includes(query.get(key))?query.get(key):fallback;
    return {
      ...numberFilters(query),color:valid('color',pigments.palette.map(h=>h.key),''),
      genre:valid('genre',$$('[data-genre-filter]').map(b=>b.dataset.genreFilter),'all'),
      layout:valid('view',['list'],'grid'),limit:valid('n',['24','36'],'12')*1,
      query:(query.get('q')||'').slice(0,120),sort:valid('sort',['asc','desc','name'],'default'),
      status:valid('status',['available','sold'],'all')
    };
  }
  function frame(id,uid){
    // Use fresh clip IDs when a second instance of a work shares the document.
    return inventory[id].frame.replaceAll('frame-'+id,uid+'-'+id);
  }
  function fitFrames(root){
    for(const mount of $$('.mount',root)){
      const svg=$('svg',mount),img=$('image',svg);
      window.exhibitMotion.align(svg,mount.clientWidth,mount.clientHeight);
      if(!img.hasAttribute('href'))img.setAttribute('href',img.dataset.href);
    }
  }
  function exhibitionLink(episode,index,mode){
    return '#etude-'+episode.slug+(mode?'-full':'')+(index>=0?'-'+(index+1):'');
  }
  function followRoute(){
    const path=$('.next-work');
    const episode=etudes.find(e=>e.slug===query.get('story'));
    const ids=episode?episode.pieces.map(p=>String(p[0])):readIds(query.get('order')||query.get('pick'));
    const position=ids.indexOf(workId);
    if(position<0)return;
    const params=new URLSearchParams(query);
    params.delete('order');
    const back=episode?'index.html'+exhibitionLink(episode,position,query.has('full')):'index.html'+toQuery(Object.fromEntries(params))+'#catalog';
    const home=$('#return');
    const title=episode?'К выставке':pick.length?'К подборке':'К коллекции';
    home.href=back;
    home.lastChild.textContent=' '+title;
    const next=ids[position+1];
    if(!next){
      path.href=back;
      path.removeAttribute('data-art');
      $('.next-copy h2').textContent=title;
      $('.eyebrow',path).lastChild.textContent=episode?episode.name.join(' '):'Конец подборки';
      $('.next-frame',path).innerHTML=frame(ids[0],'end');
      path.style.setProperty('--still','url("'+inventory[ids[0]].thumb+'")');
      return;
    }
    const label=episode?'Дальше по выставке':pick.length?'Следующая в подборке':({
      landscape:'Следующий пейзаж',still:'Следующий натюрморт',portrait:'Следующий портрет',
      scene:'Следующая жанровая сцена'})[query.get('genre')]||'Следующая работа';
    path.href=workPath(next)+location.search;
    path.dataset.art=next;
    path.style.setProperty('--still','url("'+inventory[next].thumb+'")');
    $('.next-frame',path).innerHTML=frame(next,'more');
    $('.next-copy h2',path).textContent=inventory[next].name;
    $('.eyebrow',path).lastChild.textContent=label+' · № '+pad(next,3);
  }
  function setupShare(){
    const address=$('#address'),status=$('#address-status'),native=$('#native-share');
    native.hidden=!navigator.share;
    for(const btn of $$('[data-share]'))btn.onclick=()=>{
      const type=btn.dataset.share;
      const link=type==='work'?workPath(workId):type==='saved'?selection([...saved]):catalogLink;
      address.value=publicLink(link);
      status.textContent='';
      $('.share-caption').textContent=type==='work'?'«'+inventory[workId].name+'» · № '+pad(workId,3):
        type==='saved'||pick.length?'По ссылке откроется отдельная подборка. Изменения у получателя не затронут ваше избранное.':
        'По ссылке откроется каталог с выбранными фильтрами и порядком работ.';
      show($('#share'));
    };
    address.onclick=()=>address.select();
    $('#copy-address').onclick=async()=>{
      let copied=false;
      try{await navigator.clipboard.writeText(address.value);copied=true}
      catch{
        address.focus();address.select();
        try{copied=document.execCommand('copy')}catch{}
      }
      status.textContent=copied?'Ссылка скопирована':'Выделенную ссылку можно скопировать вручную.';
    };
    native.onclick=async()=>{
      try{await navigator.share({title:'Shops Art',url:address.value})}
      catch(e){if(e.name!=='AbortError')status.textContent='Скопируйте ссылку и отправьте её в удобном приложении.'}
    };
  }
  function savedTools(){
    const box=$('.saved-tools');
    box.hidden=!saved.size;
    $('.private-view').href=selection([...saved]);
    $('[data-wall]',box).hidden=saved.size<2;
    for(const link of $$('.saved-row a'))link.href=workPath(link.dataset.art)+toQuery({pick:[...saved].join(',')});
  }
  function decorateCatalog(state,matches,visible,works,repaint){
    route=matches.map(b=>b.dataset.id);
    const filter=queryFor(state);
    const changed=!!filter&&Object.keys(galleryDefaults).some(k=>k!=='limit'&&state[k]!==galleryDefaults[k]);
    const curated=!!pick.length||changed;
    catalogLink='index.html'+filter+'#catalog';
    const bar=$('.route-bar');
    $('#catalog').classList.toggle('private',!!pick.length);
    $('.filterbar').hidden=!!pick.length&&pick.length<=6&&!changed;
    $('.finder').classList.toggle('private-small',$('.filterbar').hidden);
    $('#gallery-title').setAttribute('aria-label',pick.length?'Ваш частный просмотр':'Коллекция');
    bar.hidden=!curated;
    $('.route-mark').textContent=pick.length?'':'Ваш выбор';
    $('[data-share]',bar).hidden=!route.length;
    $('[data-wall]',bar).hidden=route.length<2;
    $('[data-inquire]',bar).hidden=!pick.length||!available(route).length;
    $('a',bar).hidden=!pick.length;
    for(const node of $$('.interlude,.exclude',works))node.remove();
    const path=curated?filter+'&order='+route.join(','):filter;
    for(const card of matches){
      const id=card.dataset.id;
      $('a[data-art]',card).href=workPath(id)+path;
      if(pick.length){
        const remove=document.createElement('button');
        remove.className='exclude';
        remove.textContent='Убрать';
        remove.setAttribute('aria-label','Убрать из подборки · '+inventory[id].name);
        remove.onclick=()=>{
          pick=pick.filter(k=>k!==id);
          if(!pick.length){location.href='index.html#catalog';return}
          repaint(true,true);
        };
        card.append(remove);
      }
    }
    if(!curated)etudes.forEach((episode,i)=>{
      const item=visible[[5,14,20][i]];
      if(item)item.after(ribbon(episode,i));
    });
  }

  // A new history entry represents a change of depth, never a swipe or slider tick.
  function layerState(kind){
    const value=history.state?.layer;
    return value?.kind===kind?value:null;
  }
  function markLayer(kind,hash,push=false,extra={}){
    const parent=layerState(kind);
    const depth=(parent?.depth||0)+(push?1:0);
    const state={...history.state,layer:{kind,depth,...extra}};
    try{history[push?'pushState':'replaceState'](state,'',location.pathname+location.search+hash)}
    catch{ /* Opening local files can limit the history API. */ }
  }
  function leaveLayer(kind,prefix){
    if(!location.hash.startsWith(prefix))return;
    const depth=layerState(kind)?.depth||0;
    if(depth>0&&history.length>depth){history.go(-depth);return}
    const data={...history.state};
    delete data.layer;
    try{history.replaceState(data,'',location.pathname+location.search)}catch{}
  }
const mobileCrops=[
    [[249,60.8],[132,20.9],[101,12.5]],
    [[109,43],[172,47],[118,61]],
    [[102,41],[181,43],[107,45]]
  ];
  function motif(ep,index,preview=false){
    const [id,file,label,,x,y,pos,z]=ep.pieces[index];
    const [mw,mx]=mobileCrops[etudes.indexOf(ep)][index];
    const src=`photos/${pad(id)}-${file}`;
    const style=`--gx:${x}%;--gy:${y}%;--pos:${pos}%;--enlarge:${z}%;--ml:${mx}%;--mw:${mw}%`;
    const crop=`<span class="slice" data-line="${ep.line}%" style="${style}"><img src="${src}${preview?'-s':''}.webp" ${preview?'loading="lazy"':''} alt="" draggable="false"></span>`;
    if(preview)return crop;
    return `<button class="viewbutton" data-piece="${index}" aria-label="Рассмотреть «${inventory[id].name}»">
      <span class="scene">${frame(id,'expo')}${crop}</span>
      <span class="motif-label"><i>${['I','II','III'][index]}</i>${label}<span>+</span></span>
    </button>`;
  }
  function ribbon(ep,i){
    const row=document.createElement('a');
    row.href=exhibitionLink(ep);
    row.className='interlude';
    row.style.cssText=`--line:${ep.line}%;--glow:${ep.tone[0]};--deep:${ep.tone[1]}`;
    row.innerHTML=`<span class="ribbon-copy"><small>Выставка &nbsp; 0${i+1} / 03</small>
      <span>${ep.name[0]} <em>${ep.name[1]}</em></span>
      <span>Смотреть выставку <b aria-hidden="true">↗</b></span></span>
      <span class="ribbon-pics">${ep.pieces.map((_,j)=>motif(ep,j,true)).join('')}</span>`;
    return row;
  }

  function setupExhibits(){
    const exhibit=$('#exhibit'),stage=$('.expo-stage'),tabs=$('.expo-tabs'),back=$('.expo-back');
    let which=0,detail=-1,full=false,trigger=null,revision=0;
    tabs.innerHTML=etudes.map(({name},i)=>`<button data-expo="${i}">${name.join(' ')}</button>`).join('');
    const sync=()=>markLayer('exhibit',exhibitionLink(etudes[which],detail,full),false,{single:detail>=0});
    const fit=()=>fitFrames(stage);
    new ResizeObserver(fit).observe(stage);
    const arrive=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries)if(isIntersecting){
        arrive.unobserve(target);
        floatIn($('.ribbon-copy',target),140);
        $$('.slice',target).forEach((el,i)=>{
          animate(el,[{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0)'}],785,i*89,cross);
          const img=$('img',el);
          const hi=new Image();
          if(!navigator.connection?.saveData){
            hi.src=img.src.replace('-s.webp','.webp');
            hi.decode().then(()=>{img.src=hi.src}).catch(()=>{});
          }
        });
      }
    },{threshold:.12});
    $('.works').addEventListener('rehang',()=>{
      arrive.disconnect();
      for(const link of $$('.interlude'))arrive.observe(link);
    });
    function updateView(next){
      full=next;
      stage.dataset.view=full?'full':'cropped';
      for(const b of $$('[data-view-mode]',stage))setPressed(b,b.dataset.viewMode===stage.dataset.view);
      sync();
    }
    function display(i,index=-1,mode=false,dir=1){
      const previous=detail;
      const ep=etudes[i];
      const origin=index>=0&&previous<0?$('[data-piece="'+index+'"] .scene',stage)?.getBoundingClientRect():null;
      // Keep the outgoing painting behind the wipe until its replacement
      // is ready, including a fast change of direction on a touch screen.
      const last=!reduced.matches&&exhibit.open&&detail<0&&index<0&&!full&&!mode?
        $$('.scene .slice',stage):[];
      const wallColor=exhibit.open&&which!==i?getComputedStyle(exhibit).backgroundImage:null;
      const ticket=++revision;
      which=i;detail=index;
      const single=detail>=0;
      exhibit.classList.toggle('solo',single);
      exhibit.style.cssText=`--glow:${ep.tone[0]};--deep:${ep.tone[1]};--line:${ep.line}%`;
      if(wallColor&&!reduced.matches){
        const curtain=document.createElement('span');
        curtain.className='curtain';
        curtain.style.backgroundImage=wallColor;
        $('.curtain',exhibit)?.remove();
        exhibit.append(curtain);
        const leave=animate(curtain,[{opacity:1},{opacity:0}],735,0,cross);
        leave.oncancel=leave.onfinish=()=>curtain.remove();
      }
      back.hidden=!single;
      $('.expo-tip').hidden=single;
      for(const b of $$('[data-expo]',tabs))setPressed(b,+b.dataset.expo===i);
      if(single){
        const [id,,label,description]=ep.pieces[index];
        const link=workPath(id)+toQuery({story:ep.slug,full:mode?'1':''});
        stage.innerHTML=`<div class="solo-art"><a href="${link}" data-art="${id}" aria-label="Открыть «${inventory[id].name}»">${frame(id,'solo')}</a></div>
          <div class="solo-copy"><span>${ep.name.join(' ')} &ensp; / &ensp; 0${index+1} из 03</span>
            <h2 tabindex="-1">${label}</h2><p>${description}</p>
            <a class="line-link" data-art="${id}" href="${link}">${inventory[id].name} &nbsp;↗</a></div>`;
      }else{
        stage.innerHTML=`<div class="expo-heading"><h2 tabindex="-1">${ep.name[0]} <em>${ep.name[1]}</em></h2>
          <p>${ep.hint.join('<br>')}</p>
          <div class="ex-switch" role="group" aria-label="Вид картин"><button data-view-mode="cropped">Фрагменты</button><button data-view-mode="full">В рамах</button></div>
          </div><div class="triptych">${ep.pieces.map((_,j)=>motif(ep,j)).join('')}</div>`;
        for(const el of $$('[data-view-mode]',stage))el.onclick=()=>updateView(el.dataset.viewMode==='full');
        for(const b of $$('[data-piece]',stage))b.onclick=()=>{
          markLayer('exhibit',exhibitionLink(ep,+b.dataset.piece,full),true,{single:true});
          display(which,+b.dataset.piece,full);
        };
      }
      if(!exhibit.open){
        show(exhibit);
        $('h2',stage).focus({preventScroll:true});
      }
      exhibit.scrollTop=0;
      updateView(mode);
      fit();
      if(single){
        const target=$('.solo-art .hang');
        const rect=target.getBoundingClientRect();
        const from=origin?`translate(${origin.x+origin.width/2-rect.x-rect.width/2}px,${origin.y+origin.height/2-rect.y-rect.height/2}px) scale(${Math.min(origin.width/rect.width,origin.height/rect.height)})`:
          `translateX(${dir*12}%) scale(.94)`;
        animate(target,[{transform:from,opacity:.35},{transform:'none',opacity:1}],640,0,ease);
        $('.solo-copy h2').focus({preventScroll:true});
        $$('.solo-copy>*').forEach((el,n)=>floatIn(el,162+66*n));
      }else{
        if(previous>=0)$('[data-piece="'+previous+'"]',stage).focus({preventScroll:true});
        $$('.expo-heading>*',stage).forEach((el,n)=>floatIn(el,52*n));
        for(const [j,el] of $$('.viewbutton',stage).entries()){
          const retiring=last[j];
          const scene=$('.scene',el);
          if(retiring){
            retiring.classList.add('previous-slice');
            retiring.style.setProperty('--line',retiring.dataset.line);
            scene.before(retiring);
          }
          const reveal=()=>{
            if(ticket!==revision)return;
            const effect=animate(scene,[{clipPath:dir>0?'inset(-2% 102% -2% -2%)':'inset(-2% -2% -2% 102%)'},{clipPath:'inset(-25%)'}],730,j*72,cross);
            if(retiring){
              if(effect)effect.onfinish=effect.oncancel=()=>retiring.remove();
              else retiring.remove();
            }
            floatIn($('.motif-label',el),213+j*74);
          };
          const img=$('.slice img',scene);
          if((img.complete&&img.naturalWidth)||mode)reveal();
          else{
            scene.style.visibility='hidden';
            img.decode().then(()=>{scene.style.visibility='';reveal()}).catch(()=>{
              scene.style.visibility='';
              retiring?.remove();
              if(ticket===revision)updateView(true);
            });
          }
        }
      }
    }
    function turn(dir){
      if(detail>=0)display(which,(detail+dir+3)%3,full,dir);
      else display((which+dir+3)%3,-1,full,dir);
    }
    swipe(stage,turn);
    for(const b of $$('[data-expo-step]'))b.onclick=()=>turn(+b.dataset.expoStep);
    for(const b of $$('[data-expo]'))b.onclick=()=>display(+b.dataset.expo,-1,full);
    back.onclick=()=>{
      if(layerState('exhibit')?.depth>0&&detail>=0)history.back();
      else display(which,-1,full);
    };
    exhibit.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&detail>=0){e.preventDefault();back.click();return}
      if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}
    });
    exhibit.addEventListener('close',()=>{
      if(exhibit.open)return;
      leaveLayer('exhibit','#etude-');
      stage.replaceChildren();
      detail=-1;
      trigger?.focus({preventScroll:true});
      trigger=null;
    });
    function fromHash(hash){
      const match=/^#etude-(gesture|water|white)(-full)?(?:-([123]))?$/.exec(hash);
      if(!match){if(exhibit.open)exhibit.close();return}
      display(etudes.findIndex(e=>e.slug===match[1]),match[3]?+match[3]-1:-1,!!match[2]);
    }
    document.addEventListener('click',e=>{
      const a=e.target.closest('a[href^="#etude-"]');
      if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault();
      markLayer('exhibit',a.hash,true);
      trigger=a.closest('#navigation')?$('.menu'):a;
      fromHash(a.hash);
    });
    addEventListener('hashchange',()=>fromHash(location.hash));
    fromHash(location.hash);
  }

function setupScale(){
    const room=$('#scale-room'),wall=$('.interior'),pair=$('.pair');
    const a=$('#left-art'),b=$('#right-art'),width=$('#wall-cm'),measure=$('.measure-line');
    const exact=$('#wall-exact');
    const bench=$('.bench'),note=$('.room-note'),guide=$('.wall-guide');
    const tint=$$('[data-tint]',room);
    const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
    let offsets=[],ready=false;
    const photo=setupRoomPhoto({room,wall,pair,guide,width,layout:sizeRoom,reset});
    function readWall(){
      if(!location.hash.startsWith('#wall?'))return;
      const params=new URLSearchParams(location.hash.slice(6));
      const ids=readIds(params.get('art')).slice(0,2);
      if(!ids.length)return;
      const position=(params.get('pos')||'').split(',').map(Number);
      return {ids,cm:clamp(Math.round(Number(params.get('cm'))||320),160,600),
        tone:['1','2'].includes(params.get('tone'))?params.get('tone'):'0',
        positions:ids.map((_,i)=>position.length===ids.length*2&&position.every(Number.isFinite)?
          [clamp(position[i*2],0,1000)/1000,clamp(position[i*2+1],0,1000)/1000]:null)};
    }
    function hash(){
      const pos=offsets.some(Boolean)?[...pair.children].flatMap(n=>[n.dataset.px,n.dataset.py]).join(','):'';
      return '#wall'+toQuery({art:compared.join(','),cm:width.value,tone:room.dataset.tone,pos});
    }
    function sync(){
      if(ready&&!photo.active&&room.open)markLayer('wall',hash());
    }
    function reset(){
      offsets=[];
      sizeRoom();sync();
    }
    function sizeRoom(){
      if(!room.open||!compared.length)return;
      const cm=+width.value;
      const tall=Math.max(...compared.map(id=>inventory[id].sides[1]));
      const scale=Math.min(wall.clientWidth*.92/cm,wall.clientHeight*.92/(Math.max(145,tall+76)));
      const span=cm*scale;
      const virtual={left:(wall.clientWidth-span)/2,top:0,w:span,h:wall.clientHeight*.9,unit:scale};
      const area=photo.active?photo.bounds():virtual;
      if(!area.w||!area.h)return;
      measure.style.width=span+'px';
      $('span',measure).textContent=cm+' см';
      exact.min=width.min;exact.max=width.max;
      if(document.activeElement!==exact)exact.value=width.value;
      width.setAttribute('aria-valuetext',cm+' сантиметров');
      bench.style.width=132*scale+'px';
      bench.style.height=44*scale+'px';
      const centerY=photo.active?.36:(wall.clientHeight*.949-44*scale)/2/area.h;
      const sizes=compared.map(id=>inventory[id].sides.map(n=>n*area.unit));
      const gap=20*area.unit;
      const total=sizes.reduce((n,[w])=>n+w,0)+(sizes.length-1)*gap;
      let start=(area.w-total)/2;
      for(const [i,el] of [...pair.children].entries()){
        const [w,h]=sizes[i];
        const [x,y]=offsets[i]||[(start+w/2)/area.w,centerY];
        const mx=Math.min(.5,w/area.w/2),my=Math.min(.5,h/area.h/2);
        const px=clamp(x,mx,1-mx),py=clamp(y,my,1-my);
        el.dataset.px=Math.round(px*1000);el.dataset.py=Math.round(py*1000);
        el.style.width=w+'px';el.style.height=h+'px';
        el.style.left=area.left+px*area.w+'px';el.style.top=area.top+py*area.h+'px';
        el.setAttribute('aria-label',inventory[el.dataset.art].name+'. Перемещайте стрелками, Enter открывает картину.');
        start+=w+gap;
      }
      pair.style.clipPath=photo.active?`inset(${area.top}px ${area.left}px)`:'';
      pair.dataset.w=area.w;
      pair.dataset.h=area.h;
      fitFrames(pair);
    }
    function drag(el,i){
      let pointer,last=0;
      const change=(x,y)=>{offsets[i]=[clamp(x,0,1),clamp(y,0,1)];sizeRoom()};
      el.draggable=false;
      el.onpointerdown=e=>{
        if(e.button||!e.isPrimary)return;
        pointer={id:e.pointerId,x:e.clientX,y:e.clientY,a:el.dataset.px/1000,b:el.dataset.py/1000};
        el.setPointerCapture(e.pointerId);
        last=0;
      };
      el.onpointermove=e=>{
        if(!pointer||e.pointerId!==pointer.id)return;
        const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
        if(!pointer.moved&&Math.hypot(dx,dy)<5)return;
        pointer.moved=true;
        change(pointer.a+dx/pair.dataset.w,pointer.b+dy/pair.dataset.h);
      };
      el.onpointerup=el.onpointercancel=()=>{
        if(pointer?.moved){last=performance.now();sync()}
        pointer=null;
      };
      el.onclick=e=>{
        if((last&&performance.now()-last<500)||photo.active&&e.detail){
          e.preventDefault();e.stopPropagation();
        }
      };
      el.onkeydown=e=>{
        if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
        e.preventDefault();
        const step=e.shiftKey?.05:.01;
        change(el.dataset.px/1000+step*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),
          el.dataset.py/1000+step*((e.key==='ArrowDown')-(e.key==='ArrowUp')));
        sync();
      };
    }
    function hang(){
      const old=new Map([...pair.children].map(node=>[node.dataset.art,node.getBoundingClientRect()]));
      compared=[a.value,b.value].filter(Boolean);
      for(const el of a.options)el.disabled=!!b.value&&el.value===b.value;
      for(const el of b.options)el.disabled=el.value===a.value;
      const min=compared.reduce((sum,id)=>sum+inventory[id].sides[0],compared.length===2?40:20);
      width.dataset.min=Math.max(160,Math.ceil(min/5)*5);
      if(!photo.active)width.min=width.dataset.min;
      pair.innerHTML=compared.map((id,i)=>`<a href="${workPath(id)}" data-art="${id}">${frame(id,'wall'+i)}</a>`).join('');
      sizeRoom();
      for(const [i,node] of [...pair.children].entries()){
        drag(node,i);
        const prev=old.get(node.dataset.art),now=node.getBoundingClientRect();
        if(prev?.width&&now.width){
          const dx=prev.x-now.x+(prev.width-now.width)/2,dy=prev.y-now.y+(prev.height-now.height)/2;
          animate(node,[{transform:`translate(${dx}px,${dy}px) scale(${prev.width/now.width})`},{transform:'none'}],580);
        }else animate(node,[{opacity:0,translate:'-50% calc(-50% - 16px)'},{opacity:1,translate:'-50% -50%'}],670,i*95);
      }
      const sizes=compared.map(id=>`№ ${pad(id,3)} · ${inventory[id].sides.join(' × ')} см`);
      note.textContent=sizes.join('　 /　 ')+'. Примерный масштаб по габаритам в раме. '+
        (compared.includes('26')?'Размер № 026 требует уточнения.':'Уточните обе стороны перед покупкой.');
      $('[data-inquire="wall"]').hidden=!available(compared).length;
      sync();
    }
    function options(ids){
      const ordered=new Set([...ids,...saved,...Object.keys(inventory).sort((a,b)=>inventory[a].order-inventory[b].order)]);
      a.replaceChildren();b.replaceChildren(new Option('Одна картина',''));
      for(const id of ordered){
        const art=inventory[id];
        for(const target of [a,b])target.add(new Option(`${pad(id,3)} · ${art.name} — ${art.price}`,id));
      }
      a.value=ids[0];b.value=ids[1]||'';
    }
    function shade(tone){
      room.dataset.tone=tone;
      for(const el of tint)setPressed(el,el.dataset.tint===tone);
      sync();
    }
    function open({ids,cm=320,tone='0',positions=[]},push){
      ready=false;
      options(ids);shade(tone);
      width.min=160;width.max=600;width.value=cm;
      offsets=positions;
      if(!room.open)show(room);
      hang();
      ready=true;
      markLayer('wall',hash(),push);
    }
    for(const trigger of $$('[data-wall]')){
      trigger.onclick=()=>{
        const key=trigger.dataset.wall;
        const ids=key==='route'?route:key==='saved'?[...saved]:[key];
        if(ids.length)open({ids},true);
      };
    }
    for(const btn of tint)btn.onclick=()=>shade(btn.dataset.tint);
    a.onchange=b.onchange=()=>{offsets=[];hang()};
    width.oninput=sizeRoom;
    width.onchange=sync;
    exact.onfocus=()=>exact.select();
    exact.oninput=()=>{
      if(exact.value&&exact.validity.valid){width.value=exact.value;sizeRoom()}
    };
    exact.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();exact.blur()}};
    exact.onblur=()=>{
      if(exact.value)width.value=exact.value;
      exact.value=width.value;sizeRoom();sync();
    };
    $('#center-art').onclick=reset;
    $('#share-wall').onclick=()=>{
      if(photo.active)return;
      const link=publicLink(workPath(compared[0])+hash());
      $('#address').value=link;
      $('#address-status').textContent='';
      $('.share-caption').textContent='По ссылке откроется примерка с теми же картинами, оттенком, шириной стены и расположением рам.';
      show($('#share'));
    };
    new ResizeObserver(sizeRoom).observe(wall);
    room.addEventListener('close',()=>{
      if(room.open)return;
      ready=false;
      photo.clear();pair.replaceChildren();
      leaveLayer('wall','#wall?');
    });
    function restore(){
      const snap=readWall();
      if(snap&&!room.open)open(snap,false);
      else if(!snap&&room.open){
        if($('#share').open)$('#share').close();
        if($('#inquiry').open)$('#inquiry').close();
        room.close();
      }
    }
    addEventListener('hashchange',restore);
    restore();
  }

function setupInspection({stage,space,dialog,adjust,choose,current}){
    const select=$('.inspector');
    const trigger=$('[data-inspect]');
    const stops=[['Целиком',50,50,0,1],...points[workId]];
    let at=0,revision=0;
    for(const [i,[name]] of stops.entries()){
      const btn=document.createElement('button');
      btn.textContent=name;
      btn.onclick=()=>inspect(i);
      select.append(btn);
    }
    async function inspect(i){
      const ticket=++revision;
      const [name,x,y,index=0,mag=2.15]=stops[i];
      const same=index===current();
      if(!await choose(index)||ticket!==revision||!dialog.open)return;
      at=i;
      [...select.children].forEach((el,j)=>setPressed(el,i===j));
      // Centre the measured motif. Separate macro photographs have their own crop.
      adjust(mag,0,0,!same,[x,y]);
      const el=select.children[i];
      select.scrollTo({left:el.offsetLeft-(select.clientWidth-el.offsetWidth)/2,behavior:reduced.matches?'instant':'smooth'});
      $('.zoom-head span').textContent=name+'   ·   '+pad(i+1)+' / 04';
    }
    trigger.onclick=()=>{
      select.hidden=false;
      setPressed(trigger,true);
      stage.click();
      inspect(1);
    };
    dialog.addEventListener('close',()=>{
      revision++;
      if(!select.hidden)trigger.focus({preventScroll:true});
      select.hidden=true;
      setPressed(trigger,false);
    });
    return {step(dir){
      if(select.hidden)return false;
      inspect((at+dir+stops.length)%stops.length);
      return true;
    }};
  }

function hueIndex(key){return pigments.palette.findIndex(c=>c.key===key)}
  function numberFilters(values){
    const constraints={};
    for(const key of ['priceMin','priceMax','widthMin','widthMax','heightMin','heightMax']){
      const n=String(values.get(key)||'');
      constraints[key]=/^\d{1,9}$/.test(n)&&+n<=(key.startsWith('price')?999999999:1000)?String(+n):'';
    }
    const format=values.get('orientation');
    constraints.orientation=['portrait','wide'].includes(format)?format:'';
    return constraints;
  }
  function fits(d,state){
    if(pick.length&&!pick.includes(d.id)||state.genre!=='all'&&d.genre!==state.genre||
      state.status!=='all'&&(d.sold==='true')!==(state.status==='sold'))return false;
    const i=hueIndex(state.color);
    if(i>=0&&pigments.data[d.id].strength[i]<pigments.palette[i].cut)return false;
    const {sides:[w,h],cost}=inventory[d.id];
    const within=(v,key)=>(!state[key+'Min']||v>=+state[key+'Min'])&&(!state[key+'Max']||v<=+state[key+'Max']);
    if(!within(w,'width')||!within(h,'height')||state.orientation&&(state.orientation==='wide')!==(w>h))return false;
    if((state.priceMin||state.priceMax)&&(!cost||!within(cost,'price')))return false;
    return clean(state.query).split(' ').every(word=>clean(d.text).includes(word));
  }
  function setupPalette(state,cards,render){
    const box=$('#refine'),form=$('form',box),label=$('.refine-end .cta span');
    const hues=$$('[data-hue]'),legend=$('.swatch-name'),current=$('.applied');
    const filters=Object.keys(numberFilters(query));
    function describe(){
      const i=hueIndex(state.color);
      legend.textContent=pigments.palette[i]?.name||'Палитра';
      for(const b of hues)setPressed(b,b.dataset.hue===state.color);
      const tint=$('.dye');
      tint.style.backgroundColor=pigments.palette[i]?.color||'transparent';
      tint.style.opacity=i<0?'0':'.93';
      const text=[];
      if(i>=0)text.push(pigments.palette[i].name);
      if(state.orientation)text.push(state.orientation==='wide'?'Горизонтальные':'Вертикальные');
      for(const [key,name,unit] of [['width','Ширина','см'],['height','Высота','см'],['price','Цена','₽']]){
        const min=state[key+'Min'],max=state[key+'Max'];
        if(min||max)text.push([name,min&&'от '+Number(min).toLocaleString('ru'),max&&'до '+Number(max).toLocaleString('ru'),unit].filter(Boolean).join(' '));
      }
      $('.match-btn b').hidden=!filters.some(k=>state[k]);
      current.hidden=!text.length;
      $('span',current).textContent=text.join('　·　');
      $('[data-museum="route"]').disabled=!route.length;
    }
    function count(){
      const next=numberFilters(new FormData(form));
      for(const key of ['price','width','height']){
        const low=next[key+'Min'],high=next[key+'Max'];
        form.elements[key+'Max'].setCustomValidity(low&&high&&+low>+high?'Верхняя граница меньше нижней.':'');
      }
      const n=cards.filter(c=>fits(c.dataset,{...state,...next})).length;
      label.textContent=n?'Показать · '+n:'Нет совпадений';
      return next;
    }
    form.oninput=count;
    $('.match-btn').onclick=()=>{
      for(const k of filters)form.elements[k].value=state[k];
      count();show(box);
    };
    $('.reset-size').onclick=()=>{form.reset();count()};
    form.onsubmit=e=>{
      e.preventDefault();
      Object.assign(state,count());
      dismiss(box);render(true);
    };
    $('button',current).onclick=()=>{Object.assign(state,numberFilters(new URLSearchParams()),{color:''});render(true)};
    for(const b of hues){
      b.onclick=()=>{
        state.color=state.color===b.dataset.hue?'':b.dataset.hue;
        render(true);
        animate($('i',b),[{scale:'.84'},{scale:'1.17',offset:.46},{scale:'1'}],500);
      };
      b.onpointerenter=e=>{if(e.pointerType==='mouse')legend.textContent=b.title};
      b.onpointerleave=()=>legend.textContent=pigments.palette[hueIndex(state.color)]?.name||'Палитра';
    }
    return describe;
  }
  function detailExtras(){
    const grid=$('.kin-grid'),here=inventory[workId];
    const histogram=pigments.data[workId].hist;
    const score=id=>{
      const match=pigments.data[id].hist.reduce((n,x,i)=>n+Math.sqrt(x*histogram[i]),0);
      const item=inventory[id];
      return match+(item.genre===here.genre?300:0)-Math.abs(item.sides[0]-here.sides[0])*.65;
    };
    const close=[...items.keys()].filter(id=>id!==workId&&items.get(id).dataset.sold!=='true')
      .sort((a,b)=>score(b)-score(a)).slice(0,3);
    grid.innerHTML=close.map(id=>`<a href="${workPath(id)}" data-art="${id}">
      <div class="kin-mount">${frame(id,'kin')}</div><h3>${inventory[id].name}</h3>
      <span>${inventory[id].price}</span></a>`).join('');
    const observer=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return;
      observer.disconnect();
      new ResizeObserver(()=>fitFrames(grid)).observe(grid);
      fitFrames(grid);
      for(const [i,el] of [...grid.children].entries())floatIn(el,i*82);
    },{rootMargin:'380px 0px'});
    observer.observe(grid);
    const bar=$('.quick-buy');
    if(!bar)return;
    const sync=()=>{
      const price=$('.facts .price').getBoundingClientRect(),actions=$('.facts .actions').getBoundingClientRect();
      bar.hidden=(price.top<=innerHeight-65&&actions.bottom>=0)||!!$('dialog[open]');
    };
    for(const evt of ['scroll','resize','pageshow'])addEventListener(evt,sync,{passive:true});
    const watch=new MutationObserver(sync);
    for(const dialog of $$('dialog'))watch.observe(dialog,{attributes:true,attributeFilter:['open']});
    sync();
  }

// Quiet, original room tone. The audio graph lives only while sound is enabled.
  function hallSound(){
    const ctx=new AudioContext(),out=ctx.createGain();
    out.gain.value=0;
    out.connect(ctx.destination);
    const air=ctx.createBuffer(2,ctx.sampleRate*6,ctx.sampleRate);
    for(let i=0;i<air.numberOfChannels;i++){
      const buf=air.getChannelData(i);
      let seed=i+1123;
      for(let j=0;j<buf.length;j++){
        seed=(1664525*seed+1013904223)>>>0;
        buf[j]=(seed/2147483648-1)*.067;
      }
    }
    const source=ctx.createBufferSource(),low=ctx.createBiquadFilter(),high=ctx.createBiquadFilter();
    low.frequency.value=720;high.type='highpass';high.frequency.value=140;
    source.buffer=air;source.loop=true;source.connect(high).connect(low).connect(out);source.start();
    // Gentle sustained overtones at different periods, like a distant chord.
    [146.832,220,293.665,369.994,440.24,554.365].forEach((hz,i)=>{
      const tone=ctx.createOscillator(),gain=ctx.createGain(),lfo=ctx.createOscillator(),level=ctx.createGain();
      const panner=ctx.createStereoPanner();
      panner.pan.value=(i%2?1:-1)*.4;
      gain.gain.value=.015/(1+i*.7);level.gain.value=gain.gain.value*.98;
      tone.frequency.value=hz;
      lfo.frequency.value=.043+i*.009;lfo.connect(level).connect(gain.gain);
      tone.connect(gain).connect(panner).connect(out);
      lfo.start();tone.start();
    });
    return {start:async()=>{await ctx.resume();out.gain.linearRampToValueAtTime(.76,ctx.currentTime+1.4)},
      stop:()=>{
        out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setTargetAtTime(0,ctx.currentTime,.065);
        setTimeout(()=>ctx.close().catch(()=>{}),420);
      }};
  }

  function setupMuseum(){
    const museum=$('#museum'),stage=$('.museum-scene'),air=$('.museum-air'),plaque=$('.museum-plaque');
    const caption=$('.museum-open'),counter=$('.museum-number');
    const play=$('#autoplay'),sound=$('#ambience'),zoom=$('#magnify'),full=$('#immersive'),status=$('.museum-status');
    const all=[...items.keys()];
    let list=all,index=0,intent=0,revision=0,auto=false,sequence=0,timer,idle,audio,owned=false;
    let scale=1,tx=0,ty=0,anchor=null,lastTap=0;
    const points=new Map();
    const clamp=(n,limit)=>Math.max(-limit,Math.min(limit,n));
    const setTip=msg=>{status.textContent=msg;setTimeout(()=>{if(status.textContent===msg)status.textContent=''},4000)};
    const active=()=>$('.on-view',stage);
    function wake(){
      museum.classList.remove('quiet');
      clearTimeout(idle);
      if(!reduced.matches)idle=setTimeout(()=>{
        if(museum.open&&!museum.querySelector('button:focus-visible,a:focus-visible'))museum.classList.add('quiet');
      },3600);
    }
    function soundOff(){audio?.stop();audio=null;setPressed(sound,false)}
    function arm(value){
      clearTimeout(timer);
      auto=!!value&&list.length>1;
      setPressed(play,auto);
      $('i',play).getAnimations().forEach(a=>a.cancel());
      if(auto){
        timer=setTimeout(()=>move(1,true),8500);
        animate($('i',play),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],8500,0,'linear');
      }
    }
    function position(next=1,x=0,y=0,now=false){
      const el=active();
      if(!el)return;
      const prev=el.getBoundingClientRect();
      scale=Math.max(1,Math.min(next,3.8));
      const host=stage.getBoundingClientRect();
      const aspect=+el.style.getPropertyValue('--ratio');
      el.style.width=scale*Math.min(host.width*.98,host.height*.98*aspect)+'px';
      const w=el.offsetWidth,h=el.offsetHeight;
      tx=clamp(x,Math.max(0,(w-host.width)/2));
      ty=clamp(y,Math.max(0,(h-host.height)/2));
      el.style.translate=`${tx}px ${ty}px`;
      museum.classList.toggle('enlarged',scale>1);
      setPressed(zoom,scale>1);
      $('span',zoom).textContent=scale>1?'Целиком':'Приблизить';
      zoom.setAttribute('aria-label',$('span',zoom).textContent);
      fitFrames(el);
      if(!now&&prev.width){
        for(const a of el.getAnimations())a.cancel();
        const rect=el.getBoundingClientRect();
        const dx=prev.x-rect.x+(prev.width-rect.width)/2,dy=prev.y-rect.y+(prev.height-rect.height)/2;
        animate(el,[{transform:`translate(${dx}px,${dy}px) scale(${prev.width/rect.width})`},{transform:'none'}],465);
      }
    }
    function focusAt(s,x,y,instant){
      arm(false);
      const r=stage.getBoundingClientRect();
      const k=Math.max(1,Math.min(s,3.8))/scale;
      position(s,tx*k+(1-k)*(x-r.x-r.width/2),ty*k+(1-k)*(y-r.y-r.height/2),instant);
    }
    function focusToggle(ev){
      const r=stage.getBoundingClientRect();
      focusAt(scale>1?1:2.4,ev?.clientX??r.x+r.width/2,ev?.clientY??r.y+r.height/2,false);
      wake();
    }
    function address(push=false){
      markLayer('museum','#museum-'+pad(list[index],3),push,{ids:list});
    }
    async function move(dir=0,automatic=false){
      const ticket=++revision;
      clearTimeout(timer);
      if(!automatic){wake();if(dir)arm(false)}
      intent=(intent+dir+list.length)%list.length;
      const id=list[intent],art=inventory[id];
      const element=document.createElement('template');
      element.innerHTML=frame(id,'museum'+(++sequence));
      const next=document.importNode(element.content.firstElementChild,true);
      const img=new Image();
      img.src=$('image',next).dataset.href;
      stage.setAttribute('aria-busy','true');
      try{await img.decode()}catch{
        if(ticket===revision){
          stage.setAttribute('aria-busy','false');intent=index;arm(false);
          setTip('Не удалось загрузить работу. Выберите другую картину.');
        }
        return;
      }
      if(ticket!==revision||!museum.open)return;
      index=intent;
      const old=active(),oldShade=air.style.background;
      $('.receding',stage)?.remove();
      if(old){old.classList.replace('on-view','receding');old.setAttribute('aria-hidden','true')}
      next.classList.add('on-view');
      next.setAttribute('role','img');next.setAttribute('aria-label',art.name);
      stage.append(next);
      position(1,0,0,true);
      const strength=pigments.data[id].strength;
      const tint=pigments.palette[strength.indexOf(Math.max(...strength))].color;
      const direction=dir||1;
      if(old){
        const exit=animate(old,[{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-direction*9}%) scale(.94)`}],460,0,cross);
        if(exit)exit.oncancel=exit.onfinish=()=>old.remove();else old.remove();
      }
      if(oldShade&&!reduced.matches){
        const prev=air.cloneNode();prev.classList.add('past-light');
        $('.past-light')?.remove();air.after(prev);
        const fade=animate(prev,[{opacity:1},{opacity:0}],1040,0,cross);
        fade.oncancel=fade.onfinish=()=>prev.remove();
      }
      air.style.background=`radial-gradient(ellipse at 50% 34%,${tint}4a,${tint}18 45%,transparent 73%),#110d0d`;
      animate(next,[{opacity:0,transform:`translateX(${dir*7}%) scale(1.055)`},
        {opacity:1,transform:'none'}],950,old?180:15,ease);
      counter.textContent=pad(index+1)+'　/　'+pad(list.length);
      caption.href=workPath(id)+(list.length===all.length?'':toQuery({pick:list.join(',')}));
      caption.dataset.art=id;
      $('span',caption).textContent=art.name;
      caption.setAttribute('aria-label','Открыть «'+art.name+'»');
      $('p',plaque).textContent='№ '+pad(id,3)+'　 ·　 '+art.caption;
      for(const effect of plaque.getAnimations())if(!effect.transitionProperty)effect.cancel();
      floatIn(plaque,old?310:160);
      stage.setAttribute('aria-busy','false');
      address();
      arm(auto);
      if(auto&&!navigator.connection?.saveData){
        const ahead=new Image();ahead.src=inventory[list[(index+1)%list.length]].frame.match(/data-href="([^"]+)"/)[1];
      }
    }
    function open(ids,id,push){
      if(!ids.length)return;
      list=ids;index=intent=Math.max(0,list.indexOf(id));
      play.disabled=list.length<2;
      for(const el of $$('[data-tour]'))el.hidden=play.disabled;
      if(!museum.open)show(museum);
      stage.focus({preventScroll:true});
      status.textContent='';
      address(push);
      move();
    }
    for(const trigger of $$('[data-museum]'))trigger.onclick=()=>{
      const key=trigger.dataset.museum;
      const story=etudes.find(e=>e.slug===query.get('story'));
      const series=story?story.pieces.map(x=>String(x[0])):readIds(query.get('order')||query.get('pick'));
      const ids=key==='route'?route:key==='saved'?[...saved]:key==='work'&&series.includes(workId)?series:all;
      open(ids,key==='work'?workId:key==='featured'?$('.slide.active [data-art]')?.dataset.art:ids[0],true);
    };
    for(const b of $$('[data-tour]'))b.onclick=()=>move(+b.dataset.tour);
    play.onclick=()=>{position();arm(!auto);wake()};
    sound.hidden=!window.AudioContext;
    sound.onclick=async()=>{
      if(audio)return soundOff();
      try{
        const track=audio=hallSound();
        await track.start();
        if(track===audio)setPressed(sound,true);
      }catch{soundOff();setTip('Звук недоступен в этом браузере.')}
    };
    zoom.onclick=()=>focusToggle();
    full.hidden=!document.fullscreenEnabled;
    full.onclick=async()=>{
      try{
        if(document.fullscreenElement)await document.exitFullscreen();
        else{await document.documentElement.requestFullscreen();owned=true}
      }catch{setTip('Полноэкранный режим недоступен.')}
    };
    document.addEventListener('fullscreenchange',()=>{
      if(!document.fullscreenElement)owned=false;
      $('span',full).textContent=document.fullscreenElement?'Свернуть':'Во весь экран';
    });
    new ResizeObserver(()=>{if(museum.open)position(scale,tx,ty,true)}).observe(stage);
    museum.addEventListener('focusin',wake);
    museum.addEventListener('pointermove',wake);
    museum.addEventListener('pointerdown',wake);
    museum.addEventListener('keydown',e=>{
      wake();
      if(e.altKey||e.ctrlKey||e.metaKey)return;
      const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
      if(dir&&list.length>1){e.preventDefault();move(dir)}
      if(e.code==='Space'&&e.target===stage){e.preventDefault();play.click()}
      if(e.key==='+'||e.key==='='||e.key==='-'){e.preventDefault();arm(false);position(scale+(e.key==='-'?-.5:.5),tx,ty)}
      if(e.key==='0'||e.key==='Escape'&&scale>1){e.preventDefault();position()}
    });
    stage.onwheel=e=>{e.preventDefault();focusAt(scale-e.deltaY*.0025,e.clientX,e.clientY,true) };
    const span=()=>{const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)||1};
    stage.onpointerdown=e=>{
      if(e.button)return;
      stage.setPointerCapture(e.pointerId);
      points.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(points.size===1)anchor={x:e.clientX,y:e.clientY,tx,ty};
      if(points.size===2)anchor={pinch:span(),scale};
    };
    stage.onpointermove=e=>{
      if(!points.has(e.pointerId)||!anchor)return;
      points.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(points.size===2&&anchor.pinch){
        const [a,b]=points.values();
        focusAt(anchor.scale*span()/anchor.pinch,(a.x+b.x)/2,(a.y+b.y)/2,true);
      }else if(!anchor.pinch&&scale>1)position(scale,anchor.tx+e.clientX-anchor.x,anchor.ty+e.clientY-anchor.y,true);
    };
    stage.onpointerup=e=>{
      points.delete(e.pointerId);
      if(!anchor)return;
      const {x,y,pinch}=anchor;anchor=null;
      if(pinch)return;
      const dx=e.clientX-x,dy=e.clientY-y;
      if(scale===1&&list.length>1&&Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.3)move(dx>0?-1:1);
      else if(Math.hypot(dx,dy)<8){
        if(lastTap&&performance.now()-lastTap<340){focusToggle(e);lastTap=0}
        else lastTap=performance.now();
      }
    };
    stage.onpointercancel=()=>{anchor=null;points.clear()};
    function stop(){arm(false);soundOff();clearTimeout(idle)}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    addEventListener('pagehide',stop);
    museum.addEventListener('close',()=>{
      if(museum.open)return;
      stop();revision++;stage.replaceChildren();anchor=null;lastTap=0;points.clear();
      if(owned&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
      leaveLayer('museum','#museum-');
    });
    function restore(){
      const hit=/^#museum-(\d{3})$/.exec(location.hash);
      const id=hit&&String(+hit[1]);
      if(id&&items.has(id)){
        if(museum.open&&list[index]===id)return;
        const base=workId?readIds(query.get('order')||query.get('pick')):route;
        const ids=layerState('museum')?.ids||base;
        open(ids?.includes(id)?ids:all,id,false);
      }else if(museum.open)museum.close();
    }
    addEventListener('hashchange',restore);restore();
  }

function setupRoomPhoto({room,wall,pair,guide,width,layout,reset}){
    const board=$('.photo-wall'),image=$('img',board),input=$('#room-file'),load=$('#load-room');
    const gauge=$('.gauge'),clearBtn=$('#clear-room'),save=$('#save-room');
    const initial=guide.textContent;
    let active=false,revision=0,source='',left=.055,right=.945,y=.84,originalWidth=320;
    const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
    function bounds(){
      const w=wall.clientWidth,h=wall.clientHeight;
      const scale=Math.min(w/image.naturalWidth,h/image.naturalHeight);
      const iw=scale*image.naturalWidth,ih=scale*image.naturalHeight;
      const x=(w-iw)/2,top=(h-ih)/2;
      Object.assign(board.style,{width:iw+'px',height:ih+'px',left:x+'px',top:top+'px'});
      Object.assign(gauge.style,{left:left*100+'%',width:(right-left)*100+'%',top:y*100+'%'});
      $('span',gauge).textContent=width.value+' см';
      return {left:x,top,w:iw,h:ih,unit:iw*(right-left)/Number(width.value)};
    }
    function controls(){
      room.classList.toggle('own',active);
      board.hidden=clearBtn.hidden=save.hidden=!active;
      $('#share-wall').hidden=$('.swatches',room).hidden=active;
      $('.width-slider label').textContent=active?'Между метками':'Ширина стены';
      $('span',load).textContent=active?'Другое фото':'Своя комната';
      guide.textContent=active?'Расставьте метки по ширине стены и задайте это расстояние в сантиметрах. Переместите рамы. Фото остаётся на устройстве.':initial;
    }
    function clear(){
      revision++;
      if(source)URL.revokeObjectURL(source);
      image.removeAttribute('src');source='';
      if(active){
        width.min=width.dataset.min||160;width.max=600;width.value=originalWidth;
      }
      active=false;controls();
    }
    function place(i,x,nextY){
      if(i)right=clamp(x,left+.14,.99);
      else left=clamp(x,.01,right-.14);
      y=clamp(nextY,.08,.92);
      layout();
    }
    for(const marker of $$('[data-marker]')){
      const i=+marker.dataset.marker;
      marker.onpointerdown=e=>{
        if(e.isPrimary&&!e.button)marker.setPointerCapture(e.pointerId);
      };
      marker.onpointermove=e=>{
        if(!marker.hasPointerCapture(e.pointerId))return;
        const r=board.getBoundingClientRect();
        place(i,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
      };
      marker.onkeydown=e=>{
        if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
        e.preventDefault();
        place(i,(i?right:left)+.01*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),
          y+.01*((e.key==='ArrowDown')-(e.key==='ArrowUp')));
      };
    }
    load.onclick=()=>input.click();
    clearBtn.onclick=()=>{clear();reset()};
    input.onchange=async()=>{
      const file=input.files[0];input.value='';
      if(!file)return;
      const ticket=++revision;
      const url=URL.createObjectURL(file),img=new Image();
      try{
        if(!/^image\/(jpeg|png|webp|avif|heic|heif)$/.test(file.type))throw Error('format');
        img.src=url;await img.decode();
        if(ticket!==revision||!room.open){URL.revokeObjectURL(url);return}
        if(!active)originalWidth=width.value;
        image.src=url;
        if(source)URL.revokeObjectURL(source);
        source=url;
        left=.055;right=.945;y=.84;
        width.min=40;width.max=1000;
        active=true;controls();reset();
        animate(image,[{opacity:.3},{opacity:1}],640);
      }catch{
        URL.revokeObjectURL(url);
        if(ticket===revision)guide.textContent='Не удалось открыть фото. Выберите JPEG, PNG или WebP.';
      }
    };
    image.onload=()=>{if(active)layout()};
    save.onclick=async()=>{
      if(!active||save.disabled)return;
      const ticket=revision;
      save.disabled=true;
      try{
        const r=image.getBoundingClientRect();
        const scale=Math.min(1,2560/Math.max(image.naturalWidth,image.naturalHeight));
        const surface=makeCanvas(Math.round(image.naturalWidth*scale),Math.round(image.naturalHeight*scale));
        const ctx=surface.getContext('2d');
        const ratio=surface.width/r.width;
        ctx.drawImage(image,0,0,surface.width,surface.height);
        const shots=[...pair.children].map(node=>({id:node.dataset.art,box:node.getBoundingClientRect(),svg:$('svg',node)}));
        for(const {id,box,svg} of shots){
          const w=ratio*box.width,h=ratio*box.height;
          const frame=await printableFrame(svg,id,w,h);
          if(ticket!==revision)return;
          ctx.shadowColor='#20140877';ctx.shadowBlur=Math.max(h*.039,1);
          ctx.shadowOffsetY=h*.035;ctx.shadowOffsetX=w*.012;
          ctx.drawImage(frame,(box.left-r.left)*ratio,(box.top-r.top)*ratio,w,h);
        }
        const blob=await new Promise(resolve=>surface.toBlob(resolve,'image/png'));
        if(!blob)throw Error('encode');
        if(ticket!==revision)return;
        const link=document.createElement('a');
        link.href=URL.createObjectURL(blob);
        link.download='Shops-Art-'+shots.map(s=>pad(s.id,3)).join('-')+'.png';
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),30000);
        guide.textContent='Изображение подготовлено для сохранения. Фото комнаты остаётся на устройстве.';
      }catch{
        if(ticket===revision)guide.textContent='Не удалось сохранить изображение. Проверьте загрузку картин и попробуйте ещё раз.';
      }finally{save.disabled=false}
    };
    return {get active(){return active},clear,bounds};
  }

  function makeCanvas(w,h){
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    return canvas;
  }
  async function printableFrame(svg,id,width,height){
    // Use the same camera corners and hand-traced path as the SVG preview.
    if(location.protocol==='file:'&&!window.localFrameSources){
      await new Promise((ok,fail)=>{
        const local=document.createElement('script');
        local.onload=ok;local.onerror=fail;local.src='offline.js';
        document.head.append(local);
      });
    }
    const original=new Image();
    original.src=window.localFrameSources?.[id]||$('image',svg).dataset.href;
    await original.decode();
    const vb=svg.viewBox.baseVal,W=original.naturalWidth,H=original.naturalHeight;
    const src=makeCanvas(W,H).getContext('2d');
    src.scale(W/vb.width,H/vb.height);
    src.clip(new Path2D($('clipPath path',svg).getAttribute('d')));
    src.drawImage(original,0,0,vb.width,vb.height);
    const pixels=src.getImageData(0,0,W,H).data;
    const ratio=Math.min(2,1500/Math.max(width,height));
    const w=Math.max(1,Math.round(width*ratio)),h=Math.max(1,Math.round(height*ratio));
    const out=makeCanvas(w,h),ctx=out.getContext('2d'),buf=ctx.createImageData(w,h);
    const [x0,y0,x1,y1,x2,y2,x3,y3]=svg.dataset.corners.split(',').map((v,i)=>+v*(i%2?H/vb.height:W/vb.width));
    const dx=x0-x1+x2-x3,dy=y0-y1+y2-y3;
    const det=(x1-x2)*(y3-y2)-(x3-x2)*(y1-y2);
    const p=(dx*(y3-y2)-dy*(x3-x2))/det,q=(dy*(x1-x2)-dx*(y1-y2))/det;
    const ax=x1*(1+p)-x0,ay=y1*(1+p)-y0,bx=x3*(1+q)-x0,by=y3*(1+q)-y0;
    for(let j=0;j<h;j++){
      const v=(j+.5)/h;
      for(let i=0;i<w;i++){
        const u=(i+.5)/w,z=1+p*u+q*v;
        const x=(x0+ax*u+bx*v)/z-.5,y=(y0+ay*u+by*v)/z-.5;
        if(x<0||x>=W-1||y<0||y>=H-1)continue;
        const a=Math.floor(x),b=Math.floor(y),t=x-a,s=y-b,base=4*(b*W+a);
        for(let c=0;c<4;c++){
          const k=base+c,l=k+4*W;
          buf.data[4*(j*w+i)+c]=(1-s)*((1-t)*pixels[k]+t*pixels[k+4])+s*((1-t)*pixels[l]+t*pixels[l+4]);
        }
      }
    }
    ctx.putImageData(buf,0,0);
    return out;
  }

function setupLight(){
    const hover=matchMedia('(hover:hover) and (pointer:fine)');
    const hint=document.createElement('span');
    hint.className='action-hint';
    hint.setAttribute('aria-hidden','true');
    document.body.append(hint);
    let frameId=0,last=null;
    const hide=()=>{hint.classList.remove('lit');last=null};
    function position(){
      frameId=0;
      if(!last)return;
      const {x,y,label}=last;
      if(hint.textContent!==label)hint.textContent=label;
      const left=x+hint.offsetWidth+28>innerWidth?x-18-hint.offsetWidth:x+18;
      hint.style.transform=`translate3d(${left}px,${Math.min(y+20,innerHeight-57)}px,0)`;
      hint.classList.add('lit');
    }
    function indicate(e){
      if(!hover.matches||e.pointerType!=='mouse'||reduced.matches)return;
      const target=e.target.closest('.hero-art,.stage,.photo-belt button,.reel button,.viewbutton,.solo-art,.kin-grid a,.next-work,.interlude,.works.list .tile a');
      if(!target||target.closest('.stage .circle'))return hide();
      const host=target.closest('dialog')||document.body;
      if(hint.parentElement!==host)host.append(hint);
      const label=target.matches('.hero-art,.stage,.viewbutton')?'Рассмотреть':
        target.matches('button')?'Листать':'Открыть';
      last={x:e.clientX,y:e.clientY,label};
      if(!frameId)frameId=requestAnimationFrame(position);
    }
    document.addEventListener('pointermove',indicate,{passive:true});
    for(const evt of ['scroll','pointerdown','keydown','close','pointercancel'])document.addEventListener(evt,hide,true);
    document.addEventListener('pointerout',e=>{if(!e.relatedTarget)hide()});
    const ns='http://www.w3.org/2000/svg';
    let sweepNo=0;
    function shine(svg){
      if(reduced.matches||!svg||svg.querySelector('.glint'))return;
      const defs=$('defs',svg),path=$('clipPath path',svg);
      if(!defs||!path)return;
      const grad=document.createElementNS(ns,'linearGradient');
      grad.id='shine-'+(++sweepNo);
      for(const [offset,alpha] of [[0,0],[.5,.84],[1,0]]){
        const stop=document.createElementNS(ns,'stop');
        stop.setAttribute('offset',offset);stop.setAttribute('stop-color','#fff1b7');stop.setAttribute('stop-opacity',alpha);
        grad.append(stop);
      }
      grad.setAttribute('y1','0');grad.setAttribute('y2','.18');
      defs.append(grad);
      const rim=path.cloneNode(false);
      rim.classList.add('glint');
      rim.setAttribute('fill','none');
      rim.setAttribute('stroke','url(#'+grad.id+')');
      rim.setAttribute('stroke-width',svg.viewBox.baseVal.width*.024);
      rim.setAttribute('clip-path',$('image',svg).getAttribute('clip-path'));
      svg.append(rim);
      const start=performance.now();
      function tick(now){
        const t=(now-start)/1130,x=t*1.72-.56;
        if(t>=1||!svg.isConnected||reduced.matches){grad.remove();rim.remove();return}
        grad.setAttribute('x1',x);grad.setAttribute('x2',x+.31);
        requestAnimationFrame(tick);
      }
      tick(start);
    }
    document.addEventListener('pointerover',e=>{
      const target=e.target.closest('.hero-art,.plinth,.scene,.kin-mount');
      if(target&&!target.contains(e.relatedTarget)&&hover.matches)shine($('.framed',target));
    });
    const hero=$('.hero');
    if(!hero)return;
    const slides=$$('.slide');
    function lighting(){
      const current=$('.slide.active');
      const name=$('.display em',current);
      if(!reduced.matches){
        animate(name,[{letterSpacing:'-.015em'},{letterSpacing:'-.053em'}],1000,190);
        const stamp=current.dataset.index;
        setTimeout(()=>{if(current.classList.contains('active')&&!hero.classList.contains('away')&&current.dataset.index===stamp)shine($('.lit-frame svg',current))},720);
      }
    }
    const observer=new MutationObserver(lighting);
    for(const slide of slides)observer.observe(slide,{attributeFilter:['aria-hidden']});
    if(!location.hash)lighting();

    // An explicitly chosen trip from the opening room follows the same frame.
    // The animation belongs to this click only. User input cancels it immediately.
    const introduction=$$('.section-lead,.filterbar,.finder',$('#catalog'));
    let transfer=null;
    function release(){
      if(!transfer)return;
      transfer.src.classList.remove('in-transit');transfer.dest.classList.remove('in-transit');
      hero.style.removeProperty('--exit');
      for(const row of introduction)row.style.removeProperty('opacity');
      transfer.el.remove();transfer=null;
    }
    function glide(){
      if(!transfer)return;
      const {src,dest,el,origin,target,y0,y1}=transfer;
      const t=(scrollY-y0)/(y1-y0);
      if(t>=1||t<0||reduced.matches||dest.closest('.tile').hidden||!src.closest('.active'))return release();
      const arc=Math.sin(t*Math.PI),k=t*t*(3-2*t);
      const w=(origin.width+(target.width-origin.width)*k)*(1-arc*.26);
      const cx=origin.x+origin.width/2+(target.x+target.width/2-origin.x-origin.width/2)*k;
      const cy=origin.y+origin.height/2+(target.y+target.height/2-origin.y-origin.height/2)*k-arc*innerHeight*.14;
      hero.style.setProperty('--exit',1-Math.min(1,t*3));
      for(const [i,row] of introduction.entries())row.style.opacity=Math.max(0,Math.min(1,(t-.73-i*.045)*5.7));
      el.style.transform=`translate3d(${cx-origin.width/2}px,${cy-origin.height/2}px,0) scale(${w/origin.width})`;
    }
    function begin(){
      if(transfer||reduced.matches||scrollY>hero.offsetHeight*.24||$('.works.list')||$('dialog[open]'))return;
      const src=$('.slide.active .lit-frame'),id=src.closest('[data-art]').dataset.art;
      const dest=$('.tile[data-id="'+id+'"]:not([hidden]) .hang');
      if(!dest)return;
      const origin=src.getBoundingClientRect(),r=dest.parentElement.getBoundingClientRect();
      let y1=$('#catalog').getBoundingClientRect().top+scrollY;
      if(r.top+scrollY-y1>innerHeight*1.35)return;
      if(r.top+scrollY-y1>innerHeight*.72)y1=r.top+scrollY-Math.max(58,(innerHeight-r.height)*.48);
      const target={width:dest.offsetWidth,height:dest.offsetHeight,x:r.x+(r.width-dest.offsetWidth)/2,
        y:r.top+scrollY-y1+(r.height-dest.offsetHeight)/2};
      const el=src.cloneNode(true);
      $('.glint',el)?.remove();
      $('linearGradient',el)?.remove();
      $('clipPath',el).id='carry-cut';
      $('image',el).setAttribute('clip-path','url(#carry-cut)');
      el.className='carried-frame';el.setAttribute('aria-hidden','true');
      Object.assign(el.style,{width:origin.width+'px',height:origin.height+'px'});
      document.body.append(el);
      window.exhibitMotion.align($('svg',el),origin.width,origin.height);
      transfer={src,dest,el,origin,target,y0:scrollY,y1};
      const photo=$('image',dest);
      if(!photo.hasAttribute('href'))photo.setAttribute('href',photo.dataset.href);
      glide();
      src.classList.add('in-transit');dest.classList.add('in-transit');
      return y1;
    }
    function enter(e){
      if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.defaultPrevented)return;
      const y=begin();
      if(!y)return;
      e.preventDefault();
      try{history.pushState(history.state,'','#catalog')}catch{}
      const trip=transfer,start=performance.now(),duration=1020;
      function step(now){
        if(trip!==transfer)return;
        const t=Math.max(0,Math.min(1,(now-start)/duration));
        const progress=t*t*t*(t*(t*6-15)+10);
        window.scrollTo({top:trip.y0+(y-trip.y0)*progress,behavior:'instant'});
        if(t===1)return release();
        glide();
        if(transfer===trip)requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    for(const link of $$('.explore,header a[href="#catalog"]'))link.addEventListener('click',enter);
    for(const evt of ['resize','wheel','pagehide','popstate','touchstart','pointerdown','keydown'])addEventListener(evt,release,{passive:true});
    $('.works').addEventListener('rehang',release);
    const signature=$('.signature');
    const ink=document.createElementNS(ns,'svg');
    ink.setAttribute('viewBox','0 0 1000 300');
    ink.setAttribute('aria-hidden','true');ink.classList.add('gold-oval');
    for(const angle of [-7,-4]){
      const oval=document.createElementNS(ns,'ellipse');
      for(const [k,v] of Object.entries({cx:500,cy:150,rx:472,ry:118,transform:'rotate('+angle+' 500 150)',pathLength:1}))oval.setAttribute(k,v);
      ink.append(oval);
    }
    signature.before(ink);
    function finish(){
      const box=$('.horizon').getBoundingClientRect();
      const progress=reduced.matches?1:Math.min(1,Math.max(0,(innerHeight-box.top)/box.height));
      ink.style.setProperty('--draw',Math.max(0,1.22-progress*1.32));
      $('.encore').style.opacity=Math.min(1,Math.max(0,(progress-.42)*2.1));
    }
    addEventListener('scroll',finish,{passive:true});
    addEventListener('resize',finish);finish();
  }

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
    savedTools();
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
  setupShare();
  setupScale();
  if(workId){followRoute();detailExtras()}
  else setupExhibits();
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
  const phoneLink=$('.facts [data-phone]'),letterLink=$('.facts [data-email]');
  if(hasTel&&phoneLink)phoneLink.textContent='Позвонить';
  if(hasEmail&&letterLink){
    letterLink.textContent='Написать';
    letterLink.href=mailto+'?subject='+encodeURIComponent('Shops Art · № '+pad(workId,3))+
      '&body='+encodeURIComponent('Здравствуйте! Меня интересует картина «'+inventory[workId].name+'» (№ '+pad(workId,3)+'). Подскажите, пожалуйста, доступна ли она и какова цена?\n\n'+publicLink(workPath(workId)));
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
    if(choices.length)message.value+='\n\n'+publicLink(choices.length===1?workPath(choices[0]):selection(choices));
    $('.directions').textContent=hasEmail&&hasTel?'Уточните детали по телефону или нажмите на адрес почты, чтобы открыть письмо с этим текстом.':
      hasEmail?'Нажмите на адрес почты, чтобы открыть письмо с этим текстом.':hasTel?'Позвоните по номеру ниже или скопируйте запрос для сообщения продавцу.':
      'Скопируйте запрос для продавца. Контакты пока не указаны. Сайт ничего не отправляет.';
    updateDraft();show($('#inquiry'));
  }
  for(const btn of $$('[data-inquire]'))btn.onclick=()=>{
    const choice=btn.dataset.inquire;
    const ids=choice==='route'?route:choice==='wall'?compared:choice==='saved'||!choice?[...saved]:[choice];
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
    },{rootMargin:'680px 0px'});
    for(const node of $$('.plinth,img[data-full]:not(.wash img)'))nearby.observe(node);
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
    const state=readCatalog();
    if(history.state?.pick)pick=history.state.pick;
    Object.assign(state,history.state?.gallery||{});
    search.value=state.query;sort.value=state.sort;stock.value=state.status;
    const describe=setupPalette(state,cards,render);
    function remember(){
      const data={...history.state,gallery:state,pick};
      const hash=location.hash||((queryFor(state)&&!$('#exhibit').open)?'#catalog':'');
      try{history.replaceState(data,'',location.pathname+queryFor(state)+hash)}
      catch{try{history.replaceState(data,'')}catch{}}
    }
    function render(effects=false,keepLimit=false){
      if(!keepLimit)state.limit=pageSize;

      const old = new Map();
      const changingView=works.classList.contains('list')!==(state.layout==='list');
      if(effects&&!reduced.matches){
        for(const el of cards)if(!el.hidden){
          old.set(el,$('.hang',el).getBoundingClientRect());
        }
      }
      for(const card of cards){
        for(const node of [card,$('.plinth',card),$('.caption',card),$('.heart-btn',card)]){
          for(const effect of node.getAnimations())if(!effect.transitionProperty)effect.cancel();
        }
      }
      const matches=cards.filter(card=>fits(card.dataset,state));
      const hue=hueIndex(state.color);
      if(!pick.length&&hue>=0)matches.sort((a,b)=>pigments.data[b.dataset.id].strength[hue]-pigments.data[a.dataset.id].strength[hue]);
      if(pick.length)matches.sort((a,b)=>pick.indexOf(a.dataset.id)-pick.indexOf(b.dataset.id));
      if(state.sort==='name')matches.sort((a,b)=>$('h3',a).textContent.localeCompare($('h3',b).textContent,'ru'));
      if(['asc','desc'].includes(state.sort))matches.sort((a,b)=>{
        const x=+a.dataset.price,y=+b.dataset.price;
        if(!x||!y)return Number(!!y)-Number(!!x);
        return (x-y)*(state.sort==='asc'?1:-1);
      });
      const visible=matches.slice(0,pick.length?matches.length:state.limit);
      for(const card of cards)card.hidden=!visible.includes(card);
      visible.forEach((card,i)=>{
        const aspect=parseFloat($('.hang',card).style.getPropertyValue('--ratio'));
        card.dataset.shape=aspect>1.5?'panorama':aspect>1?'landscape':'portrait';
        card.dataset.pos=i%3;
        card.dataset.row=Math.floor(i/3)%4;
        const trailingSingle=i===visible.length-1 && [1,3].includes(i%5);
        card.dataset.small=trailingSingle?0:i%5;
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
      decorateCatalog(state,matches,visible,works,render);
      describe();
      works.classList.toggle('list',state.layout==='list');
      for(const b of genres)setPressed(b,b.dataset.genreFilter===state.genre);
      for(const b of modes)setPressed(b,b.dataset.layout===state.layout);
      $('#total').textContent=matches.length;
      works.dispatchEvent(new Event('rehang'));
      $('.no-results').hidden=!!matches.length;
      more.hidden=matches.length<=visible.length;
      $('span',more).textContent=Math.min(pageSize,matches.length-visible.length);
      if(effects&&!reduced.matches){
        // Follow the centre of each actual frame, including a change of layout.
        const boxes=visible.map(el=>$('.hang',el).getBoundingClientRect());
        visible.forEach((card,i)=>{
          const current=boxes[i],last=old.get(card);
          if(current.top>innerHeight+65||current.bottom<0)return;
          if(last&&current.width&&last.width&&Math.abs(last.top-current.top)<innerHeight){
            const dx=last.x-current.x+(last.width-current.width)/2;
            const dy=last.y-current.y+(last.height-current.height)/2;
            const ratio=last.width/current.width;
            if(Math.abs(dx)+Math.abs(dy)<.5&&Math.abs(1-ratio)<.005)return;
            animate($('.plinth',card),[
              {transform:`translate(${dx}px,${dy}px) scale(${ratio})`},
              {transform:'none'}],580);
            if(changingView&&state.layout==='list'){
              animate(card,[{borderColor:'transparent'},{borderColor:'var(--rule)'}],340,235);
            }
            for(const node of [$('.caption',card),$('.heart-btn',card)]){
              animate(node,[{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],350,changingView?264:135);
            }
          }else floatIn(card,Math.min(156,i*36));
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
      Object.assign(state,numberFilters(new URLSearchParams()),{color:''});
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
      if(!history.state?.gallery||history.state?.layer)return;
      pick=history.state.pick||[];
      Object.assign(state,history.state.gallery);
      search.value=state.query;sort.value=state.sort;stock.value=state.status;render(false,true);
    });
    render(false,true);
    if(pick.length){
      for(const [i,el] of $$('.tile:not([hidden]) .mount').slice(0,6).entries()){
        animate(el,[{opacity:0,translate:'0 -28px',scale:'.93'},{opacity:1,translate:'0 0',scale:'1'}],900,130+i*106);
      }
    }
  }
  if($('.works'))catalog();


  function album(){
    const stage=$('.stage');
    const choices=$$('[data-photo]');
    const dialog=$('#zoom');
    const space=$('.zoom-space');
    const title=$('.facts h1').textContent;
    let pos=0, intent=0, scale=1, x=0, y=0, revision=0, panning=null;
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
    const indexOf=n=>(n+choices.length)%choices.length;
    const rectTransform=(from,to)=>`translate(${from.x-to.x+(from.width-to.width)/2}px,${from.y-to.y+(from.height-to.height)/2}px) scale(${from.width/to.width})`;
    function adjust(s=1,px=0,py=0,instant=false,point=null){
      const plate=$('.plate',space);
      if(!plate)return;
      $('.retiring',space)?.remove();
      const previous=!instant&&plate.getBoundingClientRect();
      const next=Math.max(1,Math.min(4,s));
      if(next!==scale){
        const bounds=space.getBoundingClientRect();
        const cx=px?px-bounds.x-bounds.width/2:0,cy=py?py-bounds.y-bounds.height/2:0;
        x=cx+(x-cx)*next/scale;
        y=cy+(y-cy)*next/scale;
      }
      scale=next;
      // Render at the requested size. Only the short interpolation uses a
      // scaled layer, so a held zoom samples the original photograph again.
      plate.style.setProperty('--magnification',scale);
      for(const effect of plate.getAnimations())effect.cancel();
      if(point){
        x=(.5-point[0]/100)*plate.offsetWidth;
        y=(.5-point[1]/100)*plate.offsetHeight;
      }
      x=clamp(x,Math.max(0,(plate.offsetWidth-space.clientWidth)/2));
      y=clamp(y,Math.max(0,(plate.offsetHeight-space.clientHeight)/2));
      if(scale===1){x=y=0}
      const destination=`translate(${x}px,${y}px)`;
      if(!instant){
        plate.style.transform='none';
        const start=rectTransform(previous,plate.getBoundingClientRect());
        animate(plate,[{transform:start},{transform:destination}],315);
      }
      plate.style.transform=destination;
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
    // Hold the outgoing image at its actual position until the next is
    // decoded. Limit rapid reversals to two visible photographs at a time.
    function hold(container){
      if(reduced.matches)return;
      $('.retiring',container)?.remove();
      const old=$('.plate',container);
      if(!old)return;
      const copy=document.createElement('span');
      copy.className='retiring';
      copy.setAttribute('aria-hidden','true');
      const box=old.getBoundingClientRect(),bounds=container.getBoundingClientRect();
      copy.style.cssText=old.style.cssText;
      Object.assign(copy.style,{width:box.width+'px',height:box.height+'px',
        left:box.left-bounds.left+'px',top:box.top-bounds.top+'px',transform:'none'});
      copy.style.setProperty('--previous',`url("${$('img',old).getAttribute('src')}")`);
      return copy;
    }
    function exchange(container,next,previous,dir){
      if(!previous)return;
      container.append(previous);
      // Both masks share a screen coordinate, even when changing from a
      // zoomed portrait to a landscape. The photographs never double up.
      const bounds=container.getBoundingClientRect();
      const old=previous.getBoundingClientRect(),fresh=next.getBoundingClientRect();
      const min=Math.max(bounds.left,Math.min(old.left,fresh.left))-32;
      const max=Math.min(bounds.right,Math.max(old.right,fresh.right))+32;
      const edges=dir>0?[min,max]:[max,min];
      const reveal=(box,keepLeft)=>edges.map(edge=>({clipPath:keepLeft?
        `inset(-50px ${box.right-edge-.5}px -50px -50px)`:
        `inset(-50px -50px -50px ${edge-box.left-.5}px)`}));
      const leave=animate(previous,reveal(old,dir<0),510,0,cross);
      leave.onfinish=leave.oncancel=()=>previous.remove();
      animate(next,reveal(fresh,dir>0),510,0,cross);
    }
    async function choose(index,dir=Math.sign(index-pos)){
      const ticket=++revision;
      intent=indexOf(index);
      if(intent===pos)return true;
      const next=makePlate(intent);
      try{await $('img',next).decode()}catch{
        if(ticket===revision){
          intent=pos;
          const note='Не удалось загрузить фото. Попробуйте ещё раз.';
          if(dialog.open)$('.zoom-head span').textContent=note;
          else notify(note);
        }
        return;
      }
      if(ticket!==revision)return;
      const viewer=dialog.open;
      const container=viewer?space:stage;
      const previous=hold(container);
      pos=intent;
      choices.forEach((b,i)=>setPressed(b,pos===i));
      const belt=$('.photo-belt');
      const b=choices[pos];
      if(belt.scrollWidth>belt.clientWidth){
        const left=b.getBoundingClientRect().left-belt.getBoundingClientRect().left+belt.scrollLeft-(belt.clientWidth-b.clientWidth)/2;
        belt.scrollTo({left,behavior:reduced.matches?'instant':'smooth'});
      }
      const label=$('.album-label span');
      label.textContent=b.dataset.label;
      $('.album-label span+span').textContent=pad(pos+1)+' / '+pad(choices.length);
      animate(label,[{opacity:.4,translate:`${dir*7}px 0`},{opacity:1,translate:'0 0'}],320);
      $('.plate',stage).replaceWith(next);
      exchange(container,viewer?syncViewer():next,previous,dir);
      return true;
    }
    const inspect=setupInspection({stage,space,dialog,adjust,choose,current:()=>pos});
    const step=dir=>{if(!inspect.step(dir))choose(intent+dir,dir)};
    const warm=i=>{
      if(navigator.connection?.saveData)return;
      const img=new Image();
      img.src=choices[indexOf(i)].dataset.src;
      img.decode().catch(()=>{});
    };
    for(const b of choices){
      b.onclick=()=>choose(+b.dataset.photo);
      b.onpointerenter=()=>warm(+b.dataset.photo);
    }
    for(const b of $$('[data-gallery-step],[data-photo-step]')){
      const dir=+(b.dataset.galleryStep||b.dataset.photoStep);
      b.onclick=()=>step(dir);
      b.onpointerenter=()=>warm(intent+dir);
    }
    swipe(stage,step);
    stage.addEventListener('click',()=>{
      if(dialog.open)return;
      $('.retiring',stage)?.remove();
      for(const effect of $('.plate',stage).getAnimations())effect.cancel();
      const origin=$('.plate',stage).getBoundingClientRect();
      show(dialog);
      const plate=syncViewer();
      animate(plate,[{transform:rectTransform(origin,plate.getBoundingClientRect())},{transform:'none'}],510,0,cross);
    });
    dialog.addEventListener('return-to-album',()=>{
      const plate=$('.plate',space);
      if(!plate)return;
      $('.retiring',space)?.remove();
      const current=plate.getBoundingClientRect(),dest=$('.plate',stage).getBoundingClientRect();
      for(const effect of plate.getAnimations())effect.cancel();
      plate.style.transform='none';
      const box=plate.getBoundingClientRect();
      animate(plate,[{transform:rectTransform(current,box)},{transform:rectTransform(dest,box)}],375,0,cross);
    });
    for(const b of $$('[data-zoom]'))b.onclick=()=>adjust(+b.dataset.zoom?scale+.5*Number(b.dataset.zoom):1);
    document.addEventListener('keydown',e=>{
      if(($('dialog[open]')&&!dialog.open)||e.target.matches('input,textarea,select')||e.ctrlKey||e.altKey||e.metaKey)return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();step(e.key==='ArrowRight'?1:-1);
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
      const {sx,sy,pinch,afterPinch}=panning;
      panning=null;
      if(pinch){
        if(pointers.size===1){
          const [finger]=pointers.values();
          panning={x,y,sx:finger.x,sy:finger.y,afterPinch:true};
        }
        return;
      }
      if(afterPinch)return;
      const dx=e.clientX-sx,dy=e.clientY-sy;
      if(scale===1&&Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.3)step(dx<0?1:-1);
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
  setupMuseum();
  setupLight();
})();
