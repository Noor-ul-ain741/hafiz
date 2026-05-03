// Small script: mobile nav toggle and smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', ()=>{
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if(navToggle && navLinks){
    navToggle.addEventListener('click', ()=> navLinks.classList.toggle('open'));
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
        if(navLinks) navLinks.classList.remove('open');
      }
    });
  });

  // Contact form handling (local-only simulation)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('cf-status');
  if(form && status){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      status.textContent = '';
      const name = form.name ? form.name.value.trim() : document.getElementById('name')?.value.trim();
      const email = form.email ? form.email.value.trim() : document.getElementById('email')?.value.trim();
      const message = form.message ? form.message.value.trim() : document.getElementById('message')?.value.trim();
      if(!name || !email || !message){ status.style.color='crimson'; status.textContent='Please fill all fields.'; return }
      status.style.color = 'var(--green-600)'; status.textContent = 'Sending...';
      setTimeout(()=>{
        status.textContent = 'Message sent. Thank you!';
        form.reset();
      },900);
    });
  }
});
