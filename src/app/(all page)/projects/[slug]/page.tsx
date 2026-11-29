import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Section from '@/app/components/ui/section';
import Title from '../../../components/custom/title';
import Badges from '../../../components/custom/badges';
import LinkBtn from '../../../components/custom/linkBtn';
import BoxView from '../../../components/custom/boxView';
import ProjectGallery from '../../../components/custom/projectGallery';
import Bgradient from '../../../components/ui/bgradient';
import { projects } from '@/data/projects';
import { projectGalleries } from '@/data/projectGalleries';
import { assetUrl } from '@/lib/assetUrl';
import { en } from '@/lib/i18n/en';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return {
    title: project ? en.projects.detail.metadataTitle(project.title) : en.projects.detail.metadataFallbackTitle,
    description: project?.desc ?? en.projects.detail.metadataFallbackDescription,
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  const gallery = projectGalleries[project.slug] ?? [];

  return (
    <div className="project-detail">
      <Section className="max-w-screen-xl py-16 md:py-24" id="project-detail">
        <div className="w-full flex flex-col gap-15 lg:gap-24">
          <Link
            href="/projects"
            className="group w-fit inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
            data-aos="fade-right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-180 group-hover:-translate-x-1 transition-transform"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            {en.projects.detail.back}
          </Link>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="w-full lg:w-1/2 relative group" data-aos="zoom-in">
              <Bgradient className="from-[#4f52c9] to-[#8644c5] rounded-3xl opacity-30 blur" />
              <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <Image
                  src={assetUrl(project.src)}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col gap-5" data-aos="fade-up">
              <div className="flex flex-wrap gap-2">
                <Badges className="bg-white/5 backdrop-blur-sm" title={en.projects.categories[project.category]} />
                {project.year ? <Badges className="bg-white/5 backdrop-blur-sm" title={project.year} /> : null}
              </div>
              <Title topTtl={project.title} subTtl={en.projects.detail.subtitle} />
              <p className="text-sm md:text-base lg:text-lg text-gray-300 leading-9">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.techs.map((t) => (
                  <Badges key={t} className="bg-white/5 backdrop-blur-sm hover:bg-white/10" title={t} />
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                {project.demo ? <LinkBtn titleBtn={en.projects.detail.viewSite} isgradient={true} href={project.demo} /> : null}
                {project.repos?.map((repo) => (
                  <LinkBtn key={repo.href} titleBtn={repo.label} href={repo.href} />
                ))}
                <LinkBtn titleBtn={en.projects.detail.orderSimilar} href="/order-site" />
                <LinkBtn titleBtn={en.projects.detail.consult} href="/consult" />
              </div>
            </div>
          </div>

          <section className="w-full rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8" data-aos="fade-up">
            <h2 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent md:text-2xl">
              {en.projects.detail.about}
            </h2>
            <p className="mt-4 text-sm text-gray-300 leading-9 md:text-base">{project.longDesc}</p>
          </section>

          <section className="flex w-full flex-col gap-4" data-aos="fade-up">
            <h2 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-xl font-bold text-transparent md:text-2xl">
              {en.projects.detail.features}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {project.features.map((f, i) => (
                <BoxView key={f} topText={f} subText={en.projects.detail.featureOf(i + 1)} count={i + 1}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles w-8 h-8 text-white"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /></svg>
                </BoxView>
              ))}
            </div>
          </section>

          {gallery.length > 0 ? (
            <div className="w-full" data-aos="fade-up">
              <ProjectGallery images={gallery} projectTitle={project.title} />
            </div>
          ) : null}

          <div className="flex justify-between items-center gap-4 pt-4 border-t border-white/10" data-aos="fade-up">
            {prev ? (
              <Link href={`/projects/${prev.slug}`} className="text-sm text-gray-300 hover:text-white transition-colors">← {en.projects.detail.previous}: {prev.title}</Link>
            ) : <span />}
            {next ? (
              <Link href={`/projects/${next.slug}`} className="text-sm text-gray-300 hover:text-white transition-colors">{en.projects.detail.next}: {next.title} →</Link>
            ) : <span />}
          </div>
        </div>
      </Section>
    </div>
  );
}
