import { useEffect } from 'react';
import { useSimulatorStore } from '@/stores/simulatorStore';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { MobileMenu } from '@/components/MobileMenu';
import { HelpDrawer } from '@/components/HelpDrawer';
import { NormalDistribution } from '@/components/NormalDistribution';
import { PoissonDistribution } from '@/components/PoissonDistribution';
import { BinomialDistribution } from '@/components/BinomialDistribution';
import { Toaster } from '@/components/Toaster';

function App() {
  const { activeDistribution } = useSimulatorStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeDistribution]);

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <Sidebar />
        
        <div className="flex-1 flex flex-col min-h-screen">
          <TopBar />
          
          <main className="flex-1 p-4 lg:p-8">
            <div className="max-w-7xl mx-auto">
              {activeDistribution === 'normal' && <NormalDistribution />}
              {activeDistribution === 'poisson' && <PoissonDistribution />}
              {activeDistribution === 'binomial' && <BinomialDistribution />}
            </div>
          </main>

          <footer className="border-t border-border py-6 px-4 lg:px-8">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground text-center sm:text-left">
                Powered by Mockaroo API & GeoGebra
              </p>
              <button className="text-sm text-primary hover:text-primary/80 transition-colors cursor-pointer">
                View Documentation
              </button>
            </div>
          </footer>
        </div>
      </div>

      <MobileMenu />
      <HelpDrawer />
      <Toaster />
    </div>
  );
}

export default App;
