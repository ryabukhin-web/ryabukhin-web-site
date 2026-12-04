export const navItems = [
  { href: "/", label: "Главная" },
  { href: "/blog", label: "Блог" },
  { href: "/about", label: "Об авторе" },
  { href: "/projects", label: "Работы" }, // было /portfolio/
  { href: "/contacts", label: "Контакты" },
] as const;

export type StackCategory = {
  title: string;
  items: string[];
};

export const stack: StackCategory[] = [
  {
    title: 'Языки',
    items: ['TypeScript', 'JavaScript', 'HTML', 'CSS/SCSS'],
  },
  {
    title: 'Фреймворки и библиотеки',
    items: ['React', 'Next.js', 'Vue', 'Svelte'],
  },
  {
    title: 'Инструменты',
    items: ['Vite', 'Webpack', 'Git', 'Figma', 'Docker'],
  },
  {
    title: 'Практики',
    items: ['Accessibility (a11y)', 'Performance', 'Адаптивная вёрстка', 'Тестирование'],
  },
  {
    title: 'Backend / смежное',
    items: ['Node.js', 'REST API', 'WordPress', 'PostgreSQL'],
  },
  {
    title: 'Процессы',
    items: ['Code Review', 'CI/CD', 'Agile/Scrum', 'Документация'],
  },
];

export const about = {
  paragraphs: [
    'Привет, меня зовут Никита Рябухин.',
  ],
  link: { href: '/about', label: 'Подробнее' },
};

export default {
  name: "Никита Рябухин",
  role: "Frontend-разработчик",
  status: "Открыт к предложениям",
  heroText:
    "Строю быстрые и доступные интерфейсы. 6+ лет в веб-разработке. Открыт к full-time и контракту.",
  email: "ryabukhinikita@yandex.ru",
  phone: "+7 (926) 203-22-19",
  github: "https://github.com/ryabuhkin-web",
  telegram: "https://t.me/ryabuhkin-web",
  resumeUrl: "/resume.pdf",
  url: "https://ryabuhkin-web.ru",
  logo: "/images/logo.png",
  hero: {
    title: "Frontend-разработчик · React / TypeScript",
    text: "Строю быстрые и доступные интерфейсы. 10+ лет в веб-разработке. Открыт к full-time и контракту.",
    primaryCta: { label: "Скачать резюме", href: "/resume.pdf" },
    secondaryCta: { label: "Проекты", href: "/projects" },
  },
};
