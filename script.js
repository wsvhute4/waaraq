let cartCount = Number(localStorage.getItem('waraqCart') || 0);
function updateCart(){
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = cartCount);
}
updateCart();
document.querySelectorAll('.add-cart').forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    localStorage.setItem('waraqCart', cartCount);
    updateCart();
    const old = button.textContent;
    button.textContent = 'تمت الإضافة ✓';
    setTimeout(() => button.textContent = old, 1100);
  });
});
const bookGrid = document.querySelector('#bookGrid');
if (bookGrid) {
  const cards = [...bookGrid.querySelectorAll('.book-card')];
  const search = document.querySelector('#searchInput');
  const sort = document.querySelector('#sortSelect');
  const categoryInputs = [...document.querySelectorAll('input[name="category"]')];
  const count = document.querySelector('#resultCount');
  const empty = document.querySelector('#emptyState');
  const params = new URLSearchParams(location.search);
  const initialCategory = params.get('category');
  if (initialCategory) {
    const radio = categoryInputs.find(input => input.value === initialCategory);
    if (radio) radio.checked = true;
  }
  function filterBooks(){
    const term = (search?.value || '').trim().toLowerCase();
    const category = categoryInputs.find(input => input.checked)?.value || 'all';
    let visible = cards.filter(card => {
      const matchesCategory = category === 'all' || card.dataset.category === category;
      const matchesSearch = card.dataset.title.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
    if (sort?.value === 'low') visible.sort((a,b) => Number(a.dataset.price)-Number(b.dataset.price));
    if (sort?.value === 'high') visible.sort((a,b) => Number(b.dataset.price)-Number(a.dataset.price));
    cards.forEach(card => card.hidden = !visible.includes(card));
    visible.forEach(card => bookGrid.appendChild(card));
    count.textContent = visible.length;
    empty.hidden = visible.length !== 0;
  }
  search?.addEventListener('input', filterBooks);
  sort?.addEventListener('change', filterBooks);
  categoryInputs.forEach(input => input.addEventListener('change', filterBooks));
  filterBooks();
}
const contactForm = document.querySelector('#contactForm');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#formStatus').textContent = 'تم استلام رسالتك بنجاح، شكرًا لتواصلك معنا.';
  contactForm.reset();
});
