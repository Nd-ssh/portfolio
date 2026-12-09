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

})();


/* Écrire : afficher les autres articles */
(function(){
  const b = document.querySelector('.som__plus');
  if (!b) return;
  b.addEventListener('click', () => {
    document.querySelectorAll('.som-art[hidden]').forEach(li => li.hidden = false);
    b.remove();
  });
})();

/* Écrire : la photo suit l'article survolé */
(function(){
  const imgs = [...document.querySelectorAll('.som__photo img')];
  if (!imgs.length) return;
  document.querySelectorAll('.som-art').forEach(li => {
    const montrer = () => {
      document.querySelectorAll('.som-art').forEach(x => x.classList.toggle('is-on', x === li));
      imgs.forEach((im, j) => im.classList.toggle('is-on', j === +li.dataset.i));
    };
    li.addEventListener('mouseenter', montrer);
    li.addEventListener('focusin', montrer);
  });
})();

/* Écrire · Emailing : l'email suit la ligne survolée et défile au survol */
(function(){
  const vue = document.querySelector('.mails__vue');
  if (!vue) return;
  const imgs = [...vue.querySelectorAll('img')], lis = [...document.querySelectorAll('.mails__liste li')];
  const actif = () => imgs.find(x => x.classList.contains('is-on'));
  function lancer(){
    const im = actif(), course = im.offsetHeight - vue.clientHeight;
    if (course <= 0) return;
    vue.style.setProperty('--y', -course + 'px');
    vue.style.setProperty('--dur', Math.max(2, course / 160).toFixed(1) + 's');
    vue.classList.add('is-defile');
  }
  const arreter = () => vue.classList.remove('is-defile');
  vue.addEventListener('mouseenter', lancer);
  vue.addEventListener('mouseleave', arreter);
  vue.addEventListener('click', () => vue.classList.contains('is-defile') ? arreter() : lancer());
  lis.forEach(li => {
    const montrer = () => {
      arreter();
      lis.forEach(x => x.classList.toggle('is-on', x === li));
      imgs.forEach((im, j) => im.classList.toggle('is-on', j === +li.dataset.i));
    };
    li.addEventListener('mouseenter', montrer);
    li.querySelector('button').addEventListener('click', montrer);
    li.addEventListener('focusin', montrer);
  });
})();
