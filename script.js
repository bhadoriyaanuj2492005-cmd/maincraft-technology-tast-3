// Shared JavaScript for navigation, footer year, contact form and submissions.
const STORAGE_KEY = 'mainCraftContactSubmissions';

// Set the current year in every page footer.
document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Mobile navigation toggle.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });
}

function getSubmissions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error('Could not read saved submissions:', error);
    return [];
  }
}

// Contact form: validate input, then save the submission in LocalStorage.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    message: document.getElementById('message')
  };
  const errors = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    message: document.getElementById('messageError')
  };
  const status = document.getElementById('formStatus');

  function showError(field, message) {
    errors[field].textContent = message;
    fields[field].classList.toggle('invalid', Boolean(message));
    fields[field].setAttribute('aria-invalid', String(Boolean(message)));
  }

  Object.keys(fields).forEach((field) => {
    fields[field].addEventListener('input', () => showError(field, ''));
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = '';
    status.className = 'form-status';

    const values = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      message: fields.message.value.trim()
    };
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let isValid = true;

    if (!values.name) { showError('name', 'Please enter your name.'); isValid = false; }
    else showError('name', '');

    if (!values.email) { showError('email', 'Please enter your email address.'); isValid = false; }
    else if (!emailPattern.test(values.email)) { showError('email', 'Please enter a valid email address.'); isValid = false; }
    else showError('email', '');

    if (!values.message) { showError('message', 'Please enter a message.'); isValid = false; }
    else showError('message', '');

    if (!isValid) {
      status.textContent = 'Please correct the highlighted fields.';
      status.classList.add('failure');
      return;
    }

    const submission = { ...values, id: Date.now(), submittedAt: new Date().toISOString() };
    try {
      const submissions = getSubmissions();
      submissions.unshift(submission);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
      contactForm.reset();
      status.textContent = 'Your message was saved successfully! Visit the Submissions page to view it.';
      status.classList.add('success');
    } catch (error) {
      console.error('Could not save submission:', error);
      status.textContent = 'Unable to save your message. Please check your browser storage settings.';
      status.classList.add('failure');
    }
  });
}

// Render saved form entries on the Submissions page.
const submissionsList = document.getElementById('submissionsList');
if (submissionsList) {
  const count = document.getElementById('submissionCount');
  const clearButton = document.getElementById('clearSubmissions');

  function renderSubmissions() {
    const submissions = getSubmissions();
    count.textContent = `${submissions.length} saved message${submissions.length === 1 ? '' : 's'}`;
    submissionsList.replaceChildren();

    if (submissions.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const heading = document.createElement('h3');
      heading.textContent = 'No submissions yet';
      const paragraph = document.createElement('p');
      paragraph.textContent = 'Submit the contact form to see your saved messages here.';
      const link = document.createElement('a');
      link.className = 'btn btn-primary';
      link.href = 'contact.html';
      link.textContent = 'Go to Contact Form';
      empty.append(heading, paragraph, link);
      submissionsList.append(empty);
      return;
    }

    submissions.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'submission-card';
      const name = document.createElement('h3');
      name.textContent = item.name || 'Unnamed';
      const email = document.createElement('p');
      email.className = 'submission-email';
      email.textContent = item.email || '';
      const message = document.createElement('p');
      message.className = 'submission-message';
      message.textContent = item.message || '';
      const date = document.createElement('time');
      if (item.submittedAt) {
        const parsedDate = new Date(item.submittedAt);
        if (!Number.isNaN(parsedDate.getTime())) {
          date.dateTime = parsedDate.toISOString();
          date.textContent = `Submitted: ${parsedDate.toLocaleString()}`;
        }
      }
      card.append(name, email, message, date);
      submissionsList.append(card);
    });
  }

  clearButton.addEventListener('click', () => {
    const submissions = getSubmissions();
    if (submissions.length === 0) return;
    if (window.confirm('Are you sure you want to delete all saved submissions?')) {
      localStorage.removeItem(STORAGE_KEY);
      renderSubmissions();
    }
  });

  renderSubmissions();
}