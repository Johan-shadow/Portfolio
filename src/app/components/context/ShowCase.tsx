import Section from "../ui/section"
import Ttlsec from "../custom/ttlsec"
import Tabox from "../custom/tabox"
import Tab,{TabLable, TabInput} from "../custom/tab"
import { Project, ProjectTpl } from "../custom/project"
import TeamResumes from "../custom/teamResumes"
import Techs, { TechTmpl } from "../custom/techs"
import Button from "../ui/buttons"
import { projects } from "@/data/projects"
import { assetUrl } from "@/lib/assetUrl"

const icon = {
  html: '/svgs/html.svg',
  css: '/svgs/css.svg',
  javascript: '/svgs/javascript.svg',
  typescript: '/svgs/typescript.png',
  react: '/svgs/reactjs.svg',
  next: '/svgs/nextjs.svg',
  tailwind: '/svgs/tailwind.svg',
  bootstrap: '/svgs/bootstrap.gif',
  sass: '/svgs/sass.svg',
  responsive: '/svgs/responsive.svg',
  components: '/svgs/components.svg',
  node: '/svgs/nodejs.svg',
  api: '/svgs/api.svg',
  postgres: '/svgs/postgresql.png',
  prisma: '/svgs/prisma.svg',
  supabase: '/svgs/supabase.svg',
  git: '/svgs/git.gif',
  github: '/svgs/github.svg',
  vercel: '/svgs/vercel.svg',
  npm: '/svgs/npm.svg',
  docker: '/svgs/docker.svg',
  wordpress: '/svgs/wordpress.svg',
  elementor: '/svgs/elementor.svg',
};

const skillGroups = [
  {
    title: 'توسعه فرانت‌اند',
    items: [
      { label: 'HTML5', src: icon.html },
      { label: 'CSS3', src: icon.css },
      { label: 'JavaScript', src: icon.javascript },
      { label: 'TypeScript', src: icon.typescript },
      { label: 'React', src: icon.react },
      { label: 'Next.js', src: icon.next },
    ],
  },
  {
    title: 'استایل و رابط کاربری',
    items: [
      { label: 'Tailwind CSS', src: icon.tailwind },
      { label: 'Bootstrap', src: icon.bootstrap },
      { label: 'Sass', src: icon.sass },
      { label: 'طراحی واکنش‌گرا', src: icon.responsive },
      { label: 'معماری کامپوننت‌محور', src: icon.components },
    ],
  },
  {
    title: 'بک‌اند و داده',
    items: [
      { label: 'Node.js', src: icon.node },
      { label: 'REST APIs', src: icon.api },
      { label: 'PostgreSQL', src: icon.postgres },
      { label: 'Prisma', src: icon.prisma },
      { label: 'Supabase', src: icon.supabase },
    ],
  },
  {
    title: 'ابزارها و استقرار',
    items: [
      { label: 'Git', src: icon.git },
      { label: 'GitHub', src: icon.github },
      { label: 'Docker', src: icon.docker },
      { label: 'Vercel', src: icon.vercel },
      { label: 'npm', src: icon.npm },
    ],
  },
  {
    title: 'مدیریت محتوا',
    items: [
      { label: 'WordPress', src: icon.wordpress },
      { label: 'Elementor', src: icon.elementor },
    ],
  },
];

export default function ShowCase() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <Section className="IntroSection w-full max-w-[1640px] py-32 md:py-24" id="showcase">
        <div className="w-full flex flex-col space-y-3 gap-3">
          <Ttlsec
            classDesc="desc text-center text-muted-foreground leading-relaxed"
            ttl="کارهای تیم ما"
            desc="ما یه تیم جمع‌و‌جور ولی کاربلدیم که چیزای زیادی واسه نشون دادن داریم! از تکنولوژی‌هایی که عاشقشونیم، تا رزومه‌ی اعضای تیم و پروژه‌هایی که با وسواس ساختیم؛ همه اینجاست، یه نگاه بنداز شاید پروژه‌ی بعدی مال تو باشه!"
          >
          </Ttlsec>
          <Tab>
            <div className="tab-shell w-full">
              <ul className="mx-auto grid max-w-full w-full grid-cols-3 gap-x-5 px-8 py-3 border border-white/10 bg-white/2 rounded-3xl text-gray-300">
                <li className="">
                  <TabInput id="yes" isDefault={true}></TabInput>
                  <TabLable txtSpan="مهارت‌ها" id="yes">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 w-5 h-5 transition-all duration-100"><path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"></path><path d="m7 16.5-4.74-2.85"></path><path d="m7 16.5 5-3"></path><path d="M7 16.5v5.17"></path><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"></path><path d="m17 16.5-5-3"></path><path d="m17 16.5 4.74-2.85"></path><path d="M17 16.5v5.17"></path><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"></path><path d="M12 8 7.26 5.15"></path><path d="m12 8 4.74-2.85"></path><path d="M12 13.5V8"></path></svg>
                  </TabLable>
                </li>

                <li className="">
                  <TabInput id="no"></TabInput>
                  <TabLable id="no" txtSpan="رزومه تیم">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 w-5 h-5 transition-all duration-100"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                  </TabLable>
                </li>

                <li className="">
                  <TabInput id="yesno"></TabInput>
                  <TabLable id="yesno" txtSpan="نمونه‌کار">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 w-5 h-5 transition-all duration-100"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                  </TabLable>
                </li>
              </ul>

              <Tabox id="yes" className="w-full max-w-[1320px]">
                <div className="flex flex-col gap-7">
                  {skillGroups.map((group) => (
                    <section key={group.title}>
                      <h3 className="mb-3 text-right text-sm font-bold text-gray-300 md:text-base">{group.title}</h3>
                      <TechTmpl>
                        {group.items.map((skill) => (
                          <Techs
                            key={skill.label}
                            src={skill.src}
                            tech={skill.label}
                            labelClassName={/[؀-ۿ]/.test(skill.label) ? undefined : 'english-font'}
                          />
                        ))}
                      </TechTmpl>
                    </section>
                  ))}
                </div>
              </Tabox>

              <Tabox id="no" className="w-full max-w-[1000px]">
                <TeamResumes />
              </Tabox>

              <Tabox id="yesno" className="w-full max-w-[1320px] flex flex-col items-end gap-3">
                <ProjectTpl>
                  {featuredProjects.map((project) => (
                    <Project
                      key={project.slug}
                      src={assetUrl(project.src)}
                      title={project.title}
                      desc={project.desc}
                      slug={project.slug}
                      category={project.category}
                      techs={project.techs}
                      demo={project.demo}
                      repo={project.repos?.[0]}
                    />
                  ))}
                </ProjectTpl>
                <Button name="مشاهده بیشتر" className="inline-flex gap-1.5 items-center px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/90 transition-all duration-300 hover:scale-95 active:scale-90 focus:outline-none focus:ring-2 focus:ring-purple-500/50 hover:cursor-pointer" choose="push" send="projects">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 rotate-180"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </Button>
              </Tabox>
            </div>
          </Tab>
        </div>
    </Section>
  )
}
