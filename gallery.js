document.querySelectorAll('.land').forEach(card=>{
 const art=card.querySelector('.landscape');
 card.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
   card.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   art.src=button.dataset.src;
   art.alt=button.getAttribute('aria-label');
 }));
});

const shots = document.querySelector('.shots');
if (shots) {
  const rail = shots.querySelector('.shot-rail');
  const cards = Array.from(rail.querySelectorAll('a'));
  const prev = shots.querySelector('.shot-controls .prev');
  const next = shots.querySelector('.shot-controls .next');
  const viewer = shots.querySelector('dialog');
  const photo = viewer.querySelector('img');
  const count = viewer.querySelector('output');
  const update = () => {
    prev.disabled = rail.scrollLeft < 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  };
  function move(direction) {
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const visible = Math.max(1, Math.floor((rail.clientWidth + step - cards[0].offsetWidth + 1) / step));
    rail.scrollBy({
      left: direction * step * visible,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  rail.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update);
  update();

  let current = 0;
  function show(index) {
    current = (index + cards.length) % cards.length;
    photo.src = cards[current].href;
    photo.alt = cards[current].querySelector('img').alt;
    count.textContent = (current + 1) + ' / ' + cards.length;
  }
  cards.forEach((card, i) => card.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  viewer.querySelector('.close').onclick = () => viewer.close();
  viewer.querySelector('.next').onclick = () => show(current + 1);
  viewer.querySelector('.prev').onclick = () => show(current - 1);
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });
  let start;
  photo.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  photo.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy))) show(current + (dx < 0 ? 1 : -1));
    start = null;
  }, {passive:true});
}
