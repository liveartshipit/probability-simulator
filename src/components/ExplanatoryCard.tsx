import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DatabaseIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useSimulatorStore } from '@/stores/simulatorStore';

export function ExplanatoryCard() {
  const { toast } = useToast();
  const { setIsLoading, setSampleData } = useSimulatorStore();

  const handleLoadSampleData = async () => {
    setIsLoading(true);
    
    toast({
      title: "Loading Sample Data",
      description: "Fetching data from Mockaroo API...",
    });

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockData = Array.from({ length: 100 }, (_, i) => ({
        id: i + 1,
        value: Math.random() * 100,
        category: ['A', 'B', 'C'][Math.floor(Math.random() * 3)]
      }));
      
      setSampleData(mockData);
      
      toast({
        title: "Data Loaded",
        description: "Sample data has been loaded successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load sample data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="text-foreground">Understanding Probability</CardTitle>
        <CardDescription className="text-muted-foreground">
          Key insights and context
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="aspect-video w-full rounded-lg overflow-hidden">
          <img
            src="https://c.animaapp.com/mhq8c8deOKgAQ4/img/ai_1.png"
            alt="Probability concept"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        
        <p className="text-sm text-foreground leading-relaxed">
          Probability distributions help us predict uncertain outcomes by modeling the likelihood of different events. 
          Each distribution type serves specific scenarios in data analysis and decision-making.
        </p>

        <div className="pt-2">
          <Button
            className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
            onClick={handleLoadSampleData}
          >
            <DatabaseIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
            Load Sample Data
          </Button>
        </div>

        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-2">Quick Tips</h4>
          <ul className="text-xs text-muted-foreground space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-tertiary mt-0.5">•</span>
              <span>Adjust parameters to see real-time changes</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-tertiary mt-0.5">•</span>
              <span>Export your data for further analysis</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-tertiary mt-0.5">•</span>
              <span>Use GeoGebra for interactive exploration</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
