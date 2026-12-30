// Menu na mobilu
const prepinac = document.querySelector('.menu-prepinac');
const menu = document.querySelector('.menu');
if (prepinac && menu) {
  prepinac.addEventListener('click', () => {
    const otevrene = menu.classList.toggle('otevrene');
    prepinac.setAttribute('aria-expanded', otevrene);
  });
}

// Chybějící fotka (před nahráním portfolia) – ukáže šedé pole s názvem
document.querySelectorAll('.galerie img').forEach(img => {
  img.addEventListener('error', () => {
    const a = img.parentElement;
    a.classList.add('chybi');
    a.textContent = 'fotka ' + img.getAttribute('src').split('/').pop();
  });
});

// Lightbox pro galerie
const odkazy = [...document.querySelectorAll('.galerie a')];
if (odkazy.length) {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<img alt=""><button class="zavrit" aria-label="Zavřít">✕</button>' +
    '<button class="predchozi" aria-label="Předchozí">‹</button><button class="dalsi" aria-label="Další">›</button>';
  document.body.appendChild(box);
  const velka = box.querySelector('img');
  let i = 0;
  const ukaz = n => {
    i = (n + odkazy.length) % odkazy.length;
    velka.src = odkazy[i].href;
    velka.alt = odkazy[i].querySelector('img')?.alt || '';
  };
  odkazy.forEach((a, n) => a.addEventListener('click', e => {
    if (a.classList.contains('chybi')) { e.preventDefault(); return; }
    e.preventDefault(); ukaz(n); box.classList.add('otevrene');
  }));
  box.querySelector('.zavrit').onclick = () => box.classList.remove('otevrene');
  box.querySelector('.predchozi').onclick = () => ukaz(i - 1);
  box.querySelector('.dalsi').onclick = () => ukaz(i + 1);
  box.addEventListener('click', e => { if (e.target === box) box.classList.remove('otevrene'); });
  document.addEventListener('keydown', e => {
    if (!box.classList.contains('otevrene')) return;
    if (e.key === 'Escape') box.classList.remove('otevrene');
    if (e.key === 'ArrowLeft') ukaz(i - 1);
    if (e.key === 'ArrowRight') ukaz(i + 1);
  });
}
