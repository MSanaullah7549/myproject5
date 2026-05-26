async function postRequest(url, data) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });
  return response.json();
}

async function handleContactForm(event) {
  event.preventDefault();
  const form = event.target;
  const data = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value,
  };

  const result = await postRequest('/api/contact', data);
  alert(result.message || 'Unable to submit message');
  if (result.message) form.reset();
}

async function handleAuthForm(event, url) {
  event.preventDefault();
  const form = event.target;
  const data = {};
  for (const field of form.elements) {
    if (field.name) data[field.name] = field.value;
  }

  const result = await postRequest(url, data);
  if (result.message) {
    alert(result.message);
    if (result.user) {
      window.location.href = '/dashboard.html';
    }
  } else if (result.errors) {
    alert(result.errors.map((error) => error.msg).join('\n'));
  }
}

async function bindForms() {
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) contactForm.addEventListener('submit', handleContactForm);

  const loginForm = document.querySelector('#loginForm');
  if (loginForm) loginForm.addEventListener('submit', (event) => handleAuthForm(event, '/api/auth/login'));

  const registerForm = document.querySelector('#registerForm');
  if (registerForm) registerForm.addEventListener('submit', (event) => handleAuthForm(event, '/api/auth/register'));

  const logoutButton = document.querySelector('#logoutBtn');
  if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
      const result = await postRequest('/api/auth/logout', {});
      if (result.message) window.location.href = '/';
    });
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}

window.addEventListener('DOMContentLoaded', bindForms);
