import { create } from 'zustand';

export type DistributionType = 'normal' | 'poisson' | 'binomial';

interface NormalParams {
  mean: number;
  variance: number;
}

interface PoissonParams {
  lambda: number;
}

interface BinomialParams {
  trials: number;
  probability: number;
}

interface SimulatorState {
  activeDistribution: DistributionType;
  normalParams: NormalParams;
  poissonParams: PoissonParams;
  binomialParams: BinomialParams;
  sampleData: any[];
  isLoading: boolean;
  
  setActiveDistribution: (distribution: DistributionType) => void;
  setNormalParams: (params: Partial<NormalParams>) => void;
  setPoissonParams: (params: Partial<PoissonParams>) => void;
  setBinomialParams: (params: Partial<BinomialParams>) => void;
  setSampleData: (data: any[]) => void;
  setIsLoading: (loading: boolean) => void;
}

export const useSimulatorStore = create<SimulatorState>((set) => ({
  activeDistribution: 'normal',
  normalParams: {
    mean: 0,
    variance: 1,
  },
  poissonParams: {
    lambda: 3,
  },
  binomialParams: {
    trials: 10,
    probability: 0.5,
  },
  sampleData: [],
  isLoading: false,
  
  setActiveDistribution: (distribution) => set({ activeDistribution: distribution }),
  setNormalParams: (params) => set((state) => ({
    normalParams: { ...state.normalParams, ...params }
  })),
  setPoissonParams: (params) => set((state) => ({
    poissonParams: { ...state.poissonParams, ...params }
  })),
  setBinomialParams: (params) => set((state) => ({
    binomialParams: { ...state.binomialParams, ...params }
  })),
  setSampleData: (data) => set({ sampleData: data }),
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
