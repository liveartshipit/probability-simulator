import { useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DistributionChartProps {
  type: 'normal' | 'poisson' | 'binomial';
  params: any;
}

export function DistributionChart({ type, params }: DistributionChartProps) {
  const data = useMemo(() => {
    if (type === 'normal') {
      const { mean, variance } = params;
      const stdDev = Math.sqrt(variance);
      const points = [];
      
      for (let x = mean - 4 * stdDev; x <= mean + 4 * stdDev; x += stdDev / 10) {
        const y = (1 / (stdDev * Math.sqrt(2 * Math.PI))) * 
                  Math.exp(-0.5 * Math.pow((x - mean) / stdDev, 2));
        points.push({ x: x.toFixed(2), y: y.toFixed(4) });
      }
      
      return points;
    } else if (type === 'poisson') {
      const { lambda } = params;
      const points = [];
      
      for (let k = 0; k <= Math.max(20, lambda * 3); k++) {
        const y = (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
        points.push({ x: k.toString(), y: y.toFixed(4) });
      }
      
      return points;
    } else if (type === 'binomial') {
      const { trials, probability } = params;
      const points = [];
      
      for (let k = 0; k <= trials; k++) {
        const y = binomialCoefficient(trials, k) * 
                  Math.pow(probability, k) * 
                  Math.pow(1 - probability, trials - k);
        points.push({ x: k.toString(), y: y.toFixed(4) });
      }
      
      return points;
    }
    
    return [];
  }, [type, params]);

  const ChartComponent = type === 'normal' ? LineChart : BarChart;
  const DataComponent = type === 'normal' ? Line : Bar;

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <ChartComponent data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 88%)" />
          <XAxis 
            dataKey="x" 
            stroke="hsl(210, 22%, 17%)"
            tick={{ fill: 'hsl(210, 22%, 17%)' }}
          />
          <YAxis 
            stroke="hsl(210, 22%, 17%)"
            tick={{ fill: 'hsl(210, 22%, 17%)' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(0, 0%, 100%)',
              border: '1px solid hsl(0, 0%, 88%)',
              borderRadius: '8px',
              color: 'hsl(210, 22%, 17%)'
            }}
          />
          <DataComponent 
            type={type === 'normal' ? 'monotone' : undefined}
            dataKey="y" 
            stroke="hsl(210, 80%, 45%)" 
            fill="hsl(210, 80%, 45%)"
            strokeWidth={2}
          />
        </ChartComponent>
      </ResponsiveContainer>
    </div>
  );
}

function factorial(n: number): number {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

function binomialCoefficient(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  
  let result = 1;
  for (let i = 1; i <= k; i++) {
    result *= (n - i + 1) / i;
  }
  return result;
}
