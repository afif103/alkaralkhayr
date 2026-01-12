import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { ImpactStats } from '@/components/sections/ImpactStats';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { ProjectsGrid } from '@/components/sections/ProjectsGrid';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ImpactStats />
        <AboutPreview />
        <ProjectsGrid limit={6} />
      </main>
      <Footer />
    </div>
  );
}
