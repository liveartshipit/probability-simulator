import { HomeIcon, TrendingUpIcon, ActivityIcon, BarChart3Icon, DatabaseIcon, SettingsIcon, XIcon } from 'lucide-react';
import { useSimulatorStore } from '@/stores/simulatorStore';
import { useUIStore } from '@/stores/uiStore';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

export function MobileMenu() {
  const { activeDistribution, setActiveDistribution } = useSimulatorStore();
  const { isMobileMenuOpen, setMobileMenuOpen } = useUIStore();

  const navigationItems = [
    { id: 'home', label: 'Dashboard', icon: HomeIcon, type: null },
    { id: 'normal', label: 'Normal Distribution', icon: TrendingUpIcon, type: 'normal' },
    { id: 'poisson', label: 'Poisson Distribution', icon: ActivityIcon, type: 'poisson' },
    { id: 'binomial', label: 'Binomial Distribution', icon: BarChart3Icon, type: 'binomial' },
  ];

  const utilityItems = [
    { id: 'data', label: 'Sample Data Viewer', icon: DatabaseIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  if (!isMobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="fixed inset-0 bg-gray-900/50" onClick={() => setMobileMenuOpen(false)} />
      
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border overflow-y-auto">
        <div className="flex items-center justify-between p-6">
          <h2 className="text-xl font-heading font-semibold text-foreground">Menu</h2>
          <Button
            variant="ghost"
            size="icon"
            className="bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={() => setMobileMenuOpen(false)}
          >
            <XIcon className="h-5 w-5" strokeWidth={1.5} />
          </Button>
        </div>
        
        <nav className="px-4 py-2">
          <div className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.type === activeDistribution;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.type) {
                      setActiveDistribution(item.type as any);
                      setMobileMenuOpen(false);
                    }
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer text-foreground",
                    isActive 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>

          <Separator className="my-6" />

          <div className="space-y-1">
            {utilityItems.map((item) => {
              const Icon = item.icon;
              
              return (
                <button
                  key={item.id}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer text-foreground hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-border mt-8">
          <p className="text-xs text-muted-foreground text-center">
            Powered by Mockaroo API & GeoGebra
          </p>
        </div>
      </aside>
    </div>
  );
}
