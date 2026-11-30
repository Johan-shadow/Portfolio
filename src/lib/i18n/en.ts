// Single source of truth for every user-facing string on the site.
// Plain data only: no React and no imports, so both server and client
// components can import it without creating a circular dependency.

export const projectCategoryIds = ['custom', 'wordpress', 'ecommerce'] as const;
export type ProjectCategoryId = (typeof projectCategoryIds)[number];

export const en = {
  meta: {
    siteName: 'goweb City',
    titleTemplate: '%s | goweb City',
    siteTitle: 'goweb City | Web Design & Development Team',
    siteDescription:
      'We design and build fast, accessible websites with Next.js, React and WordPress — from the first idea to launch.',
    routes: {
      projects: {
        title: 'Projects | goweb City',
        description: 'Websites, online stores and dashboards designed and built by goweb City.',
      },
      order: {
        title: 'Order a website | goweb City',
        description: 'Order a custom-coded or WordPress website. We are with you from idea to handover.',
      },
      consult: {
        title: 'Free consultation | goweb City',
        description: 'Free website consultation: custom code or WordPress, realistic budget and timeline.',
      },
      notFound: {
        title: 'Page not found | goweb City',
        description: 'The page you are looking for does not exist.',
      },
    },
  },

  nav: {
    brand: { name: 'goweb City', tagline: 'Design & Development Team' },
    links: {
      home: 'Home',
      about: 'About us',
      team: 'Our team',
      contact: 'Contact us',
      projects: 'Projects',
      order: 'Order a site',
      consult: 'Consultation',
    },
    cta: 'Start a project',
  },

  common: {
    loadingAnimation: 'Preparing animation…',
  },

  home: {
    hero: {
      badge: 'Now is the time to order',
      titleTop: 'We build',
      titleSub: 'Websites & web apps',
      typewriter: [
        'We build your website from the ground up',
        'Or a clean, fast WordPress + Elementor site',
        'Your call — which one?',
      ],
      body: [
        'We are a small, driven team focused on modern web design and development. We stay with you from first idea to launch — whether you are starting a new business or growing an existing brand. Quality, simplicity and speed matter to us.',
        'And yes — the site you are looking at right now, the one you are using to reach us, was built with a lot of care and the same stack you see below.',
      ],
      techChips: ['Node.js', 'Tailwind', 'TypeScript', 'Next.js', 'React'],
      workCta: 'View projects',
      orderCta: 'Order a site',
      githubLabel: 'GitHub',
      telegramLabel: 'Telegram',
    },
    about: {
      headlineLead: 'Small team.',
      headlineAccent: 'Serious craft.',
      lede: 'Fast, accessible websites with a little personality — built to last longer than the launch.',
      body: [
        'goweb City is an independent web studio. We design and build modern sites and web apps — sometimes from a blank file, sometimes on top of a solid template.',
        'The goal is always the same: a clean result, an honest timeline and an interface that gets out of the way. We are a small team, so you talk to the people doing the work.',
      ],
      visual: {
        status: 'Available for new projects',
        monogram: 'WL',
        stackLabel: 'Core stack',
        stack: ['Next.js', 'React', 'TypeScript'],
        currentlyTitle: 'Currently building',
        currentlyText: 'A custom dashboard for a growing service team.',
        note: 'Design → build → launch',
        preview: {
          brand: 'goweb City',
          domain: 'goweb.city',
          nav: ['Work', 'About'],
          headline: 'Built to feel',
          accent: 'effortless.',
          body: 'Design, code and launch — one small team.',
          cta: 'Start a project',
        },
      },
      workCta: 'View our work',
      consultCta: 'Free consultation',
      stats: [
        { title: 'Clean, precise code', subtitle: 'Your site is built on tidy, maintainable code' },
        { title: 'Quality and guarantees', subtitle: 'Focused on the best possible user experience' },
        { title: 'Beyond borders', subtitle: 'We take your brand further than your neighbourhood' },
      ],
    },
    showcase: {
      title: 'Our work',
      description:
        'We are a small team with plenty to show: the technologies we love, the résumés of our people, and the projects we have built with care. Take a look — maybe the next one is yours.',
      tabs: { skills: 'Skills', resumes: 'Team résumés', projects: 'Portfolio' },
      skillGroups: [
        {
          title: 'Front-end development',
          items: [
            { key: 'html', label: 'HTML5' },
            { key: 'css', label: 'CSS3' },
            { key: 'javascript', label: 'JavaScript' },
            { key: 'typescript', label: 'TypeScript' },
            { key: 'react', label: 'React' },
            { key: 'next', label: 'Next.js' },
          ],
        },
        {
          title: 'Styling & interface',
          items: [
            { key: 'tailwind', label: 'Tailwind CSS' },
            { key: 'bootstrap', label: 'Bootstrap' },
            { key: 'sass', label: 'Sass' },
            { key: 'responsive', label: 'Responsive design' },
            { key: 'components', label: 'Component architecture' },
          ],
        },
        {
          title: 'Back-end & data',
          items: [
            { key: 'node', label: 'Node.js' },
            { key: 'api', label: 'REST APIs' },
            { key: 'postgres', label: 'PostgreSQL' },
            { key: 'prisma', label: 'Prisma' },
            { key: 'supabase', label: 'Supabase' },
          ],
        },
        {
          title: 'Tools & deployment',
          items: [
            { key: 'git', label: 'Git' },
            { key: 'github', label: 'GitHub' },
            { key: 'docker', label: 'Docker' },
            { key: 'vercel', label: 'Vercel' },
            { key: 'npm', label: 'npm' },
          ],
        },
        {
          title: 'Content management',
          items: [
            { key: 'wordpress', label: 'WordPress' },
            { key: 'elementor', label: 'Elementor' },
          ],
        },
      ],
      viewMore: 'View more',
      featuredTitle: 'Featured projects',
      resumes: {
        emptyTitle: 'Team résumés',
        emptyDescription:
          'We are putting our résumés together. In the meantime, get in touch and ask us anything — or explore the projects we have already shipped.',
        contactCta: 'Contact us',
        download: 'Download résumé',
        aboutMe: {
          name: 'goweb City',
          monogram: 'WC',
          fileType: 'PDF',
          focusLabel: 'Focus areas',
          role: 'Independent web studio',
          bio: [
            'We build fast, accessible websites and web apps with Next.js, React and TypeScript — from the first sketch to the final deploy.',
            'We care about clean code, honest timelines and interfaces that feel effortless. When we are not shipping, we are probably breaking a layout on purpose to learn why it works.',
          ],
          focus: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WordPress'],
          status: 'Open to new projects',
          githubCta: 'View our GitHub',
          resumeNote: 'Résumés are being updated. Ask us for the latest PDF.',
        },
      },
    },
    contact: {
      title: 'Get in touch',
      description:
        'Have a question, an idea or a project in mind? Send a message and we will get back to you. No forms lost in the void — a real person reads every one.',
      channelsTitle: 'Stay in touch',
      channelsDescription: 'Prefer a quick chat? Telegram is the fastest way to reach us.',
    },
  },

  footer: {
    cta: {
      eyebrow: 'A short conversation',
      titleLead: 'Have a project in mind?',
      titleAccent: 'Let us map the path together.',
      description:
        'Tell us what you are building. We will reply with honest next steps, a realistic timeline and no pressure.',
      telegram: 'Chat on Telegram',
      order: 'Start a project',
    },
    about: [
      'We design and develop modern websites for businesses that care about quality, speed and clarity.',
      'From a first landing page to a custom web app, we stay close to the work — and close to you.',
    ],
    status: 'Available for work',
    columns: {
      quickLinks: 'Quick links',
      services: 'Services',
      technologies: 'Technologies',
      contact: 'Contact me',
    },
    quickLinks: ['Home', 'Projects', 'About us', 'Skills', 'Contact us'],
    services: [
      'Web design & development',
      'E-commerce development',
      'Front-end development',
      'Custom web apps',
    ],
    telegramLabel: 'Telegram',
    githubLabel: 'GitHub',
    copyright: '© 2025 goweb City. All rights reserved.',
    builtWith: 'Built with',
    builtBy: 'by goweb City',
  },

  projects: {
    index: {
      badge: 'From idea to launch, we are with you',
      title: 'Our projects',
      description:
        'A selection of websites, online stores and dashboards we have designed and built. Each one started with a conversation and a clear plan.',
      filters: {
        all: 'All',
        custom: 'Custom development',
        wordpress: 'WordPress & Elementor',
        ecommerce: 'E-commerce',
      },
      count: (count: number) => `${count} projects shown`,
      orderCta: 'Order a site',
      consultCta: 'Free consultation',
    },
    categories: {
      custom: 'Custom development',
      wordpress: 'WordPress & Elementor',
      ecommerce: 'E-commerce',
    },
    card: { details: 'Details', viewSite: 'View site', github: 'GitHub' },
    gallery: {
      title: 'Image gallery',
      imageCount: (count: number) => `${count} images`,
      themeFilterLabel: 'Filter images by theme',
      themeLabel: 'Show by theme:',
      dark: 'Dark mode',
      light: 'Light mode',
      previous: 'Previous image',
      next: 'Next image',
      showMore: 'Show more images',
      showLess: 'Show fewer images',
      remaining: (count: number) => `${count} more`,
      imageAlt: (index: number, total: number, title: string) =>
        `Image ${index} of ${total} — ${title}`,
      thumbAlt: (index: number, title: string) => `Image ${index} — ${title}`,
      viewThumb: (index: number) => `View image ${index}`,
      thumbTitle: (index: number) => `Image ${index}`,
      unavailableTitle: 'Gallery unavailable',
      unavailableBody:
        'The images for this project were lost, removed, or cannot be displayed right now. The rest of the project details are still available.',
    },
    detail: {
      back: 'Back to projects',
      subtitle: 'Project details',
      about: 'About the project',
      features: 'Features & technical notes',
      featureOf: (index: number) => `Feature ${index} of this project`,
      viewSite: 'View live site',
      orderSimilar: 'Order a similar site',
      consult: 'Free consultation',
      previous: 'Previous project',
      next: 'Next project',
      metadataTitle: (title: string) => `${title} | goweb City`,
      metadataFallbackTitle: 'Project not found | goweb City',
      metadataFallbackDescription: 'Project details',
    },
    repoLabels: {
      frontend: 'Front-end repository',
      backend: 'Back-end repository',
      github: 'GitHub repository',
    },
    items: {
      biastore: {
        title: 'BiaStore',
        desc: 'A Persian-language online store for digital and gaming products, with a product catalogue, cart, wallet checkout and customer account.',
        longDesc:
          'BiaStore is a customer-focused storefront for a gaming products business. Visitors can browse categories and product pages, build a cart and wishlist, pay with their wallet, and track orders from a personal dashboard. The Next.js frontend consumes an Express REST API, uses Redux Toolkit for client state and SWR for data fetching, and links customer accounts to Steam identities through Steam sign-in and trade-link registration. The interface is fully right-to-left and supports light and dark themes.',
        techs: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'SWR', 'Node.js', 'Express', 'SQLite'],
        features: [
          'Store catalogue and product detail pages',
          'Cart, wishlist, checkout and order tracking',
          'Wallet, support tickets and customer account panel',
          'Steam sign-in and trade-link connection',
          'REST API integration with an Express backend',
          'Right-to-left Persian interface with light and dark themes',
        ],
        year: '2026',
      },
      'biastore-admin': {
        title: 'BiaStore Admin',
        desc: 'The BiaStore staff dashboard for products, orders, users, role-based access, inventory and Steam trade automation.',
        longDesc:
          'BiaStore Admin is the staff side of the same product. It manages products and orders, customer and staff accounts, and role-based access across four levels: admin, editor, viewer and customer. A dedicated Steam bot with sign-in and two-factor confirmation reads inventory, sends and receives trade offers, and confirms transactions. Item prices are fetched in USD from the public market and converted to Toman using the rate stored in the store settings. Trade-offer status is synchronised with Steam so sales accepted during a restart are not lost.',
        techs: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite', 'Steam TradeOfferManager'],
        features: [
          'Product, order and user management',
          'Four access levels: admin, editor, viewer and customer',
          'Steam bot with Steam Guard confirmation',
          'Automated inventory and trade-offer handling',
          'USD price fetching and Toman conversion',
          'Reports, settings and admin sync tools',
        ],
        year: '2026',
      },
      itsmify: {
        title: 'ITSMIFY',
        desc: 'An in-progress IT asset and service management system for recording employees, equipment and maintenance history.',
        longDesc:
          'ITSMIFY is an enterprise IT asset and service management system being developed for deployment at the Qom Province School Renovation Department. The current version covers employees and organisational units, hardware, software and network asset inventory, asset checkout and return with an immutable history, maintenance and inspection records, role-based dashboards, and personal employee profiles. Accounts are created by an admin, and users must change their temporary password on first sign-in; access to every page and API route is checked separately on the server. The project is still being completed and is not presented as a full ITIL 4 or ticketing implementation.',
        techs: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Tailwind CSS', 'Motion', 'Animate UI'],
        features: [
          'Employee and organisational unit management',
          'Hardware, software and network asset inventory',
          'Asset checkout, return and immutable history',
          'Maintenance, operation and inspection records',
          'Role-based admin and employee dashboards',
          'Jalali calendar and Persian right-to-left interface',
        ],
        year: '2026',
      },
      'developer-portfolio': {
        title: 'Personal Portfolio',
        desc: 'A developer portfolio built with the Next.js App Router, typed project pages, scroll animations and contact forms.',
        longDesc:
          'This portfolio is the site you are looking at right now. It is built with the Next.js App Router and presents the developer profile, selected projects, the team and contact routes. The interface uses Tailwind CSS, AOS scroll animations, Lottie assets and shared project-card and project-detail components. Project pages are statically generated from a typed data model, and the contact and project-request forms post to Next.js route handlers.',
        techs: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'AOS', 'Lottie', 'Nodemailer'],
        features: [
          'Server-rendered pages with the App Router',
          'Typed project data and static detail routes',
          'Custom Tailwind components and dark theme',
          'AOS scroll animations and Lottie assets',
          'Responsive, right-to-left layout',
          'Contact and project-request forms with email delivery',
        ],
        year: '2026',
      },
      'double-mountain': {
        title: 'Double Mountain',
        desc: 'A multi-page education website with more than 30 HTML, CSS, Tailwind CSS and JavaScript pages, delivered for a React rewrite.',
        longDesc:
          'Double Mountain is a multi-page education website delivered as a static frontend. The project contains more than 30 hand-built HTML pages, including course catalogues, course introductions, text, audio and video lessons, articles, exams, a dashboard, account pages, certificates, tickets, and sign-in and sign-up screens. Each page was designed separately around shared header, footer and interface patterns, and the work was then handed to the client for conversion into a React application. The delivered version is HTML, CSS and JavaScript — not a React app.',
        techs: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript'],
        features: [
          'More than 30 hand-designed HTML pages',
          'Course catalogue and lesson page patterns',
          'Text, audio and video lesson layouts',
          'Student dashboard, exams and certificates',
          'Right-to-left, responsive layout with Tailwind CSS',
          'Delivered for a React rewrite by the client',
        ],
        year: '2024',
      },
      saulify: {
        title: 'Saulify',
        desc: 'An open-source, read-only GitHub repository analyser that produces evidence-based code review reports.',
        longDesc:
          'Saulify analyses public GitHub repositories without executing their code. It validates the repository URL, reads metadata and a limited set of source files through the GitHub REST API, and combines static rules, AST analysis, code-quality indicators, architecture signals and dependency checks. Findings are clearly separated into measured evidence and advisory suggestions. The optional AI review output is validated against a Zod schema, and file paths and line ranges are checked against the fetched source. Reports stay in the browser session, and the interface supports both English and Persian.',
        techs: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zod', 'GitHub REST API'],
        features: [
          'Read-only analysis of public repositories',
          'Static checks, AST, dependency and code-quality review',
          'Architecture signals and duplication detection',
          'Evidence-linked findings with severity filters',
          'Optional AI review with schema validation',
          'English and Persian interface',
        ],
        year: '2026',
      },
      pishgaman: {
        title: 'Pishgaman',
        desc: 'A corporate website for a digital-services startup, designed page by page with WordPress and Elementor.',
        longDesc:
          'Pishgaman introduces a startup that provides digital services and website solutions to businesses. The site was built on WordPress and designed entirely in Elementor; no ready-made theme was used, and every page was laid out around the company services. The work focused on page layout, visual hierarchy, responsive presentation and reusable Elementor sections rather than custom backend features.',
        techs: ['WordPress', 'Elementor', 'CSS3'],
        features: [
          'Built with WordPress and Elementor',
          'Bespoke page layouts without a ready-made theme',
          'Service and contact pages',
          'Responsive presentation',
          'Reusable Elementor sections',
        ],
      },
      'custom-profile': {
        title: 'Custom Profile',
        desc: 'A light, responsive personal profile and résumé template built with HTML, CSS, Bootstrap 4 and JavaScript.',
        longDesc:
          'Custom Profile is a front-end profile page built to simplify personal information and résumé management. The template includes an introduction, additional details, skills with progress indicators and a projects section, plus a customisation area for adding skills and projects. It is responsive, uses a mobile-app-like layout, and is implemented with HTML, CSS, Bootstrap and JavaScript only.',
        techs: ['HTML5', 'CSS3', 'Bootstrap 4', 'JavaScript'],
        features: [
          'Introduction, skills and projects sections',
          'Skill display with progress indicators',
          'Customisable content',
          'Responsive, mobile-app-like layout',
          'No build step or backend required',
        ],
        year: '2024',
      },
      'reference-theme': {
        title: 'ReferenceTheme',
        desc: 'A lightweight website template built with HTML, CSS, Bootstrap 4 and JavaScript as a front-end reference.',
        longDesc:
          'ReferenceTheme is a lightweight front-end template built as a reference for future work. It includes a header, a footer and six content sections with reusable boxes, a slider, icon boxes, animated text and a custom JavaScript scroller. The HTML structure, styles and scripts are kept readable so the template can be adapted — it is not a frozen, ready-made theme.',
        techs: ['HTML5', 'CSS3', 'Bootstrap 4', 'JavaScript'],
        features: [
          'Header, footer and six reusable sections',
          'Slider and icon-based content boxes',
          'Custom animated scroller',
          'Text animations',
          'Readable HTML, CSS and JavaScript',
        ],
        year: '2024',
      },
      carnial: {
        title: 'Carnial',
        desc: 'Front-end customisation of the Metronic dashboard template for a car dealership and vehicle management concept.',
        longDesc:
          'Carnial is a customisation project built on the existing Metronic dashboard template. The original template components and layout were adapted for a car dealership and vehicle management concept, and the dashboard pages, charts, widgets and navigation were customised. The project is frontend-only and has no custom backend; the Metronic framework itself was not developed as part of this work.',
        techs: ['HTML5', 'CSS3', 'JavaScript', 'Metronic'],
        features: [
          'Customised Metronic dashboard',
          'Dealership and vehicle management concept',
          'Chart and widget pages',
          'Responsive navigation and layout',
          'Frontend only, with no custom backend',
        ],
        year: '2024',
      },
    },
  },

  order: {
    hero: {
      badge: 'Now is the time to order',
      titleTop: 'Order',
      titleSub: 'Website design',
      body:
        'Whether you are a new business or a growing brand, we build your website end to end. Choose custom development with Next.js, or a clean, cost-effective site on WordPress and Elementor.',
      primaryCta: 'Start your order',
      secondaryCta: 'Consult before ordering',
      stats: [
        { value: '10+', label: 'Projects delivered' },
        { value: '< 1', label: 'Day to first reply' },
        { value: '100%', label: 'Transparent delivery' },
      ],
    },
    highlights: [
      {
        title: 'Custom development',
        desc: 'Built with Next.js and TypeScript — fast, scalable and tailored to your needs.',
        tags: ['Next.js', 'TypeScript'],
      },
      {
        title: 'WordPress & Elementor',
        desc: 'A clean, affordable site you can update yourself without touching code.',
        tags: ['WordPress', 'Elementor'],
      },
      {
        title: 'Transparent delivery',
        desc: 'Milestones, a clear quote and progress updates throughout the project.',
        tags: ['Free consultation', 'Support'],
      },
    ],
    siteTypesSection: {
      titleLead: 'What kind of site',
      titleAccent: 'will you build?',
      description: 'Different goals need different builds. Here is where most projects start.',
    },
    siteTypes: [
      {
        title: 'Corporate & brochure',
        desc: 'Present your services, team and past work — ideal for companies, clinics and service businesses where trust matters.',
        meta: 'Typically 5–10 pages',
      },
      {
        title: 'Online store',
        desc: 'Cart, online payment, product management and a customer panel, connected to a payment gateway with a simple admin dashboard.',
        meta: 'Payment gateway + admin panel',
      },
      {
        title: 'Personal & portfolio',
        desc: 'Your résumé, projects and contact routes — for developers, designers and freelancers who want to look professional.',
        meta: 'Typically 1–4 pages',
      },
      {
        title: 'Landing & campaign',
        desc: 'A single-purpose landing page for a product, campaign or lead capture. Fast to launch and focused on one goal.',
        meta: 'One page, fast turnaround',
      },
      {
        title: 'Blog & media',
        desc: 'Readable article layouts, categories and search — for teams that grow through content.',
        meta: 'Content publishing panel',
      },
      {
        title: 'Custom system & dashboard',
        desc: 'Admin dashboards, user registration, access levels and reporting for your internal business processes.',
        meta: 'Scoped to your requirements',
      },
    ],
    deliverablesSection: {
      titleLead: 'What you get',
      titleAccent: 'with your order',
      description: 'Every project ships with the essentials — no surprises at handover.',
    },
    deliverables: [
      {
        title: 'A custom design that fits your brand',
        desc: 'Layout, colour and typography follow your business identity. We do not deliver a generic reused template.',
      },
      {
        title: 'Responsive on every screen',
        desc: 'Mobile, tablet and desktop tested on real devices; most traffic now arrives on a phone.',
      },
      {
        title: 'Technical SEO & speed',
        desc: 'Clean technical SEO structure, metadata, optimised images and a healthy PageSpeed score — so your site is actually found.',
      },
      {
        title: 'Admin panel & training',
        desc: 'For WordPress, an admin panel with video training so you can update content and products yourself.',
      },
      {
        title: 'Full data ownership',
        desc: 'The code, domain and hosting are registered in your name. You are never held hostage by a project.',
      },
      {
        title: 'Post-launch support',
        desc: 'A free support window after launch for fixes and questions while you settle in.',
      },
    ],
    process: {
      titleLead: 'The order path,',
      titleAccent: 'step by step',
      description: 'From form to handover: four clear stages, with progress updates at each one.',
      steps: [
        { title: 'Place your order', desc: 'Fill in the form and tell us about your business and budget.' },
        { title: 'Conversation & quote', desc: 'We clarify the scope, timeline and cost in writing.' },
        { title: 'Design & build', desc: 'You follow progress through staged preview links.' },
        { title: 'Launch & support', desc: 'Training, full handover and a free support window.' },
      ],
    },
    stack: {
      title: 'Tools &',
      titleAccent: 'development approach',
      description: 'The right tool for the right project — not the same framework every time.',
      items: [
        { title: 'Next.js & TypeScript', desc: 'For custom projects: fast rendering, type safety and a smooth user experience.' },
        { title: 'Tailwind CSS', desc: 'Clean, consistent styling that any developer can pick up later.' },
        { title: 'PostgreSQL & Prisma', desc: 'For data-driven systems and dashboards: structured, secure data.' },
        { title: 'WordPress & Elementor', desc: 'For content-led sites on a sensible budget, with an admin you already understand.' },
        { title: 'Vercel & local hosting', desc: 'Hosting chosen around your audience, with real speed where your users are.' },
        { title: 'Git & transparent handover', desc: 'Version-controlled code; at the end of the project, everything is yours.' },
      ],
    },
    reasons: {
      title: 'Why choose this team?',
      items: [
        { title: 'Clear pricing from day one', desc: 'An itemised quote. Nothing becomes an “extra service” mid-project unless you ask for it.' },
        { title: 'Talk to the person writing the code', desc: 'No sales layer. Your technical and business questions go straight to the developer.' },
        { title: 'Staged, reviewable delivery', desc: 'You get a preview link at every stage, so feedback lands before the next step — not at the end.' },
        { title: 'Clean, handover-ready code', desc: 'Readable, standard code. If you work with another team later, nobody is left guessing.' },
      ],
    },
    faq: {
      title: 'Order',
      accent: 'FAQ',
      description: 'Pricing, timelines, maintenance and handover.',
      items: [
        {
          q: 'How long does a website usually take?',
          a: 'Landing pages usually take 1–2 weeks, corporate sites 3–6 weeks, and stores or custom systems six weeks and up depending on features. The exact timeline is fixed in the quote before we start and written into our commitment.',
        },
        {
          q: 'How is pricing calculated?',
          a: 'By the number of pages, custom features such as a payment gateway or user panel, and the technical route (custom code or WordPress). The quote is itemised; anything not listed is not added to the price.',
        },
        {
          q: 'What happens if something breaks after handover?',
          a: 'There is a free support window after launch for technical fixes and admin questions. Larger new changes are scoped as a separate project with a clear estimate.',
        },
        {
          q: 'Can I update the site content myself?',
          a: 'Yes. WordPress sites include an admin panel with video training, and custom projects can include a content-management area where needed. Day-to-day content stays in your hands.',
        },
        {
          q: 'Whose name are the domain and hosting in?',
          a: 'Yours. Everything is registered under your account from day one; the code, hosting, domain and database are fully handed over at the end of the project.',
        },
        {
          q: 'Can I order without a consultation first?',
          a: 'Yes — the order form stands on its own. If your needs are unclear, we will schedule a short free consultation before quoting so the details are agreed.',
        },
      ],
    },
    cta: {
      titleLead: 'Your website starts',
      titleAccent: 'with this form',
      description: 'Fill it in now and receive a precise quote and timeline in less than one business day.',
      primary: 'Start your order',
      secondary: 'View projects',
    },
    form: {
      title: 'Start your project',
      subtitle: 'Take the first step — we will handle the rest.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Alex Morgan',
      emailLabel: 'Your email',
      siteTypeLabel: 'Site type',
      budgetLabel: 'Approximate budget',
      messageLabel: 'Project details',
      messagePlaceholder: 'Tell us about your business, the pages you need and anything else that matters…',
      submit: 'Place your order',
      submitting: 'Sending your order…',
      successTitle: 'Order received',
      success: 'Your order is in. We will contact you shortly to review the details.',
      errorTitle: 'Order not sent',
      error: 'Could not send your order. Please try again.',
      siteTypes: [
        { value: 'company', label: 'Corporate site' },
        { value: 'store', label: 'Online store' },
        { value: 'landing', label: 'Landing & promotion' },
        { value: 'personal', label: 'Personal / portfolio' },
      ],
      budgets: [
        { value: 'economy', label: 'Economy' },
        { value: 'mid', label: 'Mid-range' },
        { value: 'pro', label: 'Professional' },
        { value: 'unsure', label: 'Not sure yet' },
      ],
      messagePrefix: (siteType: string, budget: string) => `[Website order | Type: ${siteType} | Budget: ${budget}]`,
      privacy: [
        'We usually reply in less than one business day.',
        'A first consultation is free and does not commit you to an order.',
        'Your project details stay confidential.',
      ],
    },
  },

  consult: {
    hero: {
      badge: 'The first consultation is completely free',
      titleTop: 'Consultation',
      titleSub: 'Free & honest',
      body:
        'Still deciding between custom code and WordPress? Wondering what the budget should be, or how long it will take? In one short call we will find the right path together — no jargon and no obligation to order.',
      topics: [
        'Corporate & brochure site',
        'Online store',
        'Landing & campaign',
        'SEO & performance',
        'Support & growth',
      ],
      primaryCta: 'Book a consultation',
      secondaryCta: 'View projects',
      highlights: [
        {
          title: 'We analyse what you need',
          desc: 'We work out exactly what kind of site you need — even when you are not sure yourself.',
        },
        {
          title: 'We recommend the best route',
          desc: 'Custom code or WordPress: we tell you honestly which one serves you better.',
        },
        {
          title: 'A transparent estimate',
          desc: 'A realistic range for time and budget, right there in the call — no vague numbers.',
        },
      ],
    },
    outcomesSection: {
      title: 'What you',
      accent: 'leave with',
      description:
        'Our consultation is not just good talk: you leave with a clear, usable outcome.',
      items: [
        {
          title: 'A clear decision about your site',
          desc: 'By the end of the call you know your route: custom code, WordPress, or perhaps neither for now. No maybes, no “later”.',
        },
        {
          title: 'A realistic time and cost estimate',
          desc: 'A timeline and budget based on your actual needs, not a headline price that doubles later.',
        },
        {
          title: 'A page and feature checklist',
          desc: 'A precise list of pages, features and priorities your site really needs — useful for comparing any team.',
        },
        {
          title: 'Common risks on the table',
          desc: 'The mistakes most businesses make before ordering a site, reviewed up front so you do not pay for them.',
        },
      ],
    },
    stepsSection: {
      title: 'How to book a consultation',
      description: 'From the form to the call, it is only four steps away.',
      steps: [
        { title: 'Send your request', desc: 'Fill in the short form and tell us what kind of business you run.' },
        { title: 'We schedule the call', desc: 'Within one business day we message you to agree on a time.' },
        { title: 'The consultation', desc: 'A focused 30–45 minute conversation about needs, budget and route.' },
        { title: 'Summary & next step', desc: 'You receive a written recap and a recommendation for the next stage.' },
      ],
    },
    audience: {
      title: 'Who is this for?',
      items: [
        {
          title: 'New businesses',
          desc: 'You have a limited budget for your first site and do not want to pay for features you will never use.',
        },
        {
          title: 'Growing brands',
          desc: 'Your current site is not working, and you want to choose the right upgrade path.',
        },
        {
          title: 'Founders & startups',
          desc: 'You have an idea and want to know how realistic it is before committing to anything.',
        },
        {
          title: 'People who have been burned before',
          desc: 'A project was left unfinished or did not deliver. This time you want to start right.',
        },
      ],
    },
    coverage: {
      title: 'What we review in the call',
      items: [
        'Custom code versus WordPress',
        'Business and competitor analysis',
        'Page and feature priorities',
        'Timeline and budget estimate',
        'Technical SEO and site speed',
        'Hosting, domain and infrastructure',
        'Maintenance and post-launch support',
        'Technical questions at every stage',
      ],
    },
    benefits: [
      {
        title: 'No obligation, no pressure',
        desc: 'Our consultation is not a sales tool. If the right answer is “do not build a site yet”, we will say so.',
      },
      {
        title: 'Honest answers, not ceremony',
        desc: 'Instead of jargon, we explain how each decision affects your budget, speed and final result.',
      },
      {
        title: 'Save time and money',
        desc: 'One 30-minute call can prevent months of going the wrong way and paying for it.',
      },
    ],
    faq: {
      title: 'Frequently asked',
      accent: 'questions',
      description: 'Have another question? Write it in the form below and we will answer it in the call.',
      items: [
        {
          q: 'Is the consultation really free?',
          a: 'Yes. The first session is completely free and creates no obligation to order. If another route suits you better, that is what we will recommend.',
        },
        {
          q: 'How quickly will I hear back?',
          a: 'We usually get in touch within one business day to arrange a time. Telegram or email is faster.',
        },
        {
          q: 'What if I do not know what kind of site I want?',
          a: 'Just describe your business. That is the core of the consultation: a few focused questions turn your real needs into pages and features you can act on.',
        },
        {
          q: 'How does the consultation happen?',
          a: 'Your choice: a phone call, a video call or a Telegram chat. For businesses in Qom, an in-person meeting is also possible.',
        },
        {
          q: 'What happens after the consultation?',
          a: 'You receive a written summary and a recommendation for the next step. If you decide to continue, that summary becomes the basis for the quote and timeline.',
        },
        {
          q: 'Can I order without a consultation first?',
          a: 'Yes — the order form is independent. If your needs are unclear, we will book a short free call before quoting so the details are agreed.',
        },
      ],
    },
    cta: {
      titleLead: 'A short conversation',
      titleAccent: 'lights up the path for your site',
      description: 'Fill in the form now and we will be in touch within one business day to arrange your free call.',
      primary: 'Book a free consultation',
      secondary: 'View projects',
    },
    form: {
      title: 'Book a free consultation',
      subtitle: 'No obligation — just a friendly conversation about your site.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Alex Morgan',
      emailLabel: 'Your email',
      topicLabel: 'Consultation topic',
      messageLabel: 'Your question or context',
      messagePlaceholder: 'Tell us a little about your business and what you would like to discuss…',
      submit: 'Request a free consultation',
      submitting: 'Sending your request…',
      successTitle: 'Request received',
      success: 'Your request is in. We will message you shortly to arrange the consultation.',
      errorTitle: 'Request not sent',
      error: 'Could not send your request. Please try again.',
      topics: [
        { value: 'route', label: 'Choosing a route (custom code or WordPress)' },
        { value: 'company', label: 'Corporate site' },
        { value: 'store', label: 'Online store' },
        { value: 'landing', label: 'Landing & promotion' },
        { value: 'unsure', label: 'I am not sure — I need guidance' },
      ],
      messagePrefix: (topic: string) => `[Consultation request | Topic: ${topic}]`,
      privacy: [
        'We usually reply in less than one business day.',
        'Your project details stay confidential.',
      ],
    },
  },

  forms: {
    title: 'Send a message',
    subtitle: 'We may not be the fastest, but we always reply.',
    nameLabel: 'Full name',
    namePlaceholder: 'e.g. Alex Morgan',
    emailLabel: 'Your email',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Your message',
    messagePlaceholder: 'Tell us a little about your project and your question…',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message sent',
    success: 'Your message was sent.',
    errorTitle: 'Message not sent',
    error: 'Could not send your message. Please try again.',
    feedback: {
      tryAgain: 'Try again',
      done: 'Done',
      close: 'Close',
    },
    contactTitle: 'Stay in touch',
    telegramTitle: 'Fastest way to reach us: Telegram',
    telegramDescription: 'Tap to open a direct message',
    telegramLabel: 'Telegram',
    telegramTo: (handle: string) => `Message ${handle}`,
    privacy: [
      'We usually reply in less than one business day.',
      'Your details stay confidential.',
    ],
  },

  email: {
    subject: 'New message from the website',
    senderLabel: 'Sender',
  },

  viewer: {
    title: 'Image viewer',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    actualSize: 'Actual size',
    actualSizeHint: 'Actual size (key 0)',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit fullscreen',
    close: 'Close viewer',
    hint: 'Hold Ctrl and scroll to zoom • Drag to pan a zoomed image • Keys +, − and 0',
  },

  a11y: {
    openMenu: 'Open navigation menu',
    closeMenu: 'Close menu',
    navMenu: 'Navigation menu',
    backToTop: 'Back to top',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    brandHome: 'goweb City — home',
    projectDetails: (title: string) => `View project details: ${title}`,
    viewImage: (index: number) => `View image ${index}`,
    previousImage: 'Previous image',
    nextImage: 'Next image',
    galleryThemeFilter: 'Filter images by theme',
    viewerDialog: 'Image viewer',
    externalLink: 'Opens in a new tab',
    github: 'GitHub',
    telegram: 'Telegram',
    close: 'Close',
  },

  notFound: 'Page not found — 404',
};

export type ProjectSlug = keyof typeof en.projects.items;
export type RepoLabelKey = keyof typeof en.projects.repoLabels;
export type Dictionary = typeof en;

export default en;