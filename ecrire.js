/* Écrire : carrousel du post LinkedIn et boîte mail */
(function(){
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

/* Écrire : onglets */
(function(){
  const tabs = [...document.querySelectorAll('.ec-onglet')];
  if (!tabs.length) return;
  function choisir(t, focus){
    tabs.forEach(x => { const on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    if (focus) t.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => choisir(t));
    t.addEventListener('keydown', ev => {
      if (ev.key === 'ArrowRight') choisir(tabs[(i + 1) % tabs.length], true);
      if (ev.key === 'ArrowLeft') choisir(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });
})();

/* Écrire · LinkedIn : la lame survolée s'ouvre */
(function(){
  const lames = [...document.querySelectorAll('.li-lame')];
  const ouvrir = l => lames.forEach(x => { x.classList.toggle('is-on', x === l); x.setAttribute('aria-pressed', x === l); });
  lames.forEach(l => { l.addEventListener('mouseenter', () => ouvrir(l)); l.addEventListener('click', () => ouvrir(l)); l.addEventListener('focus', () => ouvrir(l)); });
})();
