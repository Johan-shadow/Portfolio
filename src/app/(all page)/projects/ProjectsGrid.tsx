'use client';

import { useState } from 'react';
import { Project, ProjectTpl } from '../../components/custom/project';
import { projects, type ProjectCategory } from '@/data/projects';
import { projectCategoryIds } from '@/lib/i18n/en';
import { assetUrl } from '@/lib/assetUrl';
import { en } from '@/lib/i18n/en';

type Filter = 'all' | ProjectCategory;

const filters: Filter[] = ['all', ...projectCategoryIds];

export default function ProjectsGrid() {
  const [active, setActive] = useState<Filter>('all');
  const list = active === 'all' ? projects : projects.filter((p) => p.category === active);
  const label = (filter: Filter) =>
    filter === 'all' ? en.projects.index.filters.all : en.projects.categories[filter];

  return (
    <div className="w-full flex flex-col gap-8">
      <div className="flex flex-wrap justify-center gap-3" data-aos="fade-up">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-5 py-2.5 rounded-full text-sm md:text-base font-medium border transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
              active === f
                ? 'bg-gradient-to-r from-[#4f52c9] to-[#8644c5] border-transparent text-white shadow-lg shadow-purple-500/25'
                : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
            }`}
          >
            {label(f)}
          </button>
        ))}
      </div>
      <p className="text-center text-sm text-gray-400" data-aos="fade-up">
        {en.projects.index.count(list.length)}
      </p>
      <ProjectTpl>
        {list.map((p, index) => (
          <Project
            key={p.slug}
            src={assetUrl(p.src)}
            title={p.title}
            desc={p.desc}
            slug={p.slug}
            category={en.projects.categories[p.category]}
            techs={p.techs}
            demo={p.demo}
            repo={p.repos?.[0]}
            priority={index < 3}
          />
        ))}
      </ProjectTpl>
    </div>
  );
}
