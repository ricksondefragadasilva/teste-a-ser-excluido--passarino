// NAV scroll state
  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile menu
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  burger.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.15});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Animated counters
  const counters = document.querySelectorAll('.stat .num');
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const decimal = parseInt(el.dataset.decimal || 0);
      const suffix = el.dataset.suffix || '';
      let current = 0;
      const step = target / 60;
      const isDecimal = decimal > 0;
      const tick = () => {
        current += step;
        if(current >= target){
          el.textContent = (isDecimal ? target.toFixed(decimal) : Math.round(target)) + suffix;
          return;
        }
        el.textContent = (isDecimal ? current.toFixed(decimal) : Math.round(current)) + suffix;
        requestAnimationFrame(tick);
      };
      tick();
      counterIO.unobserve(el);
    });
  }, {threshold:.5});
  counters.forEach(c => counterIO.observe(c));

  // Gallery filter
  const tabs = document.querySelectorAll('.gtab');
  const figures = document.querySelectorAll('#galleryGrid figure');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      figures.forEach(f => {
        f.classList.toggle('show', cat === 'todos' || f.dataset.cat === cat);
      });
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight = null; });
      if(!isOpen){ item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });
