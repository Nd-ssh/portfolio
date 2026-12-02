/* Créer : anneau 3D de créations (vidéos, carrousels, recto verso) */
(function(){
  const scene = document.getElementById('c3d-scene');
  if (!scene) return;
  const anneau = scene.querySelector('.c3d-anneau');
  const R = 'assets/realisations/', V = 'assets/videos/';
  const serie = (p, n) => Array.from({length: n}, (_, i) => R + p + (i + 1) + '.webp');
  const liste = (p, xs) => xs.map(x => R + p + x + '.webp');

  const ITEMS = [
    {t:'video', m:'pca9', fr:'Lancement Black Friday', en:'Black Friday launch', ty:['Vidéo TikTok','TikTok video'], src:'pca9-bf-hero', r:9/16},
    {t:'slides', m:'itgreen', fr:'Carrousel LinkedIn', en:'LinkedIn carousel', ty:['Carrousel · 8 slides','Carousel · 8 slides'], imgs:serie('itgreen-carousel-', 8), r:4/5},
    {t:'flip', m:'erhart', fr:'Flyer Erhart & Fils', en:'Erhart & Fils flyer', ty:['Print · recto verso','Print · front and back'], imgs:liste('erhart-flyer-', ['recto','verso']), r:1600/1131},
    {t:'slides', m:'greenleo', fr:'Lancement Instagram', en:'Instagram launch', ty:['Série · 6 posts','Series · 6 posts'], imgs:liste('greenleo-ig-', ['01-manifesto','02-fact','03-price','04-signature','05-testimonial','06-tips']), r:4/5},
    {t:'flip', m:'preo', fr:'Livret de saison', en:'Season booklet', ty:['Print · couverture et dos','Print · cover and back'], imgs:liste('preo-livret-', ['couverture','dos']), r:713/1000},
    {t:'slides', m:'abk', fr:'Posts réseaux sociaux', en:'Social media posts', ty:['Série · 5 posts','Series · 5 posts'], imgs:liste('abk-post-', ['presentation','renovation','chantier','combles','aides']), r:4/5},

    {t:'video', m:'pca9', fr:'MacBook reconditionnés', en:'Refurbished MacBooks', ty:['Vidéo TikTok','TikTok video'], src:'pca9-bf-macbook', r:9/16},
    {t:'video', m:'itgreen', fr:'Le studio photo', en:'The photo studio', ty:['Vidéo','Video'], src:'itgreen-salle-photo-studio', r:9/16},
    {t:'video', m:'erhart', fr:'Cuisine sur mesure', en:'Custom kitchen', ty:['Vidéo de chantier','Worksite video'], src:'erhart-cuisine-video', r:720/898},
    {t:'flip', m:'greenleo', fr:'Flyer GreenLeo', en:'GreenLeo flyer', ty:['Print · recto verso','Print · front and back'], imgs:liste('greenleo-flyer-1-', ['recto','verso']), r:1128/1600},
    {t:'slides', m:'preo', fr:'Saison culturelle', en:'Cultural season', ty:['Série · 6 posts','Series · 6 posts'], imgs:liste('preo-post-', ['saison','theatre','romeo-juliette','clara-yse','emilie-simon','no-limit']), r:4/5},
    {t:'flip', m:'abk', fr:"Cartes de visite ABK Rénov'", en:"ABK Rénov' business cards", ty:['Print · recto verso','Print · front and back'], imgs:liste('abk-carte-', ['recto','verso']), r:834/597},

    {t:'slides', m:'pca9', fr:'Les écrans du Black Friday', en:'The Black Friday screens', ty:['Carrousel · 7 slides','Carousel · 7 slides'], imgs:serie('pca9-bf-ecrans-', 7), r:4/5},
    {t:'img', m:'itgreen', fr:'Bâche et totem', en:'Banner and totem', ty:['Print grand format','Large-format print'], imgs:[R + 'itgreen-bache-totem-rendu.webp'], r:3/4},
    {t:'slides', m:'erhart', fr:'Campagne de recrutement', en:'Recruitment campaign', ty:['Print · 4 supports','Print · 4 pieces'], imgs:liste('erhart-recrut-', ['affiche','brochure','annonce','process']), r:1200/1697},
    {t:'slides', m:'greenleo', fr:'Stories Instagram', en:'Instagram stories', ty:['Stories · 4 écrans','Stories · 4 screens'], imgs:liste('greenleo-ig-story-', ['01-teaser','howitworks','03-cta','04-question']), r:9/16},
    {t:'slides', m:'preo', fr:'Stories de spectacles', en:'Show stories', ty:['Stories','Stories'], imgs:liste('preo-story-', ['grand-huit','no-limit']), r:9/16},
    {t:'img', m:'abk', fr:"Site d'ABK Rénov'", en:"ABK Rénov' website", ty:['Web','Web'], imgs:[R + 'abk-site.webp'], r:1600/871},

    {t:'video', m:'pca9', fr:"Promotion d'un portable Dell", en:'Promoting a Dell laptop', ty:['Vidéo TikTok','TikTok video'], src:'pca9-bf-dell', r:9/16},
    {t:'slides', m:'itgreen', fr:'Ligne éditoriale LinkedIn', en:'LinkedIn editorial line', ty:['Série · 4 posts','Series · 4 posts'], imgs:liste('itgreen-li-', ['01-codes','02-trackdechets','03-renouvellement','04-itad']), r:1},
    {t:'video', m:'erhart', fr:'Escalier sur mesure', en:'Custom staircase', ty:['Vidéo de chantier','Worksite video'], src:'erhart-escalier-video', r:1080/1432},
    {t:'slides', m:'greenleo', fr:'Posts LinkedIn et Facebook', en:'LinkedIn and Facebook posts', ty:['Série · 3 posts','Series · 3 posts'], imgs:liste('greenleo-', ['li-01-b2b','fb-03-launch','fb-04-launch']), r:1.91},
    {t:'img', m:'preo', fr:'Supports de saison', en:'Season materials', ty:['Print','Print'], imgs:[R + 'preo-saison-supports.webp'], r:1200/1401},
    {t:'img', m:'abk', fr:"Identité ABK Rénov'", en:"ABK Rénov' identity", ty:['Identité visuelle','Visual identity'], imgs:[R + 'abk-vue-ensemble.webp'], r:1600/1575},

    {t:'video', m:'pca9', fr:'Mini-vlog en boutique', en:'In-store mini vlog', ty:['Vidéo TikTok','TikTok video'], src:'pca9-minivlog', r:9/16},
    {t:'slides', m:'pca9', fr:'Stories boutique', en:'Shop stories', ty:['Stories','Stories'], imgs:serie('pca9-story-', 2), r:9/16},
  ];
  const MARQUES = {itgreen:'ITGREEN', pca9:'PC@9', greenleo:'GreenLeo', abk:"ABK Rénov'", erhart:'Erhart & Fils', preo:'Le PréO'};
  const NOM = {video:['Vidéo','Video'], slides:['Carrousel','Carousel'], flip:['Recto verso','Front and back'], img:['Print','Print']};
  const ICO = {
    video:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 2l7 4-7 4z" fill="currentColor"/></svg>',
    slides:'<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="2" width="7" height="8" rx="1" fill="none" stroke="currentColor"/><path d="M10 3v6" stroke="currentColor"/></svg>',
    flip:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6a4 4 0 0 1 7-2.6M10 6a4 4 0 0 1-7 2.6M9 1v2.5H6.5M3 11V8.5h2.5" fill="none" stroke="currentColor"/></svg>',
    img:'<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="9" rx="1" fill="none" stroke="currentColor"/></svg>'
  };
  const en = () => document.body.dataset.lang === 'en';
  const L = (a) => a[en() ? 1 : 0];
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let depart = 0, sens = 0.0034, tactile = matchMedia('(hover: none)').matches, charge = -1, RAYON = 430, cartes = [], angles = [], rot = 0, cible = 0, vit = 0, actif = -1, cur = 0, filtre = 'tout';
  const norm = a => { a %= 2 * Math.PI; return a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a; };
  const compteur = document.getElementById('c3d-compteur');

  function construire(garder){
    anneau.innerHTML = ''; cartes = []; angles = [];
    const items = ITEMS.filter(x => filtre === 'tout' || x.m === filtre);
    const petit = innerWidth < 760;
    const H = petit ? 320 : 450, gap = petit ? 40 : 70;
    const maxW = petit ? Math.min(innerWidth * 0.72, 340) : H * 1.7;
    const larg = items.map(x => Math.min(H * x.r, maxW));
    const tot = larg.reduce((a, b) => a + b + gap, 0);
    RAYON = Math.max(tot / (2 * Math.PI), petit ? 260 : 430);
    let acc = 0;
    items.forEach((it, i) => {
      const w = larg[i], h = Math.min(H, w / it.r);
      const a = (acc + w / 2) / RAYON; acc += w + gap;
      const el = document.createElement('div');
      el.className = 'c3d-carte c3d-carte--' + it.t;
      el.style.cssText = `width:${w}px;height:${h}px;margin:${-h/2}px 0 0 ${-w/2}px;transform:rotateY(${a}rad) translateZ(${RAYON}px)`;
      const titre = en() ? it.en : it.fr;
      let inner = '';
      if (it.t === 'video') inner = `<video muted loop playsinline preload="none" data-poster="${V + it.src}-poster.webp" data-src="${V + it.src}.mp4" aria-label="${titre}"></video>`;
      else if (it.t === 'slides') inner = `<div class="c3d-slides">${it.imgs.map((s, k) => `<img data-src="${s}" alt="${titre}, ${k + 1}/${it.imgs.length}" decoding="async" draggable="false">`).join('')}</div><button type="button" class="c3d-nav c3d-nav--g" data-d="-1" aria-label="${en() ? 'Previous slide' : 'Slide précédente'}">‹</button><button type="button" class="c3d-nav c3d-nav--d" data-d="1" aria-label="${en() ? 'Next slide' : 'Slide suivante'}">›</button><div class="c3d-points">${it.imgs.map((_, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div>`;
      else if (it.t === 'flip') inner = `<div class="c3d-flip">${it.imgs.map((s, k) => `<img data-src="${s}" alt="${titre}, ${k ? (en() ? 'back' : 'verso') : (en() ? 'front' : 'recto')}" decoding="async" draggable="false">`).join('')}</div>`;
      else inner = `<img data-src="${it.imgs[0]}" alt="${titre}" decoding="async" draggable="false">`;
      el.innerHTML = `<div class="c3d-cadre"><span class="c3d-badge">${ICO[it.t]}${L(NOM[it.t])}</span>${inner}</div><div class="c3d-legende"><b>${titre}</b><span>${MARQUES[it.m]} · ${L(it.ty)}</span></div>`;
      el._i = i; el._slide = 0; el._n = it.imgs ? it.imgs.length : 1;
      anneau.appendChild(el); cartes.push(el); angles.push(a);
    });
    cur = garder && garder < cartes.length ? garder : 0; charge = -1;
    rot = cible = -angles[cur]; actif = -1;
  }
  // Charge les créations proches de l'avant (le chargement différé du navigateur ne marche pas dans la 3D, surtout sur iPhone)
  function charger(f){
    const n = cartes.length;
    for (let d = -4; d <= 4; d++) {
      const c = cartes[(f + d + n) % n]; if (!c || c._charge) continue;
      c._charge = true;
      c.querySelectorAll('img[data-src]').forEach(im => { im.src = im.dataset.src; });
      const v = c.querySelector('video[data-src]'); if (v) { v.poster = v.dataset.poster; v.src = v.dataset.src; }
    }
  }
  function aller(i){ const n = cartes.length; i = (i + n) % n; cur = i; cible = rot + norm(-angles[i] - rot); }
  function devant(){ let best = 0, bd = 9; angles.forEach((a, i) => { const d = Math.abs(norm(a + rot)); if (d < bd) { bd = d; best = i; } }); return best; }
  function glisser(c, d){
    c._slide = (c._slide + d + c._n) % c._n;
    c.querySelector('.c3d-slides').style.transform = `translateX(${-c._slide * 100}%)`;
    c.querySelectorAll('.c3d-points i').forEach((p, k) => p.classList.toggle('on', k === c._slide));
  }

  let drag = false, x0 = 0, r0 = 0, dernX = 0, dernT = 0, bouge = 0, repos = performance.now(), survol = false, visible = false;
  scene.addEventListener('pointerdown', e => {
    if (e.target.closest('.c3d-nav')) return;
    const pas = 2 * Math.PI / Math.max(cartes.length, 1); sens = pas / (e.pointerType === 'touch' ? 240 : 220); depart = devant(); tactile = e.pointerType === 'touch';
    drag = true; bouge = 0; x0 = dernX = e.clientX; r0 = rot; dernT = performance.now(); vit = 0;
    scene.classList.add('is-drag');
  });
  scene.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - x0; bouge = Math.max(bouge, Math.abs(dx));
    if (bouge > 6 && !scene.hasPointerCapture(e.pointerId)) scene.setPointerCapture(e.pointerId);
    rot = cible = r0 + dx * sens;
    const t = performance.now(); vit = (e.clientX - dernX) * sens / Math.max(t - dernT, 1) * 16; dernX = e.clientX; dernT = t;
  });
  const fin = e => {
    if (!drag) return;
    drag = false; scene.classList.remove('is-drag'); repos = performance.now();
    if (bouge < 6) {
      const c = e.target.closest && e.target.closest('.c3d-carte');
      if (!c) return;
      if (c._i === actif) {
        if (c.classList.contains('c3d-carte--flip')) c.querySelector('.c3d-flip').classList.toggle('is-tourne');
        else if (c.classList.contains('c3d-carte--slides')) glisser(c, 1);
      } else aller(c._i);
      return;
    }
    // au lâcher : la création la plus proche, et au plus une de plus si on a lancé d'un coup sec
    let best = devant();
    if (Math.abs(vit) > 0.025) { const sens2 = vit < 0 ? 1 : -1; const d0 = norm(angles[best] + rot); if (Math.sign(d0) === Math.sign(-sens2) || Math.abs(d0) < 0.05) best += sens2; }
    // jamais plus de 2 créations par geste
    const n = cartes.length; let delta = ((best - depart) % n + n) % n; if (delta > n / 2) delta -= n;
    delta = Math.max(-2, Math.min(2, delta));
    aller(depart + delta);
  };
  scene.addEventListener('pointerup', fin);
  scene.addEventListener('pointercancel', () => { drag = false; scene.classList.remove('is-drag'); });
  anneau.addEventListener('click', e => {
    const b = e.target.closest('.c3d-nav'); if (!b) return;
    e.stopPropagation(); glisser(b.closest('.c3d-carte'), +b.dataset.d); repos = performance.now();
  });
  scene.addEventListener('pointerenter', () => survol = true);
  scene.addEventListener('pointerleave', () => survol = false);
  document.getElementById('c3d-prec').onclick = () => { aller(cur - 1); repos = performance.now(); };
  document.getElementById('c3d-suiv').onclick = () => { aller(cur + 1); repos = performance.now(); };
  scene.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { aller(cur - 1); repos = performance.now(); e.preventDefault(); }
    if (e.key === 'ArrowRight') { aller(cur + 1); repos = performance.now(); e.preventDefault(); }
  });

  const filtres = document.getElementById('c3d-filtres');
  const peindreFiltres = () => {
    filtres.innerHTML = [['tout', en() ? 'All' : 'Tout voir'], ...Object.entries(MARQUES)]
      .map(([k, v]) => `<button type="button" data-m="${k}" class="${k === filtre ? 'on' : ''}" aria-pressed="${k === filtre}">${v}</button>`).join('');
  };
  filtres.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    filtre = b.dataset.m; peindreFiltres(); construire(); repos = performance.now();
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setTimeout(() => { peindreFiltres(); construire(cur); }, 0)));
  let largeur = innerWidth;
  addEventListener('resize', () => { if (Math.abs(innerWidth - largeur) > 80) { largeur = innerWidth; construire(cur); } });

  new IntersectionObserver(es => es.forEach(x => {
    visible = x.isIntersecting;
    if (!visible && actif >= 0) { const v = cartes[actif] && cartes[actif].querySelector('video'); if (v) v.pause(); }
    if (visible && actif >= 0) { const v = cartes[actif] && cartes[actif].querySelector('video'); if (v) v.play().catch(() => {}); }
  }), {threshold: 0.15}).observe(scene);

  let tPrec = performance.now();
  function boucle(t){
    requestAnimationFrame(boucle);
    const dt = Math.min(t - tPrec, 60); tPrec = t;
    if (!visible || document.hidden) return;
    if (!drag) {
      if (!calme && !survol && t - repos > (tactile ? 8000 : 7000)) { aller(cur + 1); repos = t; }
      rot += (cible - rot) * (1 - Math.pow(0.915, dt / 16.7));
    }
    anneau.style.transform = `translateZ(${-RAYON}px) rotateY(${rot}rad)`;
    cartes.forEach((c, i) => {
      const d = Math.cos(norm(angles[i] + rot));
      c.style.opacity = d < -0.1 ? 0 : (0.25 + 0.75 * Math.max(d, 0) ** 1.6).toFixed(3);
      c.style.pointerEvents = d < 0.2 ? 'none' : 'auto';
      c.style.visibility = d < -0.1 ? 'hidden' : 'visible';
    });
    const f = devant();
    if (f !== charge) { charge = f; charger(f); }
    if (f !== actif && Math.abs(norm(angles[f] + rot)) < 0.08) {
      if (actif >= 0 && cartes[actif]) { cartes[actif].classList.remove('is-front'); const v = cartes[actif].querySelector('video'); if (v) v.pause(); }
      actif = f; const c = cartes[f]; c.classList.add('is-front');
      const v = c.querySelector('video'); if (v) { v.preload = 'auto'; v.play().catch(() => {}); }
      compteur.innerHTML = `<b>${String(f + 1).padStart(2, '0')}</b> / ${String(cartes.length).padStart(2, '0')}`;
    }
  }
  peindreFiltres(); construire(); requestAnimationFrame(boucle);
})();
