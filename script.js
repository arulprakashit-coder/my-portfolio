// Basic interactivity: theme toggle, mobile menu, project modal, contact form handling
document.addEventListener('DOMContentLoaded', () => {
  // elements
  const themeToggle = document.getElementById('themeToggle');
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  const yearEl = document.getElementById('year');
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const projectButtons = document.querySelectorAll('[data-project]');
  const contactForm = document.getElementById('contactForm');
  const formNotice = document.getElementById('formNotice');
  const clearBtn = document.getElementById('clearBtn');

  // set year
  yearEl.textContent = new Date().getFullYear();

  // theme: persist in localStorage
  const applyTheme = (dark) => {
    document.documentElement.classList.toggle('dark', dark);
    themeToggle.textContent = dark ? '☀️' : '🌙';
    localStorage.setItem('prefersDark', dark ? '1' : '0');
  };

  const saved = localStorage.getItem('prefersDark');
  applyTheme(saved === '1');

  themeToggle.addEventListener('click', () => {
    applyTheme(!document.documentElement.classList.contains('dark'));
  });

  // mobile menu
  menuBtn?.addEventListener('click', () => {
    if (nav.style.display === 'flex') {
      nav.style.display = '';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '12px';
    }
  });

  // project modal content - add more details per project id
  const projectData = {
    taskify: {
      title: 'Taskify — Task Management App',
      body: `<p><strong>Summary:</strong> Full-stack task tracker with authentication, drag-and-drop lists and day/night themes.</p>
             <p><strong>Tech:</strong> React, Node.js, MongoDB, JWT, Framer Motion</p>
             <p><strong>Highlights:</strong> Offline support, optimistic UI updates, unit tests for core logic.</p>
             <p><a href="#" target="_blank">Live demo</a> · <a href="#" target="_blank">GitHub</a></p>`
    },
    eshop: {
      title: 'E-Shop Product Page (Clone)',
      body: `<p>Pixel-perfect clone with accessibility improvements and CSS-driven animations.</p>
             <p><strong>Tech:</strong> React, CSS Grid, IntersectionObserver for lazy loading.</p>
             <p><a href="#" target="_blank">Live demo</a> · <a href="#" target="_blank">GitHub</a></p>`
    },
    portfolio: {
      title: 'Personal Portfolio',
      body: `<p>This portfolio uses semantic HTML, progressive enhancement and a light weight JS layer for interactions.</p>
             <p><strong>Tech:</strong> HTML, CSS, Vanilla JS</p>
             <p><a href="#" target="_blank">GitHub</a></p>`
    }
  };

  function openProjectModal(key) {
    if (!projectData[key]) return;
    modalBody.innerHTML = `<h2>${projectData[key].title}</h2>${projectData[key].body}`;
    modal.setAttribute('aria-hidden', 'false');
  }

  projectButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const key = btn.getAttribute('data-project');
      openProjectModal(key);
    });
  });

  modalClose.addEventListener('click', () => modal.setAttribute('aria-hidden', 'true'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
  });

  // Simple contact form feedback (works with Formspree or any endpoint)
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    formNotice.textContent = 'Sending...';

    const formData = new FormData(contactForm);
    const action = contactForm.getAttribute('action');

    try {
      const res = await fetch(action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (res.ok) {
        formNotice.textContent = 'Thanks! Your message was sent.';
        contactForm.reset();
      } else {
        const data = await res.json().catch(()=>null);
        formNotice.textContent = data?.error ? `Error: ${data.error}` : 'Error sending message. Try again later.';
      }
    } catch (err) {
      formNotice.textContent = 'Network error. Please try again later.';
      console.error(err);
    }
  });

  clearBtn?.addEventListener('click', () => {
    contactForm.reset();
    formNotice.textContent = '';
  });
});