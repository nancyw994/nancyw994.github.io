(() => {
  const dragonLayer = document.querySelector('.floating-dragons');
  const works = document.querySelector('#work');
  if (!dragonLayer || !works) return;

  let frame = 0;
  const update = () => {
    frame = 0;
    dragonLayer.classList.toggle('is-visible', works.getBoundingClientRect().top <= window.innerHeight - 80);
  };
  const scheduleUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  update();
})();
