/* ====== CONFIGURAÇÃO: cole aqui o link do checkout ====== */
var CHECKOUT_URL = 'https://pay.kiwify.com.br/ifDzzah';

function brl(v){ var c = Math.round(v * 100); return Math.floor(c / 100).toLocaleString('pt-BR') + ',' + ('0' + (c % 100)).slice(-2); }

(function(){
  document.querySelectorAll('[data-checkout]').forEach(function(a){ a.href = CHECKOUT_URL; });

  // preenche parcelas e valores a partir dos atributos data- do quadro de preço
  var pb = document.querySelector('.price__box');
  if (pb) {
    pb.querySelector('[data-n]').textContent = pb.dataset.installments;
    pb.querySelector('[data-val]').textContent = brl(parseFloat(pb.dataset.installment));
    pb.querySelector('[data-cash-val]').textContent = brl(parseFloat(pb.dataset.cash));
  }

  var nav = document.querySelector('.nav');
  var mbar = document.querySelector('.mbar');
  var hero = document.querySelector('.hero');
  var offer = document.getElementById('oferta');
  var onScroll = function(){
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 20);
    var past = y > hero.offsetHeight * .7;
    var r = offer.getBoundingClientRect();
    var atOffer = r.top < window.innerHeight && r.bottom > 0;
    mbar.classList.toggle('is-on', past && !atOffer);
  };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || reduce) { document.documentElement.classList.remove('js'); return; }
  gsap.registerPlugin(ScrollTrigger);

  gsap.to('.topbar i', {scaleX:1, ease:'none', scrollTrigger:{trigger:document.body, start:'top top', end:'bottom bottom', scrub:.3}});

  /* ---------- Entrada do hero ---------- */
  // quebra a headline em palavras para a animação de revelação
  (function(h){
    var parts = [];
    Array.prototype.slice.call(h.childNodes).forEach(function(n){
      var cls = n.nodeType === 1 ? n.className : '';
      n.textContent.split(/(\s+)/).forEach(function(p){
        if (!p) return;
        if (/^\s+$/.test(p)) { parts.push(document.createTextNode(' ')); return; }
        var w = document.createElement('span'), i = document.createElement('span');
        w.className = 'w'; i.textContent = p; if (cls) i.className = cls;
        w.appendChild(i); parts.push(w);
      });
    });
    h.textContent = '';
    parts.forEach(function(p){ h.appendChild(p); });
  })(document.querySelector('.hero h1'));

  var tl = gsap.timeline({defaults:{ease:'expo.out'}});
  tl.from('.hero__glow', {scale:.4, opacity:0, duration:2}, 0)
    .from('.hero__photo', {opacity:0, scale:1.08, duration:1.8}, 0.1)
    .from('.nav', {y:-24, opacity:0, duration:1}, 0.2)
    .from('.hero h1 .w > span', {yPercent:110, duration:1.2, stagger:.035}, 0.35)
    .from('[data-hero]', {y:26, opacity:0, duration:1.1, stagger:.08}, 0.5)
    .from('.notifs .notif', {x:function(i,el){ return el.closest('.notifs--l') ? -40 : 40; }, opacity:0, duration:1, stagger:.1}, 0.9)
    .from('.hero__tag', {y:20, opacity:0, duration:1}, 1.2)
    .from('.path__fill', {scaleX:0, duration:1.6, ease:'expo.inOut'}, 1.0);

  /* parallax */
  gsap.to('.hero__photo img', {yPercent:-8, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  gsap.to('.notifs--l', {y:-90, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  gsap.to('.notifs--r', {y:-150, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  gsap.to('.hero__glow', {scale:1.25, opacity:.5, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});

  /* notificações chegando em sequência (feed ao vivo) */
  var feeds = {
    pix:[['Pix recebido','Valor: R$ 180,00 · agora']],
    chat:[['Pedido de orçamento','Quanto custa...']]
  };
  document.querySelectorAll('[data-feed]').forEach(function(stack, si){
    var data = feeds[stack.dataset.feed], idx = 3;
    setInterval(function(){
      if (document.hidden) return;
      var first = stack.firstElementChild, last = stack.lastElementChild;
      var n = first.cloneNode(true);
      var item = data[idx++ % data.length];
      n.querySelector('b').textContent = item[0];
      n.querySelector('.notif__tx span').textContent = item[1];
      var t = n.querySelector('.notif__t'); if (t) t.textContent = 'agora';
      var ft = first.querySelector('.notif__t'); if (ft && ft.textContent === 'agora') ft.textContent = '1 min';
      stack.insertBefore(n, first);
      var h = n.offsetHeight + parseFloat(getComputedStyle(stack).gap || 10);
      gsap.fromTo(stack.children, {y:-h}, {y:0, duration:.8, ease:'expo.out', clearProps:'transform'});
      gsap.fromTo(n, {opacity:0, scale:.92}, {opacity:1, scale:1, duration:.8, ease:'expo.out'});
      gsap.to(last, {opacity:0, duration:.4, onComplete:function(){ last.remove(); }});
    }, 3200 + si * 1300);
  });

  /* ---------- Revelações ---------- */
  ScrollTrigger.batch('[data-reveal]', {
    start:'top 88%',
    onEnter:function(els){ gsap.to(els, {opacity:1, y:0, duration:1.1, ease:'expo.out', stagger:.08, overwrite:true}); }
  });

  gsap.from('.final .display .metal, .final .display .lime', {yPercent:60, opacity:0, duration:1.2, stagger:.12, ease:'expo.out', scrollTrigger:{trigger:'.final', start:'top 80%'}});

  /* celular flutuando */
  gsap.to('.phone', {y:-30, rotate:-3, ease:'none', scrollTrigger:{trigger:'.phone-wrap', start:'top bottom', end:'bottom top', scrub:true}});

  /* linha dos módulos se desenhando */
  gsap.to('.modules__line i', {scaleY:1, ease:'none', scrollTrigger:{trigger:'.modules', start:'top 70%', end:'bottom 60%', scrub:true}});

  /* ---------- Galeria horizontal ---------- */
  var track = document.querySelector('.gallery__track');
  var cards = gsap.utils.toArray('.card');
  var num = document.querySelector('.gallery__num');
  var bar = document.querySelector('.gallery__bar i');
  var setCounter = function(p){
    var i = Math.min(cards.length, Math.max(1, Math.round(p*(cards.length-1))+1));
    num.textContent = (i < 10 ? '0' : '') + i;
    gsap.set(bar, {scaleX:p});
  };
  var mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', function(){
    var distance = function(){ return Math.max(0, track.scrollWidth - window.innerWidth); };
    gsap.to(track, {
      x:function(){ return -distance(); }, ease:'none',
      scrollTrigger:{trigger:'.gallery__track', start:'bottom bottom', end:function(){ return '+=' + distance(); },
        pin:'.gallery', scrub:.8, invalidateOnRefresh:true, onUpdate:function(s){ setCounter(s.progress); }}
    });
    gsap.from(cards, {y:60, opacity:0, duration:1.2, stagger:.08, ease:'expo.out', scrollTrigger:{trigger:'.gallery__pin', start:'top 85%'}});
  });
  mm.add('(max-width: 767px)', function(){
    var pin = document.querySelector('.gallery__pin');
    var onSwipe = function(){ var max = pin.scrollWidth - pin.clientWidth; setCounter(max > 0 ? pin.scrollLeft / max : 0); };
    pin.addEventListener('scroll', onSwipe, {passive:true});
    return function(){ pin.removeEventListener('scroll', onSwipe); };
  });

  window.addEventListener('load', function(){ ScrollTrigger.refresh(); });
})();
