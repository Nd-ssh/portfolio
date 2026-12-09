/* Écrire : carrousel du post LinkedIn et boîte mail */
(function(){
  document.querySelectorAll('.ec-li__doc').forEach(doc => {
    const piste = doc.querySelector('.ec-li__slides'), page = doc.querySelector('.ec-li__page');
    const n = +doc.dataset.n; let i = 0;
    const aller = d => { i = (i + d + n) % n; piste.style.transform = `translateX(${-i * 100}%)`; page.textContent = `${i + 1} / ${n}`; };
    doc.querySelector('.ec-li__nav--g').addEventListener('click', () => aller(-1));
    doc.querySelector('.ec-li__nav--d').addEventListener('click', () => aller(1));
    let x0 = null;
    doc.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive: true});
    doc.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) aller(dx < 0 ? 1 : -1); x0 = null; });
  });

  const img = document.getElementById('ec-mail-img');
  if (!img) return;
  const lecture = img.parentNode, stats = document.getElementById('ec-mail-stats');
  // l'email défile tout seul au survol (ou au toucher) au lieu de piéger la molette
  const tactile = matchMedia('(hover: none)').matches;
  const astuce = lecture.querySelector('.ec-mail__astuce');
  if (astuce && tactile) { astuce.dataset.en = 'Tap to scroll the email'; astuce.dataset.fr = "Touchez pour faire défiler l'email"; astuce.textContent = document.body.dataset.lang === 'en' ? astuce.dataset.en : astuce.dataset.fr; }
  function lancer(){
    const course = img.offsetHeight - (lecture.clientHeight - 20);
    if (course <= 0) return;
    lecture.classList.remove('is-retour');
    lecture.style.setProperty('--y', -course + 'px');
    lecture.style.setProperty('--dur', (course / 140).toFixed(1) + 's');
    lecture.classList.add('is-defile');
  }
  function arreter(){ lecture.classList.add('is-retour'); lecture.classList.remove('is-defile'); }
  if (!tactile) { lecture.addEventListener('mouseenter', lancer); lecture.addEventListener('mouseleave', arreter); }
  lecture.addEventListener('click', () => lecture.classList.contains('is-defile') ? arreter() : lancer());
  document.querySelectorAll('.ec-mail__item').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.ec-mail__item').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    const nom = b.querySelector('.ec-mail__cible span:last-child').textContent;
    img.src = `assets/realisations/itgreen-mailing-${b.dataset.m}.webp`;
    img.alt = (document.body.dataset.lang === 'en' ? 'ITGREEN emailing: ' : 'Emailing ITGREEN : ') + nom;
    img.removeAttribute('data-alt-en'); img.removeAttribute('data-alt-fr');
    arreter();
    stats.hidden = b.dataset.m !== 'collectivites';
  }));
})();

/* Piloter : une étude de cas ouverte à la fois */
(function(){
  document.querySelectorAll('.pl-case__row').forEach(b => b.addEventListener('click', () => {
    const c = b.parentElement, ouvrir = !c.classList.contains('is-open');
    document.querySelectorAll('.pl-case.is-open').forEach(x => { x.classList.remove('is-open'); x.querySelector('.pl-case__row').setAttribute('aria-expanded', 'false'); });
    if (ouvrir) { c.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
  }));
  /* Écrire : la photo suit l'article survolé */
  const cadre = document.querySelector('.som__cadre');
  if (!cadre) return;
  const imgs = [...cadre.children];
  document.querySelectorAll('.som-art').forEach(li => {
    const montrer = () => {
      document.querySelectorAll('.som-art').forEach(x => x.classList.toggle('is-on', x === li));
      imgs.forEach((im, j) => im.classList.toggle('is-on', j === +li.dataset.i));
    };
    li.addEventListener('mouseenter', montrer);
    li.addEventListener('focusin', montrer);
  });
})();
