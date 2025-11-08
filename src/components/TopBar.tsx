import { DownloadIcon, HelpCircleIcon, MenuIcon, UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUIStore } from '@/stores/uiStore';
import { useToast } from '@/hooks/use-toast';

export function TopBar() {
  const { toggleMobileMenu, setHelpDrawerOpen } = useUIStore();
  const { toast } = useToast();

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your data is being prepared for download.",
    });
    
    setTimeout(() => {
      const csvContent = "data:text/csv;charset=utf-8,Distribution,Value\nNormal,0.5\nPoisson,3\nBinomial,5";
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "probability_data.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "Export Complete",
        description: "Your CSV file has been downloaded successfully.",
        variant: "default",
      });
    }, 1000);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={toggleMobileMenu}
          >
            <MenuIcon className="h-6 w-6" strokeWidth={1.5} />
          </Button>
          <h1 className="text-lg lg:text-xl font-heading font-semibold text-foreground">
            Probability Simulator
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={() => setHelpDrawerOpen(true)}
          >
            <HelpCircleIcon className="h-5 w-5" strokeWidth={1.5} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={handleExport}
          >
            <DownloadIcon className="h-5 w-5" strokeWidth={1.5} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <UserIcon className="h-5 w-5" strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </header>
  );
}
