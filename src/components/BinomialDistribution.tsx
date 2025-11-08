import { useSimulatorStore } from '@/stores/simulatorStore';
import { ParamControl } from './ParamControls';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCwIcon, Share2Icon, DownloadIcon } from 'lucide-react';
import { DistributionChart } from './DistributionChart';
import { ExplanatoryCard } from './ExplanatoryCard';

export function BinomialDistribution() {
  const { binomialParams, setBinomialParams } = useSimulatorStore();

  const handleReset = () => {
    setBinomialParams({ trials: 10, probability: 0.5 });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      <div className="lg:col-span-3 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Parameters</CardTitle>
            <CardDescription className="text-muted-foreground">
              Adjust distribution settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <ParamControl
              label="Trials (n)"
              value={binomialParams.trials}
              min={1}
              max={50}
              step={1}
              onChange={(value) => setBinomialParams({ trials: Math.round(value) })}
              tooltip="Number of independent trials"
            />
            <ParamControl
              label="Probability (p)"
              value={binomialParams.probability}
              min={0}
              max={1}
              step={0.01}
              onChange={(value) => setBinomialParams({ probability: value })}
              tooltip="Probability of success on each trial"
            />
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Visualization</CardTitle>
            <CardDescription className="text-muted-foreground">
              Binomial distribution curve
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DistributionChart type="binomial" params={binomialParams} />
            <div className="flex items-center justify-center gap-3 mt-6">
              <Button
                variant="outline"
                size="sm"
                className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground"
                onClick={handleReset}
              >
                <RefreshCwIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                Reset
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground"
              >
                <Share2Icon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground"
              >
                <DownloadIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                DownloadIcon
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">GeoGebra Interactive</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video w-full bg-neutral rounded-lg overflow-hidden">
              <iframe
                src={`https://www.geogebra.org/classic?embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="GeoGebra Binomial Distribution"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-3">
        <ExplanatoryCard />
      </div>
    </div>
  );
}
