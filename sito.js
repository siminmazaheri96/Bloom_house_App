/* Bloom House: website (sito.html). The menu is read from menu-dati.js, the same data as the app. */
'use strict';
{
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const eur = n => n.toLocaleString('it-IT', {style:'currency', currency:'EUR'});
  let cat = CATS[0].id;
  /* prices changed by the staff in the app are used here too (same browser) */
  let saved = null; try { saved = JSON.parse(localStorage.getItem('tc-demo-v5') || 'null'); } catch (e) {}
  if (saved) PRODUCTS.forEach(p => { if (saved.prices && saved.prices[p.id]) p.price = saved.prices[p.id]; if (saved.available && saved.available[p.id] === false) p.available = false; });
  const draw = () => {
    $('#menu-app').innerHTML = `<div class="g-cats s-cats" role="tablist" aria-label="Categorie">${CATS.filter(c => !c.custom).map(c => { const p = PRODUCTS.find(x => x.cat === c.id);
        return `<button role="tab" class="g-cat ${c.id === cat ? 'on' : ''}" data-c="${c.id}" aria-selected="${c.id === cat}"><span class="g-cat-ph"><img src="${p.photo}" alt=""></span><span>${esc(c.name)}</span></button>`; }).join('')}</div>
      <div class="s-menu">${PRODUCTS.filter(p => p.cat === cat && p.available).map(p => `<article class="s-dish"><img src="${p.photo}" alt="${esc(p.name)}" loading="lazy">
        <div><h3>${esc(p.name)}<span>${eur(p.price)}</span></h3><p>${esc(p.desc)}</p></div></article>`).join('')}</div>`;
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; draw(); } });
  draw();
  $('#s-foot').textContent = `© ${new Date().getFullYear()} Bloom House · P. IVA IT01234567890`;
}
