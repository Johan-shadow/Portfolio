import type { Metadata } from 'next';
import Section from '@/app/components/ui/section';
import Ttlsec from '../../components/custom/ttlsec';
import LinkBtn from '../../components/custom/linkBtn';
import Badges from '../../components/custom/badges';
import ProjectsGrid from './ProjectsGrid';
import { en } from '@/lib/i18n/en';

export const metadata: Metadata = {
  title: en.meta.routes.projects.title,
  description: en.meta.routes.projects.description,
};

export default function Projects() {
  return (
    <div className="projects">
      <Section className="IntroSection max-w-[1440px] py-16 md:py-24" id="projects">
        <div className="w-full flex flex-col gap-8">
          <div className="flex justify-center" data-aos="fade-down">
            <Badges
              className="flex gap-2 bg-black/40 backdrop-blur-xl sm:py-2.5"
              classText="bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text text-[.7rem] sm:text-[.9rem] font-medium"
              title={en.projects.index.badge}
              isBgradient={true}
            />
          </div>
          <div data-aos="fade-up">
            <Ttlsec
              ttl={en.projects.index.title}
              desc={en.projects.index.description}
              classDesc="desc text-center leading-9 text-gray-300"
            />
          </div>
          <ProjectsGrid />
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6" data-aos="fade-up">
            <LinkBtn titleBtn={en.projects.index.orderCta} isgradient={true} href="/order-site" />
            <LinkBtn titleBtn={en.projects.index.consultCta} href="/consult" />
          </div>
        </div>
      </Section>
    </div>
  );
}
