import { HomeIcon, TrendingUpIcon, ActivityIcon, BarChart3Icon, DatabaseIcon, SettingsIcon } from 'lucide-react';
import { useSimulatorStore } from '@/stores/simulatorStore';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

export function Sidebar() {
  const { activeDistribution, setActiveDistribution } = useSimulatorStore();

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

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">Probability Simulator</h2>
      </div>
      
      <nav className="flex-1 px-4 py-2">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.type === activeDistribution;
            
            return (
              <button
                key={item.id}
                onClick={() => item.type && setActiveDistribution(item.type as any)}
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
              >
                <Icon className="w-5 h-5" strokeWidth={1.5} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Powered by Mockaroo API & GeoGebra
        </p>
      </div>
    </aside>
  );
}
