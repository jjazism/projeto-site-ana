/* ════════════════════════════════════════
   RH CONSULTORIA — script.js
   ════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── HAMBURGER ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // mobile dropdown toggle
  document.querySelectorAll('.nav-dropdown > a').forEach(link => {
    link.addEventListener('click', e => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        link.closest('.nav-dropdown').classList.toggle('open');
      }
    });
  });

  // close nav on regular link click
  document.querySelectorAll('.nav-links a:not(.nav-dropdown > a)').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ── NAV SCROLL ── */
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── SCROLL REVEAL ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ── SERVICES TABS ── */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.servicos-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });

  /* ── CONTACT FORM ── */
  const form   = document.getElementById('contatoForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn     = form.querySelector('.btn-submit');
    const btnText = btn.querySelector('.btn-text');
    const spinner = btn.querySelector('.spinner');

    // collect checked interests
    const interests = [...form.querySelectorAll('input[name="interesse"]:checked')]
      .map(cb => cb.value);

    const data = {
      nome:      form.nome.value,
      email:     form.email.value,
      empresa:   form.empresa.value,
      cargo:     form.cargo.value,
      servico:   form.servico.value,
      interesses: interests,
      mensagem:  form.mensagem.value,
    };

    // simple validation
    if (!data.nome || !data.email || !data.servico) {
      showStatus('error', 'Preencha os campos obrigatórios: Nome, E-mail e Serviço de interesse.');
      return;
    }
    if (!isValidEmail(data.email)) {
      showStatus('error', 'Por favor, insira um e-mail válido.');
      return;
    }

    // loading state
    btn.disabled = true;
    btnText.textContent = 'Enviando...';
    spinner.style.display = 'block';
    status.style.display = 'none';

    // simulate send (replace with your endpoint)
    await fakeSubmit(data);

    btn.disabled = false;
    btnText.textContent = 'Enviar Mensagem';
    spinner.style.display = 'none';

    showStatus('success', '✓ Mensagem enviada com sucesso! Entraremos em contato em breve.');
    form.reset();
  });

  function showStatus(type, msg) {
    status.className = 'form-status ' + type;
    status.style.display = 'flex';
    status.innerHTML = msg;
    status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function fakeSubmit(data) {
    console.log('Form data:', data);
    return new Promise(res => setTimeout(res, 1400));
  }

  /* ── WHATSAPP FLOATING BTN ── */
  // Pulse effect every 4s
  const waBtn = document.querySelector('.wa-float');
  if (waBtn) {
    setInterval(() => {
      waBtn.classList.add('pulse');
      setTimeout(() => waBtn.classList.remove('pulse'), 600);
    }, 4000);
  }

});
