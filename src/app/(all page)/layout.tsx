import SiteHeader from '../components/context/SiteHeader';
import Footer from '../components/context/footer';
import AosInitializer from '../lib/AosInitializer';

export default function AllPagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AosInitializer />
      <SiteHeader />
      <main className="min-h-screen pt-16">{children}</main>
      <Footer />
    </>
  );
}
