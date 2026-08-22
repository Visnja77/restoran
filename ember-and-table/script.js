/* ============================================================
   EMBER & TABLE — scroll experience
   ============================================================ */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- nav: solid on scroll ---------- */
  var nav = document.getElementById('nav');
  function onScrollNav() {
    if (window.scrollY > window.innerHeight * 0.62) nav.classList.add('is-solid');
    else nav.classList.remove('is-solid');
  }

  /* ---------- mobile menu ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- reveal on scroll (text + illustrations) ---------- */
  var revealEls = document.querySelectorAll('[data-reveal], .ill--float');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- parallax ---------- */
  var pxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var ticking = false;

  function applyParallax() {
    var vh = window.innerHeight;
    pxEls.forEach(function (el) {
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
      var rect = el.getBoundingClientRect();
      // distance of element centre from viewport centre
      var centre = rect.top + rect.height / 2 - vh / 2;
      var shift = -centre * speed;
      el.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
    });
    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        applyParallax();
        onScrollNav();
      });
      ticking = true;
    }
  }

  if (reduce) {
    onScrollNav();
    window.addEventListener('scroll', function () {
      window.requestAnimationFrame(onScrollNav);
    }, { passive: true });
  } else {
    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });
    applyParallax();
    onScrollNav();
  }
})();

/* ============================================================
   BILINGUAL  (SR default / EN) — instant, no reload
   ============================================================ */
(function () {
  var I18N = {
    sr: {
      "nav.menu":"Meni","nav.story":"Priča","nav.gallery":"Galerija","nav.reservations":"Rezervacije",
      "hero.eyebrow":"Uz vatru i sto",
      "hero.h1":'Dobra hrana.<br>Dobra <span class="em">vatra</span>.<br>Dobro društvo.',
      "hero.sub":"Stari sto, topla vatra i razlog da ostaneš.",
      "hero.scroll":"Skroluj",
      "intro.eyebrow":"Kuća",
      "intro.h2":'Dođi zbog hrane.<br>Ostani zbog <span class="em">priče</span>.',
      "intro.p1":"Ember &amp; Table je počeo od jedne ideje — da se dobro veče gradi polako. Oko otvorene vatre, uz hranu koja ne žuri, sa ljudima kojima nigde drugde nije lepše.",
      "intro.p2":"Kuvamo u ritmu godišnjih doba i svojim rukama. Meso na žaru, hleb iz peći, povrće iz bašte. Ništa na brzinu, ništa bačeno. Samo stari sto postavljen za dugu, nežurnu večeru.",
      "fire.eyebrow":"Žar",
      "fire.h2":'Od vatre<br>do <span class="em">stola</span>.',
      "fire.l1":"Vatra se pali mnogo pre nego što stigne prvi gost.",
      "fire.l2":"Ništa se ne ubrzava — žar diktira ritam večeri.",
      "fire.l3":"Dok sedneš, cela sala već miriše na nju.",
      "menu.eyebrow":"Kratak meni, dobro skuvan",
      "menu.h2":"Šta je na stolu",
      "menu.c1h":'Sa vatre <span class="ix">01</span>',
      "menu.d1n":"Ribeye na žaru","menu.d1d":"Suvo zreo, so i dim",
      "menu.d2n":"Jagnjetina sa žara","menu.d2d":"Polako na žaru, divlje trave",
      "menu.d3n":"Kućni stek","menu.d3d":"Komad dana, otvoreni plamen",
      "menu.d4n":"Sezonsko povrće","menu.d4d":"Pečeno na žaru, iz bašte",
      "menu.photo":"Meso sa žara i povrće na rustičnom stolu",
      "menu.c2h":'Iz kuhinje <span class="ix">02</span>',
      "menu.d5n":"Sezonsko predjelo","menu.d5d":"Ono što je jutro donelo",
      "menu.d6n":"Domaća pasta","menu.d6d":"Razvijena i sečena rukom",
      "menu.d7n":"Sporo kuvano jelo","menu.d7d":"Satima u peći, vredi čekanja",
      "menu.c3h":'Iz podruma <span class="ix">03</span>',
      "menu.d8n":"Odabrana crvena vina","menu.d8d":"Kratka, poštena lista",
      "menu.d9n":"Lokalna vina","menu.d9d":"Od vinara iz komšiluka",
      "menu.d10n":"Domaće rakije","menu.d10d":"Da se veče lepo zaokruži",
      "story.eyebrow":"Od prve vatre",
      "story.h2":'Stara kuća,<br>topla <span class="em">dobrodošlica</span>.',
      "story.p1":"Zgrada je starija od svih nas. Debeli zidovi, izlizane grede, kamin koji se nikada nije sasvim ohladio. Promenili smo malo šta — dodali tek nekoliko stolica i mnogo dobre hrane.",
      "story.p2":"Gostoprimstvo je ovde jednostavno. Dođeš kao gost, odeš kao stalni gost. Vatra odradi pola posla; ostalo je znati kada doneti još jednu flašu.",
      "story.sign":"— Kuća Ember &amp; Table",
      "wine.eyebrow":"Podrum",
      "wine.h2":'Dobra hrana zaslužuje<br>dobru <span class="em">čašu</span>.',
      "wine.p":"Kratka, poštena lista crvenih — neka iz komšiluka, neka vredna čekanja. Uz svetlost sveća.",
      "garden.eyebrow":"Terasa",
      "garden.h2":'Duge letnje<br><span class="em">večeri</span>.',
      "garden.p":"Kad vreme dozvoli, večera se seli napolje — pod drveće, u zlatni sat, dokle god traje svetlost.",
      "people.h2":'Za stolom se<br>dešava <span class="em">priča</span>.',
      "gallery.eyebrow":"Nekoliko kadrova",
      "gallery.h2":"Iz naših večeri",
      "reserve.eyebrow":"Rezervacije",
      "reserve.h2":'Vaš sto <span class="em">čeka</span>.',
      "reserve.p":"Večeri se brzo popune, posebno oko vatre. Rezervišite na vreme i čuvaćemo vam mesto.",
      "reserve.btn":'Rezerviši sto <span class="arrow">→</span>',
      "reserve.m1l":"Večera","reserve.m1v":"Uto – Ned · 18:00 – 24:00",
      "reserve.m2l":"Telefonom","reserve.m2v":"+00 000 000 000",
      "reserve.m3l":"Nađite nas","reserve.m3v":"Stara kuća, negde",
      "foot.menu":"Meni","foot.story":"Priča","foot.gallery":"Galerija","foot.reservations":"Rezervacije","foot.contact":"Kontakt",
      "foot.copy":"© Ember &amp; Table — izmišljena kuća",
      "foot.tag":"Dobra hrana · Dobra vatra · Dobro društvo",
      "_title":"Ember & Table — Dobra hrana. Dobra vatra. Dobro društvo.",
      "_navaria":"Meni"
    },
    en: {
      "nav.menu":"Menu","nav.story":"Story","nav.gallery":"Gallery","nav.reservations":"Reservations",
      "hero.eyebrow":"Est. by fire &amp; table",
      "hero.h1":'Good food.<br>Good <span class="em">fire</span>.<br>Good company.',
      "hero.sub":"An old table, a warm fire and a reason to stay.",
      "hero.scroll":"Scroll",
      "intro.eyebrow":"The house",
      "intro.h2":'Come for the food.<br>Stay for the <span class="em">story</span>.',
      "intro.p1":"Ember &amp; Table began with a single idea — that a good evening is built slowly. Around an open fire, over food that takes its time, with people who have nowhere else they would rather be.",
      "intro.p2":"We cook with the seasons and with our hands. Meat over charcoal, bread from the oven, vegetables from the garden. Nothing hurried, nothing wasted. Just an old table set for a long, unhurried dinner.",
      "fire.eyebrow":"The grill",
      "fire.h2":'From fire<br>to <span class="em">table</span>.',
      "fire.l1":"The fire is lit long before the first guest arrives.",
      "fire.l2":"Nothing is rushed — the coals set the pace of the evening.",
      "fire.l3":"By the time you sit down, the whole room already smells of it.",
      "menu.eyebrow":"A short menu, cooked well",
      "menu.h2":"What is on the table",
      "menu.c1h":'From the Fire <span class="ix">01</span>',
      "menu.d1n":"Ribeye over charcoal","menu.d1d":"Dry-aged, salt and smoke",
      "menu.d2n":"Grilled lamb","menu.d2d":"Slow over the coals, wild herbs",
      "menu.d3n":"House steak","menu.d3d":"Cut of the day, open flame",
      "menu.d4n":"Seasonal vegetables","menu.d4d":"Charred, from the garden",
      "menu.photo":"Grilled meat and vegetables on a rustic table",
      "menu.c2h":'From the Kitchen <span class="ix">02</span>',
      "menu.d5n":"Seasonal starter","menu.d5d":"Whatever the morning brought",
      "menu.d6n":"Homemade pasta","menu.d6d":"Rolled and cut by hand",
      "menu.d7n":"Slow-cooked dish","menu.d7d":"Hours in the oven, worth the wait",
      "menu.c3h":'From the Cellar <span class="ix">03</span>',
      "menu.d8n":"Selected red wines","menu.d8d":"A short, honest list",
      "menu.d9n":"Local wines","menu.d9d":"From growers down the road",
      "menu.d10n":"Homemade spirits","menu.d10d":"To end the evening well",
      "story.eyebrow":"Since the first fire",
      "story.h2":'An old house,<br>a warm <span class="em">welcome</span>.',
      "story.p1":"The building is older than any of us. Thick walls, worn beams, a fireplace that has never really gone cold. We changed very little — only added a few more chairs and a great deal of good food.",
      "story.p2":"Hospitality here is simple. You arrive as a guest and leave as a regular. The fire does half the work; the rest is knowing when to bring another bottle.",
      "story.sign":"— The house of Ember &amp; Table",
      "wine.eyebrow":"The cellar",
      "wine.h2":'Good food deserves<br>a good <span class="em">glass</span>.',
      "wine.p":"A short, honest list of reds — some from down the road, some worth the wait. Candlelight included.",
      "garden.eyebrow":"The terrace",
      "garden.h2":'Long summer<br><span class="em">evenings</span>.',
      "garden.p":"When the weather allows, dinner moves outside — under the trees, into the golden hour, for as long as the light lasts.",
      "people.h2":'The table is where<br>the <span class="em">story</span> happens.',
      "gallery.eyebrow":"A few frames",
      "gallery.h2":"From our evenings",
      "reserve.eyebrow":"Reservations",
      "reserve.h2":'Your table is <span class="em">waiting</span>.',
      "reserve.p":"Evenings fill quickly, especially around the fire. Reserve ahead and we will keep a place set for you.",
      "reserve.btn":'Reserve a table <span class="arrow">→</span>',
      "reserve.m1l":"Dinner","reserve.m1v":"Tue – Sun · 18:00 – 24:00",
      "reserve.m2l":"By phone","reserve.m2v":"+00 000 000 000",
      "reserve.m3l":"Find us","reserve.m3v":"The Old House, Somewhere",
      "foot.menu":"Menu","foot.story":"Story","foot.gallery":"Gallery","foot.reservations":"Reservations","foot.contact":"Contact",
      "foot.copy":"© Ember &amp; Table — a fictional house",
      "foot.tag":"Good food · Good fire · Good company",
      "_title":"Ember & Table — Good Food. Good Fire. Good Company.",
      "_navaria":"Menu"
    }
  };

  function applyLang(lang) {
    var dict = I18N[lang]; if (!dict) return;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
    document.documentElement.lang = lang;
    if (dict._title) document.title = dict._title;
    var tog = document.getElementById('navToggle');
    if (tog && dict._navaria) tog.setAttribute('aria-label', dict._navaria);
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  // Serbian is the default; HTML already renders SR, so no initial swap/flash.
})();
