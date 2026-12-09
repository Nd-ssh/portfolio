/* Piloter : les projets en tableau de bord (tuiles + panneau de détail) */
(function(){
  const sec = document.getElementById('piloter');
  if (!sec) return;
  const results = sec.querySelector('.results');
  const arts = [...results.querySelectorAll('article.result--case')];
  if (!arts.length) return;
  const en = () => document.body.dataset.lang === 'en';

  const MARQUE = ['ITGREEN','ITGREEN','ITGREEN','ITGREEN · PC@9','ITGREEN','ITGREEN','ITGREEN','PC@9','PC@9','PC@9','PC@9'];
  const LARGE = [0];
  const THEME = ['itg-sombre','itg-clair','itg-vert','itg-clair','itg-sombre','itg-vert','itg-clair','pca-marine','pca-lime','pca-clair','pca-marine'];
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
    // 06 : visite, 3 ateliers en rotation
    S([30, 60, 90].map((x, i) => `<circle class="pd-page" style="--d:${i * 120}ms" cx="${x}" cy="30" r="13"/>`).join('') + '<path class="pd-trait" d="M45 30h0M75 30h0" style="opacity:.5"/><path class="pd-trait" d="M30 50c10 8 50 8 60 0" style="opacity:.5"/>'),
    // 07 : carton d'expédition validé
    S('<path class="pd-trait" d="M42 20l18-9 18 9v24l-18 9-18-9z M42 20l18 9 18-9 M60 29v24"/><circle class="pd-page" cx="86" cy="44" r="9"/><path class="pd-trait" d="M82 44l3 3 5-6"/>'),
    // 08 : clic
    S([10, 16, 13, 22, 19, 28].map((h, i) => `<rect class="pd-bar" style="--d:${i * 70}ms" x="${8 + i * 12}" y="${56 - h}" width="8" height="${h}" rx="2"/>`).join('') + '<path class="pd-trait" d="M88 14v30l8-7 6 12 5-2-6-12h11z"/>'),
    // 09 : 40 créations (16 vidéos, 10 carrousels, 8 posts, 6 stories)
    S(Array.from({length: 40}, (_, i) => `<rect class="pd-page" style="--d:${Math.floor(i / 10) * 90}ms;fill-opacity:0.3" x="${6 + (i % 10) * 11}" y="${6 + Math.floor(i / 10) * 13}" width="8" height="10" rx="1.5"/>`).join('')),
    // 10 : 217 fiches, 208 remplies
    S(Array.from({length: 217}, (_, i) => `<circle class="pd-pt${i < 208 ? ' on' : ''}" style="--d:${Math.floor(i / 31) * 60}ms" cx="${5 + (i % 31) * 3.6}" cy="${6 + Math.floor(i / 31) * 7.6}" r="1.3"/>`).join('')),
    // 11 : une preuve par exigence
    S([12, 26, 40].map((y, i) => `<rect class="pd-page" style="--d:${i * 100}ms" x="28" y="${y - 5}" width="10" height="10" rx="2"/><path class="pd-trait" d="M30 ${y}l2.5 2.5 4-4.5"/><path class="pd-ligne" style="--d:${i * 100 + 150}ms" d="M46 ${y}h${[44, 36, 40][i]}"/>`).join('')),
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
