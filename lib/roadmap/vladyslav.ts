import type { PersonRoadmap, Stage, Summary } from './types'

const stagesUk: Stage[] = [
  {
    step: 'Beginner',
    title: 'Етап 1: Shopify Intern · Beginner (парт-тайм)',
    dates: '🗓 17 березня → 1 липня 2025',
    sp: 'Тижневе навантаження: 20 SP',
    stack: 'CSS · Liquid · Tailwind',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'Базові операції: commit, push, pull, branch, checkout, merge',
        'Backfilling — по детальних інструкціях, спільно з Мішою на дзвінках',
      ]},
      { icon: '🎨', title: 'Робота з темами', items: [
        'Сніппети: розробка з нуля, редагування, баг-фікси (прості)',
        'Секції: редагування, баг-фікси (прості)',
      ]},
      { icon: '🤖', title: 'AI-інструменти', items: [
        'ChatGPT (chat) · Claude (chat)',
      ]},
    ],
    businessTasks: [
      'Вивчав платформу Shopify та особливості Liquid',
      'Входив у розробку: знайомство з робочими процесами агенції, кодовою базою та інструментами команди',
      'Виконував перші реальні задачі під керівництвом ментора',
    ],
    projects: 'artrethought · draft-theme · sleepsharm · pipekit · kica-books · healthy&active',
  },
  {
    step: '3+ місяці',
    title: 'Етап 2: Junior Shopify Developer · Випробувальний період · 3+ місяців (фул-тайм)',
    dates: '🗓 1 липня → 1 жовтня 2025',
    sp: 'Тижневе навантаження: 35 SP',
    stack: 'CSS · Liquid · Tailwind · JS',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'Базові операції: commit, push, pull, branch, checkout, merge',
        'Вирішення конфліктів',
        'Backfilling — по інструкціях самостійно, з одним внутрішнім репозиторієм',
      ]},
      { icon: '🎨', title: 'Робота з темами', items: [
        'Сніппети: середньої складності',
        'Секції: середньої складності',
      ]},
      { icon: '🤖', title: 'AI-інструменти', items: [
        'ChatGPT (chat) · Claude (chat) · Gemini (chat) · GitHub Copilot · Codex (repo)',
      ]},
      { icon: '🔍', title: 'Rich Snippets / Schema', items: [
        'Фікс невалідних схем та помилок',
      ]},
      { icon: '⚡', title: 'Core Web Vitals', items: [
        'Accessibility: alt-теги, ARIA-мітки, color contrast, focus states',
        'LCP: lazy loading зображень',
        'CLS: width/height атрибути на img',
      ]},
      { icon: '💬', title: 'Комунікація', items: [
        'Участь в daily мітінгах',
        'Комунікація з менеджерами',
        'Робота з роадмепом',
      ]},
    ],
    businessTasks: [
      'Покращення SEO-видимості магазинів через фікс невалідних schema → вища позиція в Google',
      'Прискорення завантаження сторінок (LCP, CLS) → зменшення bounce rate',
      'Поліпшення доступності (a11y) — охоплення ширшої аудиторії',
    ],
    projects: 'crockettcoffee · draft-theme · sleepsharm · extreame-retrains · healthy&active',
  },
  {
    step: '6+ місяців',
    title: 'Етап 3: Junior Shopify Developer · 6+ місяців',
    dates: '🗓 1 жовтня 2025 → 1 січня 2026',
    sp: 'Тижневе навантаження: 35 SP',
    stack: 'CSS · Liquid · Tailwind · JS · Vite · Webpack · Gulp',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'commit, push, pull, branch, checkout, merge, cherry-pick, revert',
        'Claude Review / GitHub Copilot',
        'Вирішення конфліктів',
        "Участь в код-рев'ю",
        'Backfilling самостійно (без інструкцій): з внутрішнім репо, та з двома (зовнішній + внутрішній) — з Buddy і без',
        'Сетап CI/CD Buddy — 2 рази',
        'GitHub Insights / Network',
      ]},
      { icon: '🎨', title: 'Робота з темами', items: [
        'Сніппети: різної складності',
        "Секції: різної складності з використанням метафілдів та метаоб'єктів, каруселі, кастомізація сторонніх віджетів",
      ]},
      { icon: '🤖', title: 'AI-інструменти', items: [
        'ChatGPT (chat) · Claude (chat) · Claude Code (Pro) · Cursor · GitHub Copilot · Codex (repo)',
      ]},
      { icon: '🔍', title: 'Rich Snippets / Schema', items: [
        'Фікс невалідних схем та помилок',
        'Імплементація відсутніх схем — всі види згідно з документацією Google Developers',
      ]},
      { icon: '🧩', title: 'Shopify Extensions', items: [
        'Theme Extension: Load More',
        'Theme Extension: Customer Portal (Recharge)',
        'Checkout UI Extension: B2B Banner',
        'Customer UI Extension: Discount Banner',
      ]},
      { icon: '⚡', title: 'Core Web Vitals', items: [
        'Accessibility: alt-теги, ARIA-мітки, color contrast, focus states',
        'LCP: lazy loading зображень',
        'CLS: width/height атрибути на img',
        'Performance: загальна оптимізація',
      ]},
      { icon: '💬', title: 'Комунікація', items: [
        'Участь в daily мітінгах',
        'Комунікація з менеджерами',
        'Постановка та планування задач в ClickUp',
        'Робота з роадмепом',
      ]},
    ],
    businessTasks: [
      'Customer Portal на Recharge — самообслуговування підписників, зменшення навантаження на саппорт та зниження churn',
      'Load More у каталозі — спрощений перегляд товарів, зростання глибини сесії',
      'B2B Banner у Checkout — комунікація з оптовими клієнтами, стимулювання повторних замовлень',
      'Discount Banner у Customer Account — підштовхування до повторних покупок',
      "Метаоб'єкти для контенту — мерчанти редагують секції самостійно, без розробника (економія часу команди)",
      'Імплементація rich snippets → вища CTR з пошуку Google',
      'Автоматизація деплою через CI/CD Buddy — швидші релізи, менше помилок у проді',
    ],
    projects: 'gotec · crockettcoffee · draft-theme · sleepsharm · extreame-retrains · healthy&active · hootir · moro · thewoolcompany · luckyreef',
  },
  {
    step: '9+ місяців',
    title: 'Етап 4: Junior Shopify Developer · 9+ місяців',
    dates: '🗓 1 січня → 1 квітня 2026',
    sp: 'Тижневе навантаження: 35 SP',
    stack: 'CSS · Liquid · Tailwind · JS · Vite · Webpack · Gulp',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'commit, push, pull, branch, checkout, merge, cherry-pick, revert',
        'Git Worktree',
        'Claude Review / GitHub Copilot',
        'Вирішення конфліктів',
        "Участь в код-рев'ю",
        'Backfilling самостійно (без інструкцій): з внутрішнім репо, та з двома (зовнішній + внутрішній) — з Buddy і без',
        'GitHub Insights / Network',
      ]},
      { icon: '🎨', title: 'Робота з темами', items: [
        'Сніппети: різної складності',
        "Секції: різної складності з використанням метафілдів та метаоб'єктів, каруселі, кастомізація сторонніх віджетів",
      ]},
      { icon: '🤖', title: 'AI-інструменти', items: [
        'ChatGPT (chat) · Claude (chat) · Claude Code (Max) · GitHub Copilot',
      ]},
      { icon: '🔍', title: 'Rich Snippets / Schema', items: [
        'Фікс невалідних схем та помилок',
        'Імплементація відсутніх схем — всі види згідно з документацією Google Developers',
      ]},
      { icon: '🧩', title: 'Shopify Extensions', items: [
        'Theme Extension: Cart Drawer — 3-рівневий tier bar · віджет рекомендацій товарів · мультивалютність · зміна контенту залежно від геолокації',
      ]},
      { icon: '⚡', title: 'Core Web Vitals', items: [
        'Accessibility: alt-теги, ARIA-мітки, color contrast, focus states',
        'LCP: lazy loading зображень',
        'CLS: width/height атрибути на img',
        'Performance: загальна оптимізація',
      ]},
      { icon: '💬', title: 'Комунікація', items: [
        'Участь в daily мітінгах',
        'Комунікація з менеджерами',
        'Постановка та планування задач в ClickUp',
        'Робота з роадмепом',
      ]},
      { icon: '🔬', title: 'A/B тестування', items: [
        'Підготовка коду теми та екстеншена / написання скриптів для A/B тестування в Intelligems',
      ]},
    ],
    businessTasks: [
      'Cart Drawer з 3-рівневим tier-баром — збільшення середнього чеку (AOV) через мотивацію «ще $X до знижки/безкоштовної доставки»',
      'Віджет рекомендацій товарів у Cart Drawer — cross-sell для росту AOV',
      'Мультивалютність — охоплення міжнародних покупців, ріст конверсії в нових ринках',
      'Локалізація контенту за геолокацією — персоналізація під регіон для зростання конверсії',
      'A/B тестування в Intelligems — дата-драйвен оптимізація конверсії, перевірка гіпотез',
      'Самостійна постановка та планування задач у ClickUp — автономність, краща координація з менеджерами',
    ],
    projects: 'gotec · draft-theme · sleepsharm · extreame-retrains · healthy&active · hootir · moro · thewoolcompany · luckyreef · boyzsh · midstatecontainers · great-oral-health',
  },
  {
    step: '1+ рік',
    title: 'Етап 5: Shopify Developer · 1+ рік',
    dates: '🗓 1 квітня 2026 → теперішній час',
    sp: 'Тижневе навантаження: 50 SP',
    stack: 'CSS · Liquid · Tailwind · JS · Vite · Webpack · Gulp',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'commit, push, pull, branch, checkout, merge, cherry-pick, revert',
        'Git Worktree',
        'Claude Review / GitHub Copilot',
        'Вирішення конфліктів',
        "Участь в код-рев'ю",
        'Backfilling самостійно (без інструкцій): з внутрішнім репо, та з двома (зовнішній + внутрішній) — з Buddy і без',
        'GitHub Insights / Network',
      ]},
      { icon: '🎨', title: 'Робота з темами', items: [
        'Розробка теми з нуля',
        'Сніппети: різної складності',
        "Секції: різної складності з використанням метафілдів та метаоб'єктів, каруселі, кастомізація сторонніх віджетів",
      ]},
      { icon: '🤖', title: 'AI-інструменти', items: [
        'ChatGPT (chat) · Claude (chat) · Claude Code (Max)',
      ]},
      { icon: '🔍', title: 'Rich Snippets / Schema', items: [
        'Фікс невалідних схем та помилок',
        'Імплементація відсутніх схем — всі види згідно з документацією Google Developers',
      ]},
      { icon: '🧩', title: 'Shopify Extensions', items: [
        'Theme Extension: Cart Drawer — 3-рівневий tier bar · віджет рекомендацій товарів · мультивалютність · зміна контенту залежно від геолокації',
        'Theme Extension: Bundle Customizer — кастомізація банерів',
        'Theme Extension: ZIP-код за геолокацією · розрахунок маршруту · пошук найближчого стору (Geolocation API + Google Roads API)',
        'Checkout UI Extension: 4 блоки + Gadget.app',
      ]},
      { icon: '⚡', title: 'Core Web Vitals', items: [
        'Accessibility: alt-теги, ARIA-мітки, color contrast, focus states',
        'LCP: lazy loading зображень',
        'CLS: width/height атрибути на img',
        'Performance: загальна оптимізація',
      ]},
      { icon: '💬', title: 'Комунікація', items: [
        'Участь в daily мітінгах',
        'Комунікація з менеджерами',
        'Постановка та планування задач в ClickUp',
        'Робота з роадмепом',
      ]},
      { icon: '🔬', title: 'A/B тестування', items: [
        'Підготовка коду теми та екстеншена / написання скриптів для A/B тестування в Intelligems',
      ]},
      { icon: '🧪', title: 'Тестування', items: [
        'E2E тести',
        'Unit тести',
      ]},
    ],
    businessTasks: [
      'Запуск нових магазинів під ключ — розробка тем з нуля',
      'Bundle Customizer — збільшення середнього чеку (AOV) через бандли товарів',
      'Геолокаційні фічі (ZIP, найближчий стор, маршрути) — конвертація онлайн-трафіку в офлайн-візити, критично для retail-бізнесу',
      'Checkout UI Extension + Gadget.app — кастомні фічі у чекауті для росту конверсії',
      'Запуск B2B-каналу для great-oral-health — новий канал продажу з вищим AOV',
      'Покриття Unit та E2E тестами — стабільність продакшна, менше hotfix-ів та регресій',
    ],
    projects: 'flexillect · gotec · draft-theme · sleepsharm · extreame-retrains · healthy&active · hootir · moro · thewoolcompany · luckyreef · boyzsh · midstatecontainers · great-oral-health · great-oral-health (B2B)',
  },
]

const summaryUk: Summary = {
  step: 'Загальний досвід',
  intro: {
    title: 'Загальний досвід',
    text: 'Підсумок професійних компетенцій та інструментів — згруповано за напрямками роботи.',
  },
  cards: [
    { icon: '🛠', title: 'Стек', items: [
      'CSS', 'Liquid', 'Tailwind', 'JavaScript', 'TypeScript',
      'React', 'Next.js', 'Vite', 'Webpack', 'Gulp',
    ]},
    { icon: '🌿', title: 'Git', items: [
      'commit, push, pull, branch, checkout, merge, cherry-pick, revert',
      'Git Worktree',
      'Вирішення конфліктів',
      "Участь в код-рев'ю (Claude Review / GitHub Copilot)",
      'Backfilling самостійно: внутрішній репо + двосторонній (зовнішній + внутрішній), з Buddy і без',
      'Сетап CI/CD Buddy',
      'GitHub Insights / Network',
    ]},
    { icon: '🎨', title: 'Робота з темами', items: [
      'Розробка теми з нуля',
      'Сніппети різної складності',
      "Секції різної складності з метафілдами та метаоб'єктами",
      'Каруселі',
      'Кастомізація сторонніх віджетів',
    ]},
    { icon: '🧩', title: 'Shopify Extensions', items: [
      'Theme Extension: Load More',
      'Theme Extension: Customer Portal (Recharge)',
      'Theme Extension: Cart Drawer — tier bar, рекомендації, мультивалютність, геолокація',
      'Theme Extension: Bundle Customizer',
      'Theme Extension: ZIP по геолокації + Google Roads API',
      'Checkout UI Extension: B2B Banner · 4 блоки + Gadget.app',
      'Customer UI Extension: Discount Banner',
    ]},
    { icon: '🤖', title: 'AI-інструменти', items: [
      'ChatGPT (chat)', 'Claude (chat)', 'Claude Code (Max)',
      'Gemini (chat)', 'Cursor', 'GitHub Copilot', 'Codex (repo)',
    ]},
    { icon: '🔍', title: 'Rich Snippets / Schema', items: [
      'Фікс невалідних схем та помилок',
      'Імплементація відсутніх схем — всі види згідно з документацією Google Developers',
    ]},
    { icon: '⚡', title: 'Core Web Vitals', items: [
      'Accessibility: alt-теги, ARIA-мітки, color contrast, focus states',
      'LCP: lazy loading зображень',
      'CLS: width/height атрибути на img',
      'Performance: загальна оптимізація',
    ]},
    { icon: '🧪', title: 'Тестування', items: [
      'E2E тести',
      'Unit тести',
      'A/B тестування в Intelligems — підготовка коду теми та екстеншена, скрипти',
    ]},
    { icon: '💬', title: 'Комунікація', items: [
      'Участь в daily мітінгах',
      'Комунікація з менеджерами',
      'Постановка та планування задач в ClickUp',
      'Робота з роадмепом',
    ]},
  ],
  projects: {
    icon: '🗂',
    title: 'Проєкти над якими працював',
    text: 'artrethought · draft-theme · sleepsharm · pipekit · kica-books · healthy&active · crockettcoffee · extreame-retrains · gotec · hootir · moro · thewoolcompany · luckyreef · boyzsh · midstatecontainers · great-oral-health · great-oral-health (B2B) · flexillect',
  },
}

const stagesEn: Stage[] = [
  {
    step: 'Beginner',
    title: 'Stage 1: Shopify Intern · Beginner (part-time)',
    dates: '🗓 March 17 → July 1, 2025',
    sp: 'Weekly load: 20 SP',
    stack: 'CSS · Liquid · Tailwind',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'Basic operations: commit, push, pull, branch, checkout, merge',
        'Backfilling — following detailed instructions, together with Misha on calls',
      ]},
      { icon: '🎨', title: 'Theme development', items: [
        'Snippets: building from scratch, editing, bug fixes (simple)',
        'Sections: editing, bug fixes (simple)',
      ]},
      { icon: '🤖', title: 'AI tools', items: [
        'ChatGPT (chat) · Claude (chat)',
      ]},
    ],
    businessTasks: [
      'Studied the Shopify platform and the specifics of Liquid',
      "Onboarding into development: getting familiar with the agency's workflows, codebase and team tools",
      "Completed first real tasks under a mentor's guidance",
    ],
    projects: 'artrethought · draft-theme · sleepsharm · pipekit · kica-books · healthy&active',
  },
  {
    step: '3+ months',
    title: 'Stage 2: Junior Shopify Developer · Probation period · 3+ months (full-time)',
    dates: '🗓 July 1 → October 1, 2025',
    sp: 'Weekly load: 35 SP',
    stack: 'CSS · Liquid · Tailwind · JS',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'Basic operations: commit, push, pull, branch, checkout, merge',
        'Resolving conflicts',
        'Backfilling — independently following instructions, with one internal repository',
      ]},
      { icon: '🎨', title: 'Theme development', items: [
        'Snippets: medium complexity',
        'Sections: medium complexity',
      ]},
      { icon: '🤖', title: 'AI tools', items: [
        'ChatGPT (chat) · Claude (chat) · Gemini (chat) · GitHub Copilot · Codex (repo)',
      ]},
      { icon: '🔍', title: 'Rich Snippets / Schema', items: [
        'Fixing invalid schemas and errors',
      ]},
      { icon: '⚡', title: 'Core Web Vitals', items: [
        'Accessibility: alt tags, ARIA labels, color contrast, focus states',
        'LCP: lazy loading images',
        'CLS: width/height attributes on img',
      ]},
      { icon: '💬', title: 'Communication', items: [
        'Participating in daily meetings',
        'Communicating with managers',
        'Working with the roadmap',
      ]},
    ],
    businessTasks: [
      "Improved stores' SEO visibility by fixing invalid schema → higher Google ranking",
      'Faster page loads (LCP, CLS) → reduced bounce rate',
      'Better accessibility (a11y) — reaching a wider audience',
    ],
    projects: 'crockettcoffee · draft-theme · sleepsharm · extreame-retrains · healthy&active',
  },
  {
    step: '6+ months',
    title: 'Stage 3: Junior Shopify Developer · 6+ months',
    dates: '🗓 October 1, 2025 → January 1, 2026',
    sp: 'Weekly load: 35 SP',
    stack: 'CSS · Liquid · Tailwind · JS · Vite · Webpack · Gulp',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'commit, push, pull, branch, checkout, merge, cherry-pick, revert',
        'Claude Review / GitHub Copilot',
        'Resolving conflicts',
        'Participating in code review',
        'Backfilling independently (no instructions): with an internal repo, and with two (external + internal) — with and without Buddy',
        'CI/CD Buddy setup — twice',
        'GitHub Insights / Network',
      ]},
      { icon: '🎨', title: 'Theme development', items: [
        'Snippets: varying complexity',
        'Sections: varying complexity using metafields and metaobjects, carousels, customization of third-party widgets',
      ]},
      { icon: '🤖', title: 'AI tools', items: [
        'ChatGPT (chat) · Claude (chat) · Claude Code (Pro) · Cursor · GitHub Copilot · Codex (repo)',
      ]},
      { icon: '🔍', title: 'Rich Snippets / Schema', items: [
        'Fixing invalid schemas and errors',
        'Implementing missing schemas — all types per Google Developers documentation',
      ]},
      { icon: '🧩', title: 'Shopify Extensions', items: [
        'Theme Extension: Load More',
        'Theme Extension: Customer Portal (Recharge)',
        'Checkout UI Extension: B2B Banner',
        'Customer UI Extension: Discount Banner',
      ]},
      { icon: '⚡', title: 'Core Web Vitals', items: [
        'Accessibility: alt tags, ARIA labels, color contrast, focus states',
        'LCP: lazy loading images',
        'CLS: width/height attributes on img',
        'Performance: general optimization',
      ]},
      { icon: '💬', title: 'Communication', items: [
        'Participating in daily meetings',
        'Communicating with managers',
        'Creating and planning tasks in ClickUp',
        'Working with the roadmap',
      ]},
    ],
    businessTasks: [
      'Customer Portal on Recharge — subscriber self-service, reduced support load and lower churn',
      'Load More in the catalog — easier product browsing, increased session depth',
      'B2B Banner in Checkout — communication with wholesale clients, encouraging repeat orders',
      'Discount Banner in Customer Account — nudging customers toward repeat purchases',
      "Metaobjects for content — merchants edit sections themselves, without a developer (saving the team's time)",
      'Rich snippets implementation → higher CTR from Google search',
      'Deploy automation via CI/CD Buddy — faster releases, fewer production errors',
    ],
    projects: 'gotec · crockettcoffee · draft-theme · sleepsharm · extreame-retrains · healthy&active · hootir · moro · thewoolcompany · luckyreef',
  },
  {
    step: '9+ months',
    title: 'Stage 4: Junior Shopify Developer · 9+ months',
    dates: '🗓 January 1 → April 1, 2026',
    sp: 'Weekly load: 35 SP',
    stack: 'CSS · Liquid · Tailwind · JS · Vite · Webpack · Gulp',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'commit, push, pull, branch, checkout, merge, cherry-pick, revert',
        'Git Worktree',
        'Claude Review / GitHub Copilot',
        'Resolving conflicts',
        'Participating in code review',
        'Backfilling independently (no instructions): with an internal repo, and with two (external + internal) — with and without Buddy',
        'GitHub Insights / Network',
      ]},
      { icon: '🎨', title: 'Theme development', items: [
        'Snippets: varying complexity',
        'Sections: varying complexity using metafields and metaobjects, carousels, customization of third-party widgets',
      ]},
      { icon: '🤖', title: 'AI tools', items: [
        'ChatGPT (chat) · Claude (chat) · Claude Code (Max) · GitHub Copilot',
      ]},
      { icon: '🔍', title: 'Rich Snippets / Schema', items: [
        'Fixing invalid schemas and errors',
        'Implementing missing schemas — all types per Google Developers documentation',
      ]},
      { icon: '🧩', title: 'Shopify Extensions', items: [
        'Theme Extension: Cart Drawer — 3-tier tier bar · product recommendations widget · multi-currency · content changes based on geolocation',
      ]},
      { icon: '⚡', title: 'Core Web Vitals', items: [
        'Accessibility: alt tags, ARIA labels, color contrast, focus states',
        'LCP: lazy loading images',
        'CLS: width/height attributes on img',
        'Performance: general optimization',
      ]},
      { icon: '💬', title: 'Communication', items: [
        'Participating in daily meetings',
        'Communicating with managers',
        'Creating and planning tasks in ClickUp',
        'Working with the roadmap',
      ]},
      { icon: '🔬', title: 'A/B testing', items: [
        'Preparing theme and extension code / writing scripts for A/B testing in Intelligems',
      ]},
    ],
    businessTasks: [
      'Cart Drawer with a 3-tier tier bar — higher average order value (AOV) via the "$X more to a discount/free shipping" incentive',
      'Product recommendations widget in Cart Drawer — cross-sell to grow AOV',
      'Multi-currency — reaching international shoppers, higher conversion in new markets',
      'Geolocation-based content localization — region personalization to boost conversion',
      'A/B testing in Intelligems — data-driven conversion optimization, hypothesis validation',
      'Independently creating and planning tasks in ClickUp — autonomy, better coordination with managers',
    ],
    projects: 'gotec · draft-theme · sleepsharm · extreame-retrains · healthy&active · hootir · moro · thewoolcompany · luckyreef · boyzsh · midstatecontainers · great-oral-health',
  },
  {
    step: '1+ year',
    title: 'Stage 5: Shopify Developer · 1+ year',
    dates: '🗓 April 1, 2026 → present',
    sp: 'Weekly load: 50 SP',
    stack: 'CSS · Liquid · Tailwind · JS · Vite · Webpack · Gulp',
    blocks: [
      { icon: '🌿', title: 'Git', items: [
        'commit, push, pull, branch, checkout, merge, cherry-pick, revert',
        'Git Worktree',
        'Claude Review / GitHub Copilot',
        'Resolving conflicts',
        'Participating in code review',
        'Backfilling independently (no instructions): with an internal repo, and with two (external + internal) — with and without Buddy',
        'GitHub Insights / Network',
      ]},
      { icon: '🎨', title: 'Theme development', items: [
        'Building a theme from scratch',
        'Snippets: varying complexity',
        'Sections: varying complexity using metafields and metaobjects, carousels, customization of third-party widgets',
      ]},
      { icon: '🤖', title: 'AI tools', items: [
        'ChatGPT (chat) · Claude (chat) · Claude Code (Max)',
      ]},
      { icon: '🔍', title: 'Rich Snippets / Schema', items: [
        'Fixing invalid schemas and errors',
        'Implementing missing schemas — all types per Google Developers documentation',
      ]},
      { icon: '🧩', title: 'Shopify Extensions', items: [
        'Theme Extension: Cart Drawer — 3-tier tier bar · product recommendations widget · multi-currency · content changes based on geolocation',
        'Theme Extension: Bundle Customizer — banner customization',
        'Theme Extension: ZIP code by geolocation · route calculation · nearest store search (Geolocation API + Google Roads API)',
        'Checkout UI Extension: 4 blocks + Gadget.app',
      ]},
      { icon: '⚡', title: 'Core Web Vitals', items: [
        'Accessibility: alt tags, ARIA labels, color contrast, focus states',
        'LCP: lazy loading images',
        'CLS: width/height attributes on img',
        'Performance: general optimization',
      ]},
      { icon: '💬', title: 'Communication', items: [
        'Participating in daily meetings',
        'Communicating with managers',
        'Creating and planning tasks in ClickUp',
        'Working with the roadmap',
      ]},
      { icon: '🔬', title: 'A/B testing', items: [
        'Preparing theme and extension code / writing scripts for A/B testing in Intelligems',
      ]},
      { icon: '🧪', title: 'Testing', items: [
        'E2E tests',
        'Unit tests',
      ]},
    ],
    businessTasks: [
      'Turnkey new store launches — building themes from scratch',
      'Bundle Customizer — higher average order value (AOV) through product bundles',
      'Geolocation features (ZIP, nearest store, routes) — converting online traffic into offline visits, critical for retail businesses',
      'Checkout UI Extension + Gadget.app — custom checkout features to grow conversion',
      'B2B channel launch for great-oral-health — a new sales channel with higher AOV',
      'Unit and E2E test coverage — production stability, fewer hotfixes and regressions',
    ],
    projects: 'flexillect · gotec · draft-theme · sleepsharm · extreame-retrains · healthy&active · hootir · moro · thewoolcompany · luckyreef · boyzsh · midstatecontainers · great-oral-health · great-oral-health (B2B)',
  },
]

const summaryEn: Summary = {
  step: 'Overview',
  intro: {
    title: 'Overview',
    text: 'A summary of professional skills and tools — grouped by area of work.',
  },
  cards: [
    { icon: '🛠', title: 'Stack', items: [
      'CSS', 'Liquid', 'Tailwind', 'JavaScript', 'TypeScript',
      'React', 'Next.js', 'Vite', 'Webpack', 'Gulp',
    ]},
    { icon: '🌿', title: 'Git', items: [
      'commit, push, pull, branch, checkout, merge, cherry-pick, revert',
      'Git Worktree',
      'Resolving conflicts',
      'Participating in code review (Claude Review / GitHub Copilot)',
      'Backfilling independently: internal repo + two-way (external + internal), with and without Buddy',
      'CI/CD Buddy setup',
      'GitHub Insights / Network',
    ]},
    { icon: '🎨', title: 'Theme development', items: [
      'Building a theme from scratch',
      'Snippets of varying complexity',
      'Sections of varying complexity with metafields and metaobjects',
      'Carousels',
      'Customization of third-party widgets',
    ]},
    { icon: '🧩', title: 'Shopify Extensions', items: [
      'Theme Extension: Load More',
      'Theme Extension: Customer Portal (Recharge)',
      'Theme Extension: Cart Drawer — tier bar, recommendations, multi-currency, geolocation',
      'Theme Extension: Bundle Customizer',
      'Theme Extension: ZIP by geolocation + Google Roads API',
      'Checkout UI Extension: B2B Banner · 4 blocks + Gadget.app',
      'Customer UI Extension: Discount Banner',
    ]},
    { icon: '🤖', title: 'AI tools', items: [
      'ChatGPT (chat)', 'Claude (chat)', 'Claude Code (Max)',
      'Gemini (chat)', 'Cursor', 'GitHub Copilot', 'Codex (repo)',
    ]},
    { icon: '🔍', title: 'Rich Snippets / Schema', items: [
      'Fixing invalid schemas and errors',
      'Implementing missing schemas — all types per Google Developers documentation',
    ]},
    { icon: '⚡', title: 'Core Web Vitals', items: [
      'Accessibility: alt tags, ARIA labels, color contrast, focus states',
      'LCP: lazy loading images',
      'CLS: width/height attributes on img',
      'Performance: general optimization',
    ]},
    { icon: '🧪', title: 'Testing', items: [
      'E2E tests',
      'Unit tests',
      'A/B testing in Intelligems — preparing theme and extension code, scripts',
    ]},
    { icon: '💬', title: 'Communication', items: [
      'Participating in daily meetings',
      'Communicating with managers',
      'Creating and planning tasks in ClickUp',
      'Working with the roadmap',
    ]},
  ],
  projects: {
    icon: '🗂',
    title: 'Projects I worked on',
    text: 'artrethought · draft-theme · sleepsharm · pipekit · kica-books · healthy&active · crockettcoffee · extreame-retrains · gotec · hootir · moro · thewoolcompany · luckyreef · boyzsh · midstatecontainers · great-oral-health · great-oral-health (B2B) · flexillect',
  },
}

export const vladyslavRoadmap: PersonRoadmap = {
  uk: { stages: stagesUk, summary: summaryUk },
  en: { stages: stagesEn, summary: summaryEn },
}
