import { useSimulatorStore } from '@/stores/simulatorStore';
import { ParamControl } from './ParamControls';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCwIcon, Share2Icon, DownloadIcon } from 'lucide-react';
import { DistributionChart } from './DistributionChart';
import { ExplanatoryCard } from './ExplanatoryCard';

export function NormalDistribution() {
  const { normalParams, setNormalParams } = useSimulatorStore();

  const handleReset = () => {
    setNormalParams({ mean: 0, variance: 1 });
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
              label="Mean (μ)"
              value={normalParams.mean}
              min={-10}
              max={10}
              step={0.1}
              onChange={(value) => setNormalParams({ mean: value })}
              tooltip="The center point of the distribution"
            />
            <ParamControl
              label="Variance (σ²)"
              value={normalParams.variance}
              min={0.1}
              max={10}
              step={0.1}
              onChange={(value) => setNormalParams({ variance: value })}
              tooltip="Controls the spread of the distribution"
            />
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Visualization</CardTitle>
            <CardDescription className="text-muted-foreground">
              Normal distribution curve
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DistributionChart type="normal" params={normalParams} />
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
                title="GeoGebra Normal Distribution"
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
