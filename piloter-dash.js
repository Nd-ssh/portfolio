/* Piloter : les projets en tableau de bord (tuiles + panneau de détail) */
(function(){
  const sec = document.getElementById('piloter');
  if (!sec) return;
  const results = sec.querySelector('.results');
  const arts = [...results.querySelectorAll('article.result--case')];
  if (!arts.length) return;
  const en = () => document.body.dataset.lang === 'en';

  const MARQUE = ['ITGREEN','ITGREEN','ITGREEN','ITGREEN','ITGREEN','PC@9','PC@9','PC@9'];
  const LARGE = [0];
  const THEME = ['itg-sombre','itg-clair','itg-vert','itg-clair','itg-sombre','pca-marine','pca-clair','pca-lime'];
  const S = (c) => `<svg viewBox="0 0 120 60" aria-hidden="true">${c}</svg>`;
  const VIS = [
    // 01 : barres qui montent
    S([8,14,11,22,34,48].map((h, i) => `<rect class="pd-bar" style="--d:${i * 70}ms" x="${6 + i * 19}" y="${56 - h}" width="12" height="${h}" rx="2"/>`).join('')),
    // 02 : jauge 82 → 67
    S('<path class="pd-arc" d="M15 54a45 45 0 0 1 90 0" pathLength="100"/><path class="pd-arc pd-arc--on" d="M15 54a45 45 0 0 1 90 0" pathLength="100" style="--v:67"/><line class="pd-aiguille" x1="60" y1="54" x2="60" y2="16"/>'),
    // 03 : 12 pages maquettées
    S(Array.from({length: 12}, (_, i) => `<rect class="pd-page" style="--d:${i * 50}ms" x="${8 + (i % 6) * 18}" y="${8 + Math.floor(i / 6) * 25}" width="13" height="19" rx="2"/>`).join('')),
    // 04 : semaine, lundi allumé
    S(['L','M','M','J','V'].map((j, i) => `<rect class="pd-jour${i ? '' : ' on'}" x="${6 + i * 22}" y="12" width="18" height="36" rx="4"/><text x="${15 + i * 22}" y="35" text-anchor="middle">${j}</text>`).join('')),
    // 05 : tablette de pointage
    S('<rect class="pd-trait" x="38" y="6" width="44" height="50" rx="6"/><circle class="pd-pouls" cx="60" cy="26" r="9"/><path class="pd-trait" d="M50 44h20"/>'),
    // 06 : une page de rapport
    S('<rect class="pd-trait" x="36" y="4" width="48" height="54" rx="4"/>' + [14, 22, 30, 38, 46].map((y, i) => `<path class="pd-ligne" style="--d:${i * 80}ms" d="M44 ${y}h${[32, 24, 30, 18, 26][i]}"/>`).join('')),
    // 07 : 217 fiches, 208 remplies
    S(Array.from({length: 217}, (_, i) => `<circle class="pd-pt${i < 208 ? ' on' : ''}" style="--d:${Math.floor(i / 31) * 60}ms" cx="${5 + (i % 31) * 3.6}" cy="${6 + Math.floor(i / 31) * 7.6}" r="1.3"/>`).join('')),
    // 08 : horloge 7 h
    S('<circle class="pd-trait" cx="60" cy="30" r="24"/><line class="pd-aiguille-h" x1="60" y1="30" x2="60" y2="16"/><line class="pd-trait" x1="60" y1="30" x2="60" y2="12" style="opacity:.35"/>'),
  ];

  const grille = document.createElement('div');
  grille.className = 'pd-grille';
  results.before(grille);
  results.classList.add('pd-cache');

  const panneau = document.createElement('div');
  panneau.className = 'pd-panneau';
  panneau.setAttribute('role', 'dialog');
  panneau.setAttribute('aria-modal', 'true');
  panneau.innerHTML = '<div class="pd-voile"></div><div class="pd-feuille" tabindex="-1"><button type="button" class="pd-fermer" aria-label="Fermer">×</button><div class="pd-contenu"></div><div class="pd-suite"><button type="button" class="pd-prec">←</button><button type="button" class="pd-suiv">→</button></div></div>';
  document.body.appendChild(panneau);
  const contenu = panneau.querySelector('.pd-contenu');
  let ouvert = -1, dernierFocus = null;

  const texte = (el) => el ? el.innerHTML.trim() : '';
  function construire(){
    grille.innerHTML = arts.map((a, i) => {
      const b = a.querySelector('.keyfig b'), sp = a.querySelector('.keyfig span');
      const tag = a.querySelector('.result__tag');
      return `<button type="button" class="pd-tuile${LARGE.includes(i) ? ' pd-tuile--large' : ''} pd-t--${THEME[i]}" data-i="${i}">
        <span class="pd-texte"><span class="pd-haut"><span class="pd-num">${a.querySelector('.result__num').textContent.trim()}</span><span class="pd-marque">${MARQUE[i] || ''}</span>${tag ? `<span class="pd-tag">${texte(tag)}</span>` : ''}</span><span class="pd-chiffre">${texte(b)}</span><span class="pd-legende">${texte(sp)}</span><span class="pd-titre">${texte(a.querySelector('h3'))} <span class="pd-fleche" aria-hidden="true">→</span></span></span><span class="pd-vis">${VIS[i] || ''}</span>
      </button>`;
    }).join('');
    grille.querySelectorAll('.pd-tuile').forEach(t => t.addEventListener('click', () => ouvrir(+t.dataset.i)));
    observer();
  }

  function ouvrir(i){
    const n = arts.length; i = (i + n) % n; ouvert = i;
    const a = arts[i];
    const dts = [...a.querySelectorAll('dl.case dt')], dds = [...a.querySelectorAll('dl.case dd')];
    const b = a.querySelector('.keyfig b'), sp = a.querySelector('.keyfig span');
    panneau.dataset.theme = THEME[i];
    contenu.innerHTML = `
      <p class="pd-p-haut"><span>${a.querySelector('.result__num').textContent.trim()}</span> ${MARQUE[i] || ''}</p>
      <h3 class="pd-p-titre">${texte(a.querySelector('h3'))}</h3>
      <p class="pd-p-chiffre"><b>${texte(b)}</b> ${texte(sp)}</p>
      <ol class="pd-etapes">${dts.map((dt, k) => `<li><span class="pd-etape-nom">${texte(dt)}</span><p>${texte(dds[k])}</p></li>`).join('')}</ol>
      ${a.querySelector('.result__tools') ? `<p class="pd-outils">${texte(a.querySelector('.result__tools'))}</p>` : ''}
      ${a.querySelector('.result__learn') ? `<p class="pd-retenu">${texte(a.querySelector('.result__learn'))}</p>` : ''}`;
    panneau.querySelector('.pd-fermer').setAttribute('aria-label', en() ? 'Close' : 'Fermer');
    if (!panneau.classList.contains('is-open')) {
      dernierFocus = document.activeElement;
      panneau.classList.add('is-open');
      document.documentElement.classList.add('pd-bloque');
    }
    panneau.querySelector('.pd-feuille').scrollTop = 0;
    panneau.querySelector('.pd-feuille').focus({preventScroll: true});
  }
  function fermer(){
    panneau.classList.remove('is-open');
    document.documentElement.classList.remove('pd-bloque');
    ouvert = -1;
    if (dernierFocus) dernierFocus.focus({preventScroll: true});
  }
  panneau.querySelector('.pd-voile').addEventListener('click', fermer);
  panneau.querySelector('.pd-fermer').addEventListener('click', fermer);
  panneau.querySelector('.pd-prec').addEventListener('click', () => ouvrir(ouvert - 1));
  panneau.querySelector('.pd-suiv').addEventListener('click', () => ouvrir(ouvert + 1));
  addEventListener('keydown', e => {
    if (ouvert < 0) return;
    if (e.key === 'Escape') fermer();
    if (e.key === 'ArrowRight') ouvrir(ouvert + 1);
    if (e.key === 'ArrowLeft') ouvrir(ouvert - 1);
  });
  // glisser vers le bas pour fermer sur téléphone
  let y0 = null;
  const feuille = panneau.querySelector('.pd-feuille');
  feuille.addEventListener('touchstart', e => { y0 = feuille.scrollTop <= 0 ? e.touches[0].clientY : null; }, {passive: true});
  feuille.addEventListener('touchend', e => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 90) fermer(); y0 = null; });

  let io;
  function observer(){
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('is-vu'); io.unobserve(x.target); } }), {threshold: 0.3});
    grille.querySelectorAll('.pd-tuile').forEach(t => io.observe(t));
  }
  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setTimeout(() => { construire(); grille.querySelectorAll('.pd-tuile').forEach(t => t.classList.add('is-vu')); if (ouvert >= 0) ouvrir(ouvert); }, 0)));
  construire();
})();
