(function(){
  var d=document,q=function(s,c){return (c||d).querySelector(s)},qa=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,ZAP='https://wa.me/554998285376?text=';
  // entrada das seções
  var rv=qa('.rv,.peitos');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('vis');io.unobserve(e.target)}})},{rootMargin:'0px 0px -7% 0px'});
    rv.forEach(function(e){io.observe(e)});
  }else rv.forEach(function(e){e.classList.add('vis')});
  // texto justificado sem buracos: ajuste fino entre letras; se ainda abrir, alinha à esquerda
  function vao(e){var w=d.createTreeWalker(e,4),n,m=0,g=d.createRange();while(n=w.nextNode())for(var i=0;i<n.data.length;i++)if(n.data[i]===' '){g.setStart(n,i);g.setEnd(n,i+1);[].forEach.call(g.getClientRects(),function(r){m=Math.max(m,r.width)})}return m}
  function ajusta(l){l.forEach(function(e){if(!e.offsetParent)return;
    var melhor=1e9,qual=0;[0,.1,-.1,.2,-.2,.3,-.3,.42,.55,-.4,.7].some(function(k){e.style.letterSpacing=k+'px';var v=vao(e);if(v<melhor-.3){melhor=v;qual=k}return melhor<=9});e.style.letterSpacing=qual?qual+'px':''})}
  var larg=0,tm;function todos(){larg=innerWidth;ajusta(qa('.j'))}
  if(d.fonts&&d.fonts.ready)d.fonts.ready.then(todos);else todos();
  addEventListener('resize',function(){if(innerWidth!==larg){clearTimeout(tm);tm=setTimeout(todos,150)}});
  qa('details').forEach(function(x){x.addEventListener('toggle',function(){ajusta(qa('.j',x))})});
  // cabeçalho, menu e voltar ao topo
  var m=q('.menu'),n=q('#nav'),cab=q('.cab'),tp=q('.flt .tp');
  if(m){m.onclick=function(){m.setAttribute('aria-expanded',n.classList.toggle('ab'))};n.onclick=function(){n.classList.remove('ab');m.setAttribute('aria-expanded',false)}}
  function topo(){if(cab)cab.classList.toggle('fx',scrollY>40);if(tp){var r=d.documentElement.scrollHeight-innerHeight-scrollY;tp.classList.toggle('ok',scrollY>300||r<60&&scrollY>40);tp.parentNode.classList.toggle('fim',r<60)}}
  addEventListener('scroll',topo,{passive:true});topo();
  // rastro: ela entra correndo e cada eco persegue o anterior; a rolagem abre a passada
  var cr=q('.corr');
  if(cr&&!calmo){
    var eu=q('.eu',cr),ec=qa('.ec',cr),pos=[eu].concat(ec).map(function(){return 1.5}),rodando=false,ini=0,abre=q('.abre');
    var passo=function(t){
      if(!ini)ini=t;var W=cr.offsetWidth,p=Math.max(0,Math.min(1,scrollY/(abre.offsetHeight*.8))),alvo=-p*.34,quieto=true;
      pos=pos.map(function(x,i){var r=i?.105/(1+i*.42):.105,fim=i?alvo+i*(.2+p*.24):alvo,nx=x+(fim-x)*r;if(Math.abs(nx-fim)>.0008)quieto=false;return nx});
      eu.style.transform='translate3d('+pos[0]*W+'px,0,0)';ec.forEach(function(e,i){e.style.transform='translate3d('+pos[i+1]*W+'px,0,0)'});
      if(quieto)rodando=false;else requestAnimationFrame(passo)};
    var liga=function(){if(!rodando){rodando=true;requestAnimationFrame(passo)}};
    if(eu.complete)liga();else eu.onload=liga;addEventListener('scroll',liga,{passive:true});addEventListener('resize',liga);
  }else if(cr)qa('.ec',cr).forEach(function(e,i){e.style.transform='translateX('+(i+1)*20+'%)'});
  // monte a semana: cada dia é uma anilha de cada lado
  var sm=q('#semana');
  if(sm){
    var falas={2:'“2 treinos por semana não fazem diferença… Tem certeza?”',3:'“Você não precisa fazer tudo perfeitamente.”',4:'“Resultado exige esforço, disciplina e constância.”',5:'“Você não precisa viver na academia.”',6:'“O descanso também faz parte da evolução.”'};
    var est={dias:'3',quero:'treino e nutrição',onde:'online'};
    var pinta=function(){
      qa('[data-g]',sm).forEach(function(g){qa('button',g).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===est[g.dataset.g])})});
      var k=+est.dias;qa('.anl',sm).forEach(function(a){var on=+a.dataset.k<=k;a.style.transform=on?'none':'translateX('+(a.dataset.l==='e'?-190:190)+'px)';a.style.opacity=on?1:0});
      qa('.meia',sm).forEach(function(h){h.style.transform='rotate('+(h.dataset.l==='e'?-1:1)*k*.42+'deg)'});
      q('.fala',sm).textContent=falas[k];
      q('.env',sm).href=ZAP+encodeURIComponent('Oi, Letícia! Vim pelo site. Consigo treinar '+k+' dias por semana e quero saber sobre '+est.quero+', '+est.onde+'. Pode me passar as informações?')};
    qa('[data-g] button',sm).forEach(function(b){b.onclick=function(){est[b.parentNode.dataset.g]=b.dataset.v;pinta()}});pinta();
  }
  // tira de fotos: arrastar com o mouse
  var t=q('.tira');if(t){var x0=null,s0;t.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'){x0=e.clientX;s0=t.scrollLeft;t.classList.add('pega')}});addEventListener('pointermove',function(e){if(x0!==null)t.scrollLeft=s0-(e.clientX-x0)});addEventListener('pointerup',function(){x0=null;t.classList.remove('pega')})}
})();
