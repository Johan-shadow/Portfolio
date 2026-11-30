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
  cover?: string;
  demo?: string;
  repos?: { labelKey: RepoLabelKey; href: string }[];
};

const cover = (slug: ProjectSlug) => `/portfolio-assets/${slug}/Cover.png`;

const structure: ProjectStructure[] = [
  {
    slug: 'biastore',
    category: 'ecommerce',
  },
  {
    slug: 'biastore-admin',
    category: 'custom',
  },
  {
    slug: 'itsmify',
    category: 'custom',
  },
  {
    slug: 'developer-portfolio',
    category: 'custom',
    cover: '/portfolio-assets/portfolio/Cover.png',
    demo: 'https://gowebcity.vercel.app',
    repos: [{ labelKey: 'github', href: 'https://github.com/Johan-shadow/Portfolio' }],
  },
  {
    slug: 'double-mountain',
    category: 'custom',
  },
  {
    slug: 'saulify',
    category: 'custom',
    repos: [{ labelKey: 'github', href: 'https://github.com/Johan-shadow/Saulify' }],
  },
  {
    slug: 'pishgaman',
    category: 'wordpress',
  },
  {
    slug: 'custom-profile',
    category: 'custom',
  },
  {
    slug: 'reference-theme',
    category: 'custom',
  },
  {
    slug: 'carnial',
    category: 'custom',
  },
];

export const projects: ProjectItem[] = structure.map((project) => {
  const copy = en.projects.items[project.slug];

  return {
    slug: project.slug,
    src: project.cover ?? cover(project.slug),
    category: project.category,
    demo: project.demo,
    repos: project.repos?.map((repo) => ({
      label: en.projects.repoLabels[repo.labelKey],
      href: repo.href,
    })),
    ...copy,
  };
});
