/* Parcours : la ligne de métro (une station par expérience, formation en ligne parallèle, bagage) */
(function(){
  const sec = document.getElementById('parcours');
  if (!sec) return;
  const tl = sec.querySelector('ol.timeline');
  const items = tl ? [...tl.querySelectorAll('.timeline__item')].reverse() : [];
  if (items.length < 2) return;
  const en = () => document.body.dataset.lang === 'en';

  // du plus ancien au plus récent : Figures Publiques, Adestan, PréO, Erhart, ABK, ITGREEN
  const UNIVERS = [
    ['Journalisme', 'Journalism', '#D8453B'],
    ['RH', 'HR', '#7B6CD9'],
    ['Culture', 'Culture', '#E39A2D'],
    ['Artisanat', 'Craft', '#A0703F'],
    ['Rénovation', 'Renovation', '#3E7CB1'],
    ['IT et e-commerce', 'IT and e-commerce', '#17A85A'],
  ];
  const n = items.length;
  const data = items.map((it, i) => {
    const u = UNIVERS[i] || UNIVERS[UNIVERS.length - 1];
    return {
      li: it,
      when: it.querySelector('.timeline__when'),
      body: it.querySelector('.timeline__body'),
      nom: it.querySelector('.timeline__co'),
      logo: it.querySelector('.timeline__logos img'),
      tags: [...it.querySelectorAll('.timeline__tags span')],
      u
    };
  });

  const metro = document.createElement('div');
  metro.className = 'pm';
  metro.style.setProperty('--n', n);
  metro.innerHTML = `
    <div class="pm-defile">
      <div class="pm-plan">
        <div class="pm-ligne" aria-hidden="true">${data.slice(1).map(d => `<span style="--c:${d.u[2]}"></span>`).join('')}</div>
        <div class="pm-stations" role="tablist"></div>
        <div class="pm-formation" aria-hidden="false"></div>
      </div>
    </div>
    <div class="pm-fiche" role="tabpanel"></div>
    <div class="pm-bagage"><p class="pm-bagage__titre"></p><div class="pm-bagage__liste"></div></div>`;
  tl.before(metro);
  tl.classList.add('pm-cache');

  const stations = metro.querySelector('.pm-stations');
  const fiche = metro.querySelector('.pm-fiche');
  data.forEach((d, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pm-station';
    b.setAttribute('role', 'tab');
    b.style.setProperty('--c', d.u[2]);
    b.dataset.i = i;
    stations.appendChild(b);
    // la fiche reprend le vrai contenu (liens et boutons « Voir les créations » gardent leurs écouteurs)
    const carte = document.createElement('div');
    carte.className = 'pm-carte';
    carte.style.setProperty('--c', d.u[2]);
    carte.innerHTML = '<p class="pm-carte__haut"><span class="pm-carte__quand"></span><span class="pm-carte__univers"></span></p>';
    carte.querySelector('.pm-carte__quand').appendChild(d.when);
    carte.appendChild(d.body);
    fiche.appendChild(carte);
    d.carte = carte; d.btn = b;
  });

  // formation : segments placés sous les stations correspondantes
  const edu = [...sec.querySelectorAll('.edu-inline__list li')];
  const form = metro.querySelector('.pm-formation');
  const eduAsc = edu.slice().reverse(); // DUT, Bachelor, Master
  const colsAsc = ['1', '3', '5 / 7']; // DUT sous 2021, Bachelor sous 2023, Master entre ABK et ITGREEN
  form.innerHTML = '<span class="pm-form-ligne" aria-hidden="true"></span><span class="pm-form-titre"></span>';
  eduAsc.forEach((li, k) => {
    const s = document.createElement('div');
    s.className = 'pm-form';
    s.style.gridColumn = colsAsc[k] || '1';
    const t = li.querySelector('strong'), e = li.querySelector('em'), y = li.querySelector('span');
    s.innerHTML = `<span class="pm-form__pt" aria-hidden="true"></span><span class="pm-form__txt"><b></b><span></span></span>`;
    s.querySelector('b').appendChild(t.cloneNode(true));
    s.querySelector('.pm-form__txt > span').textContent = `${y.textContent} · ${e.textContent}`;
    form.appendChild(s);
  });
  const eduBloc = sec.querySelector('.edu-inline');
  if (eduBloc) eduBloc.classList.add('pm-cache');

  let actif = n - 1;
  function peindre(){
    data.forEach((d, i) => {
      const nom = d.nom ? d.nom.textContent.replace(/↗/g, '').replace(/\s+/g, ' ').trim() : '';
      d.btn.innerHTML = `<span class="pm-station__an">${d.when.textContent.replace('→', '→ ').trim()}</span><span class="pm-station__pt" aria-hidden="true"></span><span class="pm-station__nom">${nom}</span><span class="pm-station__u">${d.u[en() ? 1 : 0]}</span>`;
      d.carte.querySelector('.pm-carte__univers').textContent = d.u[en() ? 1 : 0];
    });
    const fz = metro.querySelector('.pm-formation'); fz.setAttribute('aria-label', en() ? 'Education' : 'Formation'); fz.querySelector('.pm-form-titre').textContent = en() ? 'Education' : 'Formation';
    choisir(actif, false);
  }
  function choisir(i, focus){
    actif = Math.max(0, Math.min(n - 1, i));
    data.forEach((d, k) => {
      const on = k === actif;
      d.btn.classList.toggle('is-on', on);
      d.btn.classList.toggle('is-passe', k < actif);
      d.btn.setAttribute('aria-selected', on);
      d.btn.tabIndex = on ? 0 : -1;
      d.carte.classList.toggle('is-on', on);
    });
    metro.querySelectorAll('.pm-ligne span').forEach((s, k) => s.classList.toggle('is-a-venir', k >= actif));
    // bagage : toutes les compétences gagnées jusqu'à cette station
    const vus = new Map();
    data.slice(0, actif + 1).forEach((d, k) => d.tags.forEach(t => {
      const cle = t.textContent.trim().toLowerCase();
      if (!vus.has(cle)) vus.set(cle, {txt: t.textContent.trim(), c: d.u[2], neuf: k === actif});
    }));
    metro.querySelector('.pm-bagage__titre').innerHTML = en()
      ? `In my luggage <b>${vus.size}</b> skills`
      : `Dans mon bagage <b>${vus.size}</b> compétences`;
    metro.querySelector('.pm-bagage__liste').innerHTML = [...vus.values()].map(v => `<span class="${v.neuf ? 'is-neuf' : ''}" style="--c:${v.c}">${v.txt}</span>`).join('');
    if (focus) data[actif].btn.focus();
    const def = metro.querySelector('.pm-defile');
    const b = data[actif].btn;
    if (def.scrollWidth > def.clientWidth) def.scrollTo({left: b.offsetLeft - def.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth'});
  }
  stations.addEventListener('click', e => { const b = e.target.closest('.pm-station'); if (b) choisir(+b.dataset.i, false); });
  stations.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { choisir(actif + 1, true); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { choisir(actif - 1, true); e.preventDefault(); }
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setTimeout(peindre, 0)));
  peindre();
})();
