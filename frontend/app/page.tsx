import HeroCanvas from '@/components/HeroCanvas';
import Dashboard from '@/components/Dashboard';
import StatsSection from '@/components/StatsSection';
import FeaturesSection from '@/components/FeaturesSection';
import CTA from '@/components/CTA';

import ProfileButton from '@/components/ProfileButton';

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground font-sans selection:bg-neon-green/30">
      <div className="fixed top-4 right-4 z-30">
        <ProfileButton />
      </div>
      <HeroCanvas />

      <div className="relative z-20 bg-background pt-20">
        <Dashboard />
        <StatsSection />
        <FeaturesSection />
        <CTA />
      </div>

      {/* Footer */}
      <footer className="py-8 bg-background border-t border-white/5 text-center text-sm text-gray-600">
      </footer>
    </main>
  );
}
