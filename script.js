const $ = s => document.querySelector(s);
const burger = $('.burger'), nav = $('nav');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $('header').classList.toggle('scrolled', scrollY > 10);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(e => io.observe(e));
  const co = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    co.unobserve(e.target);
    const end = +e.target.dataset.count, from = end > 100 ? end - 40 : 0, t0 = performance.now();
    const tick = t => {
      const p = Math.min(1, (t - t0) / 1200);
      e.target.textContent = Math.round(from + (end - from) * p);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }));
  document.querySelectorAll('[data-count]').forEach(e => co.observe(e));
} else document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'));
const form = $('#enquiry');
if (form) {
  const wanted = new URLSearchParams(location.search).get('product');
  if ([...$('#product').options].some(o => o.value === wanted)) $('#product').value = wanted;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    data.set('Product', $('#product').selectedOptions[0].text);
    const body = [...data].map(([k, v]) => `${k}: ${v || '-'}`).join('\n');
    location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('Website enquiry - ' + data.get('Product'))}&body=${encodeURIComponent(body)}`;
  });
}
