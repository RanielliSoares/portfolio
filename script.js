const projects = [
  {
    title: 'Portfolio pessoal',
    description: 'Base visual pronta para apresentar trajetoria, skills e contatos de forma clara.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/RanielliSoares/portfolio',
    demoUrl: '#',
  },
  {
    title: 'Aplicativo React Native',
    description: 'Projeto mobile alinhado com sua atuacao em interfaces e app multiplataforma.',
    stack: ['React Native', 'Mobile', 'API'],
    repoUrl: 'https://github.com/RanielliSoares/Proj_ReactNative_DankiCode',
    demoUrl: '#',
  },
  {
    title: 'Sistema web / estudos',
    description: 'Espaco para destacar sistemas, dashboards ou landing pages com deploy ao vivo.',
    stack: ['Web', 'UI', 'Backend'],
    repoUrl: 'https://github.com/RanielliSoares/JavaScript-DankiCode',
    demoUrl: '#',
  },
];

const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const projectsGrid = document.getElementById('projectsGrid');
const scrollProgressBar = document.getElementById('scrollProgressBar');

const preferredTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

setTheme(preferredTheme || (systemPrefersDark ? 'dark' : 'light'));
renderProjects();
initRevealObservers();
initScrollProgress();

themeToggle?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});

menuToggle?.addEventListener('click', () => {
  const isOpen = mobileNav.hasAttribute('data-open');

  if (isOpen) {
    mobileNav.removeAttribute('data-open');
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    return;
  }

  mobileNav.hidden = false;
  requestAnimationFrame(() => mobileNav.setAttribute('data-open', 'true'));
  menuToggle.setAttribute('aria-expanded', 'true');
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.removeAttribute('data-open');
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    mobileNav.removeAttribute('data-open');
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a0f16' : '#f4efe7');
}

function renderProjects() {
  if (!projectsGrid) {
    return;
  }

  projectsGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <div>
            <div class="project-meta">
              ${project.stack.map((tag) => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
          </div>
          <div class="project-links">
            <a class="button button-secondary" href="${project.repoUrl}" target="_blank" rel="noreferrer">Repositorio</a>
            <a class="button button-secondary" href="${project.demoUrl}" data-disabled="${project.demoUrl === '#' ? 'true' : 'false'}">Demo</a>
          </div>
        </article>
      `,
    )
    .join('');
}

function initRevealObservers() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 },
  );

  revealElements.forEach((element) => observer.observe(element));
}

function initScrollProgress() {
  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  };

  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
}
