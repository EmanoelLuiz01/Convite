(function(){
var ctx,master,timer,on=false,userOff=false,step=0,next=0,bpm=118,sp=60/bpm/4;
var lead=[69,0,72,0,76,0,72,0,74,0,77,0,74,0,72,0,69,0,72,0,76,0,79,0,77,0,76,0,74,0,72,0,67,0,71,0,74,0,71,0,72,0,76,0,72,0,71,0,69,0,72,0,76,0,72,0,71,0,68,0,69,0,0,0];
var bass=[45,45,45,45,41,41,41,41,43,43,43,43,45,45,40,40];
var btn=document.getElementById('snd');
function f(n){return 440*Math.pow(2,(n-69)/12)}
function tone(n,t,d,type,v){var o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f(n);
g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
o.connect(g);g.connect(master);o.start(t);o.stop(t+d+0.02)}
function hat(t){var b=ctx.createBuffer(1,2205,44100),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
var s=ctx.createBufferSource(),g=ctx.createGain(),h=ctx.createBiquadFilter();h.type='highpass';h.frequency.value=6000;g.gain.value=0.25;s.buffer=b;s.connect(h);h.connect(g);g.connect(master);s.start(t)}
function play(i,t){var n=lead[i];if(n)tone(n,t,sp*1.7,'square',0.22);
if(i%4===0)tone(bass[i/4],t,sp*3.5,'triangle',0.5);
if(i%2===1)hat(t)}
function sched(){while(next<ctx.currentTime+0.15){play(step,next);next+=sp;step=(step+1)%64}}
function mk(){if(ctx)return;var AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();master=ctx.createGain();master.gain.value=0.16;master.connect(ctx.destination)}
function begin(){if(on||userOff||!ctx||ctx.state!=='running')return;next=ctx.currentTime+0.05;timer=setInterval(sched,40);on=true;btn.textContent='\uD83D\uDD0A'}
function stop(){clearInterval(timer);on=false;btn.textContent='\uD83D\uDD07'}
function go(){try{mk();var p=ctx.resume();if(p&&p.then)p.then(begin,function(){});else begin()}catch(e){}}
function gesture(e){if(e.target&&e.target.closest&&e.target.closest('#snd'))return;go();['pointerdown','touchstart','keydown','click'].forEach(function(t){document.removeEventListener(t,gesture,true)})}
['pointerdown','touchstart','keydown','click'].forEach(function(t){document.addEventListener(t,gesture,true)});
btn.addEventListener('click',function(){if(on){userOff=true;stop()}else{userOff=false;go()}});
go();
})();
(function(){
var ov=document.getElementById('ov'),nm=document.getElementById('nm'),line=document.getElementById('line'),res=document.getElementById('res');
function open(){ov.classList.add('open');line.style.display='';res.textContent='';nm.value='';setTimeout(function(){nm.focus()},50)}
function close(){ov.classList.remove('open')}
function addTop(name){var x=document.getElementById('extra');var t=function(s){x.appendChild(document.createTextNode(s))};t('convidado@festa:~$ ./confirmar_presenca.sh');x.appendChild(document.createElement('br'));t('[✓] ');var n=document.createElement('b');n.style.color='#fff';n.textContent=name;x.appendChild(n);t(' confirmou presença!');x.appendChild(document.createElement('br'))}
function done(name){addTop(name);if(window.sendName)window.sendName(name);
line.style.display='none';res.textContent='';
var a=document.createElement('div');a.textContent='[✓] Presença confirmada, '+name+'!';
var b=document.createElement('div');b.textContent='Nos vemos dia 12/12 às 17h :D';
res.appendChild(a);res.appendChild(b);setTimeout(close,2200)}
document.getElementById('cf').addEventListener('click',open);
document.getElementById('cx').addEventListener('click',close);
ov.addEventListener('click',function(e){if(e.target===ov)close()});
nm.addEventListener('keydown',function(e){if(e.key==='Enter'){var v=nm.value.trim();if(v)done(v)}else if(e.key==='Escape')close()});
})();
(function(){
var DB='';
var K='convidados';
function load(){try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return []}}
window.sendName=function(n){
try{var l=load();l.push(n);localStorage.setItem(K,JSON.stringify(l))}catch(e){}
if(DB){try{fetch(DB+'/convidados.json',{method:'POST',body:JSON.stringify({nome:n,t:Date.now()})})}catch(e){}}};
var b=document.getElementById('lst'),o=document.getElementById('ov2'),out=document.getElementById('out');
function show(l){out.textContent='';
if(!l.length){out.textContent='(ninguém confirmou ainda)';return}
l.forEach(function(x,i){var d=document.createElement('div');d.textContent=(i+1)+'. '+x;out.appendChild(d)});
var t=document.createElement('div');t.textContent='Total: '+l.length;out.appendChild(t)}
b.addEventListener('click',function(){
o.classList.add('open');out.textContent='Carregando...';
if(!DB){show(load());return}
fetch(DB+'/convidados.json').then(function(r){return r.json()}).then(function(obj){
var a=Object.keys(obj||{}).map(function(k){return obj[k]}).filter(function(v){return v&&typeof v.nome==='string'});
a.sort(function(x,y){return (x.t||0)-(y.t||0)});
show(a.map(function(v){return v.nome}))
}).catch(function(){out.textContent='Erro ao carregar a lista.'})});
document.getElementById('cx2').addEventListener('click',function(){o.classList.remove('open')});
o.addEventListener('click',function(e){if(e.target===o)o.classList.remove('open')});
})();
