import Section from '../ui/section'
import TypewriterText from '../../lib/TypewriterText'
import {RocketProg} from '../../lib/LottieWrapper'
import Badges from '../custom/badges'
import Title from '../custom/title'
import LinkBtn from '../custom/linkBtn'
import IconBtn from '../custom/iconBtn'
import { en } from '@/lib/i18n/en'
import { social } from '@/lib/social'


export default function  HeroSection() {
  return (
    <>
      <Section className="HeroSection max-w-[1440px] py-16 lg:flex-row" id="home">
        <div className='w-full lg:w-1/2 flex flex-col space-y-3 sm:space-y-6'>
          <div className='flex flex-wrap gap-2 mb-2'>
            <Badges className={`flex gap-2 bg-black/40 backdrop-blur-xl sm:py-2.5`} classText='bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text text-[.5rem] sm:text-[.9rem] font-medium' title={en.home.hero.badge} isBgradient={true}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden sm:block lucide lucide-sparkles sm:w-4 sm:h-4 w-2 h-2 text-blue-400"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg>
            </Badges>
          </div>
          <div className='space-y-1'>
            <Title topTtl={en.home.hero.titleTop} subTtl={en.home.hero.titleSub}></Title>
          </div>
          <div className='text-sm sm:text-md md:text-lg lg:text-xl text-gray-300'>
            <TypewriterText
                className={'transparent'}
                words={en.home.hero.typewriter}
                loop={0}
                cursorStyle={"|"}
                typeSpeed={35}
                deleteSpeed={18}
                delaySpeed={1600}
            />
          </div>
          <p className='text-sm md:text-md lg:text-lg text-gray-300'>
            {en.home.hero.body[0]}
            <br />
            <br />
            <span className='hidden sm:inline'>
            {en.home.hero.body[1]}
            </span>
          </p>
          <div className='flex gap-3 flex-wrap justifty-start'>
            {en.home.hero.techChips.map((tech) => (
              <Badges key={tech} className={`hidden bg-white/5 backdrop-blur-sm hover:bg-white/10`} title={tech}></Badges>
            ))}
          </div>
          <div className='flex flex-row justify-start gap-3'>
              <LinkBtn titleBtn={en.home.hero.workCta} isgradient={true} href="/projects">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>
              </LinkBtn>
              <LinkBtn titleBtn={en.home.hero.orderCta} isgradient={true} href="/order-site">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-4 h-4 group-hover:translate-x-0.5 transition-all duration-300"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
              </LinkBtn>
          </div>
          {(social.githubUrl || social.telegram) && (
            <div className="flex justify-start items-center gap-3">
              {social.githubUrl && (
                <IconBtn linkIcon={social.githubUrl} label={en.a11y.github}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github w-5 h-5 text-gray-400 transition-colors group-hover:text-white"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                </IconBtn>
              )}
              {social.telegram && (
                <IconBtn linkIcon={social.telegram.url} label={en.a11y.telegram}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#229ED9] transition-transform duration-300 group-hover:scale-110"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>
                </IconBtn>
              )}
            </div>
          )}
        </div>
        <div className='w-full lg:w-1/2 flex justify-center lg:justify-end '>
          <RocketProg/>
        </div>
      </Section>
    </>
  )
}