'use client';

import { useState } from 'react';
import { Project, ProjectTpl } from '../../components/custom/project';
import { projects, ProjectCategory } from '@/data/projects';
import { assetUrl } from '@/lib/assetUrl';

const filters: Array<'همه' | ProjectCategory> = ['همه', 'کدنویسی اختصاصی', 'وردپرس و المنتور', 'فروشگاهی'];

export default function ProjectsGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>('همه');
  const list = active === 'همه' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="w-full flex flex-col gap-8">
      <div className="flex flex-wrap justify-center gap-3" data-aos="fade-up">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-5 py-2.5 rounded-full text-sm md:text-base font-medium border transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
              active === f
                ? 'bg-gradient-to-l from-[#4f52c9] to-[#8644c5] border-transparent text-white shadow-lg shadow-purple-500/25'
                : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="text-center text-sm text-gray-400" data-aos="fade-up">
        {list.length} پروژه نمایش داده می‌شود
      </p>
      <ProjectTpl>
        {list.map((p, index) => (
          <Project
            key={p.slug}
            src={assetUrl(p.src)}
            title={p.title}
            desc={p.desc}
            slug={p.slug}
            category={p.category}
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
