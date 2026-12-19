const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const toast = document.querySelector('#toast');
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  textarea.remove();
  return copied;
}

const emailLink = document.querySelector('.email-link');
emailLink?.addEventListener('click', async (event) => {
  const email = emailLink.dataset.email;
  if (!email) return;

  // Some in-app preview browsers cannot open mailto: links. Copying the
  // address gives the visitor a reliable result either way, while a normal
  // browser can still open their mail app from the same tap.
  try {
    const copied = await copyText(email);
    showToast(copied ? `Email copied: ${email}` : `Copy this email: ${email}`);
  } catch {
    showToast(`Copy this email: ${email}`);
  }

  if (window.location.protocol === 'file:') {
    event.preventDefault();
  }
});

const resumeText = `SIMRANJEET KAUR
Frontend UI Developer & Playwright Automation Engineer
Punjab, India
Email: simranjeetkaurtussar@gmail.com
GitHub: https://github.com/SimranjeetKaurTussar

PROFESSIONAL SUMMARY
Computer Science graduate with professional experience in web design, frontend UI
development and software quality assurance. Skilled in building responsive web
interfaces and reusable React components, and in supporting UI automation using
Playwright. Experienced with dashboards, e-commerce interfaces and enterprise web
applications. Detail-oriented, adaptable and comfortable collaborating with
cross-functional teams.

CORE SKILLS
Frontend & Web: HTML5, CSS3, JavaScript, React.js, basic Next.js
Styling & UI: SCSS, Tailwind CSS, Bootstrap, responsive web design, reusable components
Testing & QA: Playwright, UI automation, JSON-driven test suites, test case execution,
defect reproduction and verification
Tools & Workflow: Git, GitLab, Jira, VS Code, Chrome DevTools

PROFESSIONAL EXPERIENCE
Junior Software Engineer | SynOption | September 2026 - Present
- Work on UI automation and quality assurance for web-based financial applications
  using Playwright.
- Create, maintain and execute JSON-driven automated test cases and suites.
- Investigate test failures by checking locators, application behaviour, test data,
  timing and environment conditions.
- Use Jira and GitLab-based workflows to track tasks, manage code changes and support
  verification.

Web Designer / Frontend UI Developer | Antier Solutions | February 2025 - January 2026
- Developed responsive user interfaces and reusable React components for web applications.
- Built landing pages, validator/delegator dashboards, tables, forms, pop-ups and
  other interface modules.
- Worked with React.js, JavaScript, HTML, CSS, SCSS, Tailwind CSS and Bootstrap.
- Contributed to blockchain and exchange-related platforms, dashboards and data-driven
  interface screens.

Web Designer | Capanicus | September 2023 - September 2024
- Developed and styled web pages and interface components using HTML, CSS and React.
- Worked on e-commerce interfaces, calling applications and internal dashboards.
- Created responsive layouts and reusable UI elements using SCSS, Tailwind CSS and
  Bootstrap.
- Collaborated with team members to implement and refine user-facing web designs.

EDUCATION & TRAINING
Bachelor of Technology (B.Tech) - Computer Science & Engineering | Completed 2023
MERN Stack Training | January 2025 - July 2025
`;

document.querySelector('.download-resume-button')?.addEventListener('click', () => {
  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Simranjeet-Kaur-Resume.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Résumé download started ✓');
});

document.querySelector('.print-button')?.addEventListener('click', () => {
  showToast('Opening print options…');
  window.setTimeout(() => window.print(), 150);
});
document.querySelector('#year').textContent = new Date().getFullYear();
