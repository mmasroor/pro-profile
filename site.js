// Site behaviour (external file so the page can use a strict Content-Security-Policy)
if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = 'none'; } }
(function () {
  // Certifications
  var certs = [
    ['Claude Certified Architect – Foundations', 'Anthropic', '2026', 'AI', '#d97757'],
    ['AI Cybersecurity and Governance', 'Columbia+', '2026', 'CU', '#60a5fa'],
    ['AWS Certified Solutions Architect – Professional', 'Amazon Web Services', '2021', 'AWS', '#f59e0b'],
    ['AWS Certified Database – Specialty', 'Amazon Web Services', '2024', 'AWS', '#f59e0b'],
    ['AWS Certified Security – Specialty', 'Amazon Web Services', '2022', 'AWS', '#f59e0b'],
    ['AWS Certified Solutions Architect – Associate', 'Amazon Web Services', '2020', 'AWS', '#f59e0b'],
    ['Professional Cloud Architect', 'Google Cloud', '2023', 'GCP', '#34d399'],
    ['SAFe® 6 Practice Consultant (SPC)', 'Scaled Agile, Inc.', '2023', 'SAFe', '#2dd4bf'],
    ['SAFe® 6 Product Owner / Product Manager', 'Scaled Agile, Inc.', '2023', 'SAFe', '#2dd4bf'],
    ['SAFe® 6 Agilist', 'Scaled Agile, Inc.', '2023', 'SAFe', '#2dd4bf'],
    ['Certified ScrumMaster®', 'Scrum Alliance', '2013', 'CSM', '#a78bfa'],
    ['TOGAF® 9 Certified', 'The Open Group', '2010', 'TOG', '#818cf8'],
    ['ITIL® v3 Foundation', 'UK Office of Government Commerce', '', 'ITIL', '#f472b6'],
    ['Six Sigma Green Belt', 'DNV', '', '6σ', '#94a3b8']
  ];
  document.getElementById('certs').innerHTML = certs.map(function (c) {
    return '<div class="cert reveal"><div class="ic" style="background:' + c[4] + '">' + c[3] + '</div><div><h4>' + c[0] + '</h4><p>' + c[1] + (c[2] ? ' · ' + c[2] : '') + '</p></div></div>';
  }).join('');

  document.getElementById('yr').textContent = new Date().getFullYear();

  // duplicate marquee for seamless loop
  var t = document.getElementById('track'); t.innerHTML += t.innerHTML;

  // typed headline
  var phrases = [
    'I turn AI pilots into production value.',
    'I lead cloud transformation in regulated industries.',
    'I build high-performing global delivery teams.',
    'I connect executive strategy to engineering reality.'
  ];
  var el = document.getElementById('typed'), pi = 0, ci = 0, del = false;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = phrases[0]; }
  else (function tick() {
    var p = phrases[pi];
    el.textContent = p.slice(0, ci);
    if (!del && ci < p.length) { ci++; setTimeout(tick, 45); }
    else if (!del) { del = true; setTimeout(tick, 1900); }
    else if (ci > 0) { ci--; setTimeout(tick, 22); }
    else { del = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 300); }
  })();

  // nav state + mobile menu
  var nav = document.getElementById('nav'), links = document.getElementById('links');
  addEventListener('scroll', function () { nav.classList.toggle('scrolled', scrollY > 20); }, { passive: true });
  document.getElementById('burger').onclick = function () { links.classList.toggle('open'); };
  links.addEventListener('click', function () { links.classList.remove('open'); });

  // reveal + counters + active nav link
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(function (n) {
        var end = +n.dataset.count, suf = n.dataset.suffix || '', s = performance.now();
        (function step(now) {
          var k = Math.min(1, (now - s) / 1200);
          n.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf;
          if (k < 1) requestAnimationFrame(step);
        })(s);
      });
      io.unobserve(e.target);
    });
  }, { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(function (r) { io.observe(r); });

  var secs = document.querySelectorAll('section[id]');
  var so = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) links.querySelectorAll('a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(function (s) { so.observe(s); });
})();
