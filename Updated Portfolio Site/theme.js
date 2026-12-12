/* Runs in <head> so saved settings apply before first paint (no flash). */
(function(){
  var KEY='mq-settings';
  var D={theme:'auto',accent:null,bg:'#1b1b1b',fg:'#f2f2f2',font:'sans',size:'100',shape:'circle',labels:false,motion:false,glow:'off',rain:false,rainColor:null,rainOpacity:18,rainSpeed:4,rainSize:16,rainTrail:5,rainChars:'kana',avatar:null,extrasOn:false,extras:{}};
  var s;try{s=Object.assign({},D,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){s=Object.assign({},D)}
  var mq=function(q){return matchMedia(q).matches};
  function apply(){
    var r=document.documentElement,t=s.theme;
    if(t==='auto')t=mq('(prefers-contrast: more)')?'contrast':mq('(prefers-color-scheme: light)')?'light':'dark';
    r.dataset.theme=t;r.dataset.font=s.font;r.dataset.shape=s.shape;r.dataset.glow=s.glow;
    r.dataset.motion=s.motion?'reduce':'';
    r.style.setProperty('--scale',s.size/100);
    var set=function(k,v){v?r.style.setProperty(k,v):r.style.removeProperty(k)};
    set('--accent',s.accent);
    set('--bg',t==='custom'?s.bg:null);set('--fg',t==='custom'?s.fg:null);
    document.body&&document.body.classList.toggle('no-labels',!s.labels);
  }
  function save(){try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch(e){return false}}
  window.MQ={s:s,D:D,apply:apply,save:save,reset:function(){Object.keys(s).forEach(function(k){delete s[k]});Object.assign(s,JSON.parse(JSON.stringify(D)));try{localStorage.removeItem(KEY)}catch(e){}}};
  apply();
  matchMedia('(prefers-color-scheme: light)').addEventListener('change',apply);
})();
