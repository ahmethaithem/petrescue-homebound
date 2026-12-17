document.querySelectorAll('.land').forEach(card=>{
 const art=card.querySelector('.landscape');
 card.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
   card.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   art.src=button.dataset.src;
   art.alt=button.getAttribute('aria-label');
 }));
});
