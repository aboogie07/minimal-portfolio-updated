(function(){
const {s,apply,save,reset}=MQ, $=id=>document.getElementById(id);
const ic=(d)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
/* ---- Edit your links here. Replace href values; swap icons by pasting your own <svg> paths. ---- */
const LINKS=[
 {l:'Telegram',h:'https://t.me/NotMannequiN',i:'<path d="M21 3 3 10.5l6 2.5 2.5 6L14 15l5 4z"/><path d="m9 13 12-10"/>'},
 {l:'Bluesky',h:'https://bsky.app/',i:'<path d="M12 11C10.5 8 7 4.5 4 4.5c-1 0-1 1.5-.5 4 .5 2.5 2 4 4.5 4.3-2.5.4-3.5 2-2.5 3.7 1.7 2.5 4.5.5 6.5-3 2 3.5 4.8 5.5 6.5 3 1-1.7 0-3.3-2.5-3.7 2.5-.3 4-1.8 4.5-4.3.5-2.5.5-4-.5-4-3 0-6.5 3.5-8 6.500z"/>'},
 {l:'Discord',h:'https://discord.com/users/',i:'<path d="M8 7.500c2.5-1 5.5-1 8 0 1.5 2.5 2.5 5.5 2.8 8.5-1 .8-2.2 1.3-3.5 1.600l-.8-1.600m-6.5 0-.8 1.600C6 17.3 4.8 16.8 3.8 16c.3-3 1.3-6 2.8-8.5"/><circle cx="9.5" cy="12.5" r="1"/><circle cx="14.5" cy="12.5" r="1"/>'},
 {l:'YouTube',h:'https://youtube.com/',i:'<rect x="3" y="6" width="18" height="12" rx="3"/><path d="m10 9.5 5 2.5-5 2.5z"/>'},
 {l:'Email',h:'mailto:you@example.com',i:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'},
 {l:'About',h:'#',i:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h0"/>'},
 {l:'GitHub',h:'https://github.com/NotMannequiN',i:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.500c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.500a13 13 0 0 0-8 0C6 2 5 2 5 2c-.3 1.1-.3 2.3 0 3.500A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1.1-.9 1.7-.2.6-.2 1.2-.1 1.800v4M9 18c-4.5 2-5-2-7-2"/>'}
];
/* Optional links. Visitors can toggle them in Settings; `on` is the default. */
const EXTRAS=[
 {id:'portfolio',l:'Video portfolio',h:'#',i:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/>'},
 {id:'resume',l:'Résumé',h:'#',i:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'},
 {id:'blog',l:'Blog',h:'#',i:'<path d="M4 20h4L19 9l-4-4L4 16z"/>'}
];
const THEMES=[['auto','System'],['dark','Dark'],['light','Light'],['mocha','Mocha'],['nord','Nord'],['dracula','Dracula'],['gruvbox','Gruvbox'],['solarized','Solarized'],['matrix','Matrix'],['contrast','High contrast'],['custom','Custom']];

const a=(x,c)=>`<li><a href="${x.h}"${/^https?:/.test(x.h)?' target="_blank" rel="noopener"':''}${c?'':` aria-label="${x.l}"`}>${ic(x.i)}<span class="lbl">${x.l}</span></a></li>`;
function render(){
  $('links').innerHTML=LINKS.map(x=>a(x)).join('');
  const on=EXTRAS.filter(x=>s.extras[x.id]??false);
  $('extras').innerHTML=on.map(x=>a(x,1)).join('');
  $('extras-nav').hidden=!(s.extrasOn&&on.length);
  document.body.classList.toggle('no-labels',!s.labels);
}
/* contrast maths (WCAG 2.x) */
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const ratio=(x,y)=>{const[p,q]=[lum(x),lum(y)].sort((m,n)=>n-m);return(p+.05)/(q+.05)};
const hex=c=>{const m=c.match(/\d+/g);return'#'+m.slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join('')};
function checks(){
  const cs=getComputedStyle(document.documentElement);
  const pick=[['Text',cs.getPropertyValue('--fg')],['Accent',cs.getPropertyValue('--accent')]].map(([n,v])=>[n,toHex(v)]);
  $('contrast').innerHTML=pick.map(([n,c])=>{const r=ratio(c,toHex(cs.getPropertyValue('--bg')));return`<li class="${r<4.5?'bad':''}">${n} on background: ${r.toFixed(1)}:1 ${r<4.5?'– below the 4.5:1 minimum, hard to read':'– passes'}</li>`}).join('');
}
function toHex(v){v=v.trim();if(v[0]==='#')return v.length===4?'#'+[...v.slice(1)].map(c=>c+c).join(''):v;return hex(v)}
function sync(){
  $('accent').value=toHex(getComputedStyle(document.documentElement).getPropertyValue('--accent'));
  $('bg').value=s.bg;$('fg').value=s.fg;
  $('custom').hidden=s.theme!=='custom';
  ['font','size','shape'].forEach(k=>$(k).value=s[k]);
  $('labels').checked=s.labels;$('rain-on').checked=s.rain;
  $('rainColor').value=s.rainColor||toHex(getComputedStyle(document.documentElement).getPropertyValue('--accent'));
  $('rainChars').value=s.rainChars;$('rain-opts').classList.toggle('off',!s.rain);
  $('rain-opts').querySelectorAll('input,select,button').forEach(i=>i.disabled=!s.rain);
  RANGES.forEach(([k,,,,u])=>{$(k).value=s[k];$(k).nextElementSibling.textContent=s[k]+u});$('glow').value=s.glow;$('photo-reset').disabled=!s.avatar;$('motion').checked=s.motion;$('extras-on').checked=s.extrasOn;
  $('extras-list').classList.toggle('off',!s.extrasOn);
  $('extras-list').querySelectorAll('input').forEach(i=>{i.disabled=!s.extrasOn;i.checked=!!s.extras[i.name]});
  checks();
}
function change(){apply();render();sync();rainApply();$('saved').textContent=save()?'Saved on this device.':'Could not save: storage is blocked in this browser.'}

$('themes').innerHTML=THEMES.map(([v,n])=>`<label><input type="radio" name="theme" value="${v}"><span class="sw" data-theme="${v==='auto'?'dark':v}"><i></i>${n}</span></label>`).join('');
$('extras-list').innerHTML=EXTRAS.map(x=>`<label class="row">${x.l}<input type="checkbox" name="${x.id}"></label>`).join('');
$('themes').addEventListener('change',e=>{s.theme=e.target.value;change()});
const sel=()=>$('themes').querySelectorAll('input').forEach(i=>i.checked=i.value===s.theme);
$('accent').oninput=e=>{s.accent=e.target.value;change()};
$('accent-reset').onclick=()=>{s.accent=null;change()};
$('bg').oninput=e=>{s.bg=e.target.value;change()};
$('fg').oninput=e=>{s.fg=e.target.value;change()};
['font','size','shape'].forEach(k=>$(k).onchange=e=>{s[k]=e.target.value;change()});
$('labels').onchange=e=>{s.labels=e.target.checked;change()};
$('motion').onchange=e=>{s.motion=e.target.checked;change()};
$('extras-on').onchange=e=>{s.extrasOn=e.target.checked;change()};
$('extras-list').onchange=e=>{s.extras[e.target.name]=e.target.checked;change()};
$('reset').onclick=()=>{reset();apply();render();sel();mount();sync();rainApply();$('saved').textContent='Settings reset.'};
$('open').onclick=()=>{sel();sync();$('settings').showModal()};
$('settings').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
addEventListener('keydown',e=>{if(e.key==='s'&&!e.metaKey&&!e.ctrlKey&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)&&!$('settings').open)$('open').click()});
/* Avatar: uploaded photo > assets/avatar.png > initials placeholder. */
const initials=()=>(document.querySelector('.name').textContent.match(/\b\p{L}/gu)||['?']).slice(0,2).join('').toUpperCase();
function mount(){
  const old=document.querySelector('.avatar');let el;
  const ph=()=>{const d=document.createElement('div');d.className='avatar ph';d.setAttribute('role','img');d.setAttribute('aria-label','Profile photo');d.textContent=initials();if(el.isConnected)el.replaceWith(d);el=d};
  el=document.createElement('img');el.className='avatar';el.alt='Profile photo';el.width=el.height=192;
  el.addEventListener('error',ph);
  el.src=s.avatar||'assets/avatar.png';
  old.replaceWith(el);
}
function loadPhoto(file){
  if(!file||!file.type.startsWith('image/')){$('saved').textContent='Choose an image file (PNG, JPG, WebP).';return}
  const u=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{
    const n=512,m=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=n;
    c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,n,n);
    URL.revokeObjectURL(u);s.avatar=c.toDataURL('image/webp',.85);change();mount();
  };
  im.onerror=()=>{URL.revokeObjectURL(u);$('saved').textContent='That image could not be read. Try a PNG or JPG.'};
  im.src=u;
}
$('photo').onchange=e=>{loadPhoto(e.target.files[0]);e.target.value=''};
$('photo-reset').onclick=()=>{s.avatar=null;change();mount()};
$('glow').onchange=e=>{s.glow=e.target.value;change()};

/* ---- Matrix rain ---- */
const RANGES=[['rainOpacity','Opacity',5,50,'%'],['rainSpeed','Speed',1,10,''],['rainSize','Character size',10,32,'px'],['rainTrail','Trail length',1,10,'']];
$('ranges').innerHTML=RANGES.map(([k,l,lo,hi])=>`<label class="row">${l}<span class="rng"><input type="range" id="${k}" min="${lo}" max="${hi}"><output></output></span></label>`).join('');
RANGES.forEach(([k])=>$(k).oninput=e=>{s[k]=+e.target.value;change()});
$('rain-on').onchange=e=>{s.rain=e.target.checked;change()};
$('rainColor').oninput=e=>{s.rainColor=e.target.value;change()};
$('rainColor-reset').onclick=()=>{s.rainColor=null;change()};
$('rainChars').onchange=e=>{s.rainChars=e.target.value;change()};
const SETS={kana:'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789',bin:'01',hex:'0123456789ABCDEF',latin:'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'};
const cv=$('rain'),cx=cv.getContext('2d');
let drops=[],raf=0,last=0,fs=16,col='#0f0',sig='',rt=0;
const still=()=>s.motion||matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(){cv.width=innerWidth;cv.height=innerHeight;fs=+s.rainSize;drops=Array.from({length:Math.ceil(cv.width/fs)},()=>Math.random()*cv.height/fs)}
function step(){
  const fade=.4/(s.rainTrail*1.5),chars=SETS[s.rainChars]||SETS.kana;
  cx.globalCompositeOperation='destination-out';cx.fillStyle=`rgba(0,0,0,${fade})`;cx.fillRect(0,0,cv.width,cv.height);
  cx.globalCompositeOperation='source-over';cx.fillStyle=col;cx.font=fs+'px ui-monospace,Menlo,Consolas,monospace';
  drops.forEach((y,i)=>{cx.fillText(chars[Math.random()*chars.length|0],i*fs,y*fs);drops[i]=y*fs>cv.height&&Math.random()>.975?0:y+1});
}
function frame(t){raf=requestAnimationFrame(frame);if(t-last<1000/(s.rainSpeed*4+4))return;last=t;step()}
function rainApply(){
  cv.style.opacity=s.rainOpacity/100;cv.hidden=!s.rain;
  col=s.rainColor||getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  const n=[s.rain,col,s.rainSize,s.rainTrail,s.rainSpeed,s.rainChars,s.motion].join();
  if(n===sig)return;sig=n;cancelAnimationFrame(raf);
  if(!s.rain)return;
  fit();if(still()){for(let i=0;i<60;i++)step()}else raf=requestAnimationFrame(frame);
}
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(s.rain){fit();if(still())for(let i=0;i<60;i++)step()}},150)});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden&&s.rain&&!still())raf=requestAnimationFrame(frame)});
apply();render();sel();mount();rainApply();
})();
