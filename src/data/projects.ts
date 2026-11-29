import { en, type ProjectCategoryId, type ProjectSlug, type RepoLabelKey } from '@/lib/i18n/en';

export type ProjectCategory = ProjectCategoryId;

export type ProjectRepo = {
  label: string;
  href: string;
};

export type ProjectItem = {
  slug: ProjectSlug;
  title: string;
  desc: string;
  longDesc: string;
  src: string;
  category: ProjectCategory;
  techs: string[];
  features: string[];
  /** Primary live website, when one is publicly available. */
  demo?: string;
  /** Source repositories, in display order. */
  repos?: ProjectRepo[];
  year?: string;
};

type ProjectStructure = {
  slug: ProjectSlug;
  category: ProjectCategory;
  demo?: string;
  repos?: { labelKey: RepoLabelKey; href: string }[];
};

const cover = (slug: ProjectSlug) => `/portfolio-assets/${slug}/Cover.png`;

const structure: ProjectStructure[] = [
  {
    slug: 'biastore',
    category: 'ecommerce',
    demo: 'https://biastore.ir',
    repos: [
      { labelKey: 'frontend', href: 'https://github.com/smystm/Shopify' },
      { labelKey: 'backend', href: 'https://github.com/smystm/Shopify-Back' },
    ],
  },
  {
    slug: 'biastore-admin',
    category: 'custom',
    repos: [
      { labelKey: 'frontend', href: 'https://github.com/smystm/Shopify' },
      { labelKey: 'backend', href: 'https://github.com/smystm/Shopify-Back' },
    ],
  },
  {
    slug: 'itsmify',
    category: 'custom',
    demo: 'https://itsmify.vercel.app/',
    repos: [{ labelKey: 'github', href: 'https://github.com/smystm/Itsmify' }],
  },
  {
    slug: 'developer-portfolio',
    category: 'custom',
    demo: 'https://coder-jetcity.vercel.app/',
    repos: [{ labelKey: 'github', href: 'https://github.com/smystm/portfolio' }],
  },
  {
    slug: 'double-mountain',
    category: 'custom',
    repos: [{ labelKey: 'github', href: 'https://github.com/smystm/double-mountain' }],
  },
  {
    slug: 'saulify',
    category: 'custom',
    demo: 'https://saulify.vercel.app/',
    repos: [{ labelKey: 'github', href: 'https://github.com/smystm/Saulify' }],
  },
  {
    slug: 'pishgaman',
    category: 'wordpress',
  },
  {
    slug: 'custom-profile',
    category: 'custom',
    demo: 'https://smystm.github.io/custom-profile/',
    repos: [{ labelKey: 'github', href: 'https://github.com/smystm/custom-profile' }],
  },
  {
    slug: 'reference-theme',
    category: 'custom',
    demo: 'https://smystm.github.io/ReferenceTheme/',
    repos: [{ labelKey: 'github', href: 'https://github.com/smystm/ReferenceTheme' }],
  },
  {
    slug: 'carnial',
    category: 'custom',
    demo: 'https://smystm.github.io/carnial/dashboard/main.html',
    repos: [{ labelKey: 'github', href: 'https://github.com/smystm/carnial' }],
  },
];

export const projects: ProjectItem[] = structure.map((project) => {
  const copy = en.projects.items[project.slug];

  return {
    slug: project.slug,
    src: cover(project.slug),
    category: project.category,
    demo: project.demo,
    repos: project.repos?.map((repo) => ({
      label: en.projects.repoLabels[repo.labelKey],
      href: repo.href,
    })),
    ...copy,
  };
});
