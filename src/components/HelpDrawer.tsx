import { XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUIStore } from '@/stores/uiStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function HelpDrawer() {
  const { isHelpDrawerOpen, setHelpDrawerOpen } = useUIStore();

  if (!isHelpDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-gray-900/50" onClick={() => setHelpDrawerOpen(false)} />
      
      <aside className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-card border-l border-border overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-semibold text-foreground">Help & Documentation</h2>
          <Button
            variant="ghost"
            size="icon"
            className="bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={() => setHelpDrawerOpen(false)}
          >
            <XIcon className="h-5 w-5" strokeWidth={1.5} />
          </Button>
        </div>
        
        <div className="p-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Normal Distribution</CardTitle>
              <CardDescription className="text-muted-foreground">
                The bell curve distribution
              </CardDescription>
            </CardHeader>
            <CardContent className="text-foreground">
              <p className="text-sm">
                Adjust the mean (μ) to shift the center of the distribution, and variance (σ²) to control the spread.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Poisson Distribution</CardTitle>
              <CardDescription className="text-muted-foreground">
                For counting events
              </CardDescription>
            </CardHeader>
            <CardContent className="text-foreground">
              <p className="text-sm">
                Lambda (λ) represents the average number of events in a fixed interval.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Binomial Distribution</CardTitle>
              <CardDescription className="text-muted-foreground">
                Success/failure trials
              </CardDescription>
            </CardHeader>
            <CardContent className="text-foreground">
              <p className="text-sm">
                Set the number of trials (n) and probability of success (p) for each trial.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Exporting Data</CardTitle>
            </CardHeader>
            <CardContent className="text-foreground">
              <p className="text-sm">
                Click the download icon in the top bar to export your current simulation data as a CSV file.
              </p>
            </CardContent>
          </Card>
        </div>
      </aside>
    </div>
  );
}
