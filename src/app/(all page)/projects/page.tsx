import type { Metadata } from 'next';
import Section from '@/app/components/ui/section';
import Ttlsec from '../../components/custom/ttlsec';
import LinkBtn from '../../components/custom/linkBtn';
import Badges from '../../components/custom/badges';
import ProjectsGrid from './ProjectsGrid';

export const metadata: Metadata = {
  title: 'نمونه‌کارها | وب لب سیتی',
  description: 'نمونه‌کارهای توسعه‌ی وب؛ از فروشگاه اینترنتی و داشبورد مدیریتی تا سامانه‌های سازمانی، ابزارهای متن‌باز و قالب‌های فرانت‌اند',
};

export default function Projects() {
  return (
    <div className="projects">
      <Section className="IntroSection max-w-[1440px] py-16 md:py-24" id="projects">
        <div className="w-full flex flex-col gap-8">
          <div className="flex justify-center" data-aos="fade-down">
            <Badges
              className="flex gap-2 bg-black/40 backdrop-blur-xl sm:py-2.5"
              classText="bg-gradient-to-l from-[#6366f1] to-[#a855f7] text-transparent bg-clip-text text-[.7rem] sm:text-[.9rem] font-medium"
              title="از ایده تا اجرا، کنار شما هستیم"
              isBgradient={true}
            />
          </div>
          <div data-aos="fade-up">
            <Ttlsec
              ttl="نمونه‌کارهای ما"
              desc="مجموعه‌ای از پروژه‌های واقعی که در آن‌ها از طراحی رابط کاربری و توسعه‌ی فرانت‌اند تا معماری API و مدیریت داده حضور داشته‌ایم؛ از فروشگاه دیجیتال و داشبورد مدیریتی تا سامانه‌ی اموال سازمانی و ابزارهای متن‌باز. روی هر کارت بزنید تا جزئیات و تصاویر کامل پروژه را ببینید."
              classDesc="desc text-center leading-9 text-gray-300"
            />
          </div>
          <ProjectsGrid />
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6" data-aos="fade-up">
            <LinkBtn titleBtn="سفارش سایت" isgradient={true} href="/order-site" />
            <LinkBtn titleBtn="مشاوره رایگان" href="/consult" />
          </div>
        </div>
      </Section>
    </div>
  );
}
