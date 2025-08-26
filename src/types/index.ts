// Tipos para produtos e componentes
export interface Product {
  id: string;
  name: string;
  type: 'primer' | 'intermediate' | 'topcoat' | 'thinner' | 'hardener';
  brand: string;
  mixRatio?: string; // Ex: "4:1" ou "3:1:1"
  thinnerPercentage?: number;
  coverage: number; // m²/L
  dryingTime: {
    touchDry: number; // minutos
    hardDry: number; // horas
  };
  potLife?: number; // minutos
  inductionTime?: number; // minutos
  viscosity?: string;
  solidsContent?: number; // %
  qrCode?: string;
}

// Tipos para cálculos de diluição
export interface DilutionCalculation {
  componentA: number; // ml
  componentB?: number; // ml
  thinner: number; // ml
  total: number; // ml
  thinnerPercentage: number; // %
}

// Tipos para cálculo de consumo
export interface ConsumptionCalculation {
  area: number; // m²
  thickness: number; // μm
  coverage: number; // m²/L
  coats: number;
  totalVolume: number; // L
  volumePerCoat: number; // L
}

// Tipos para planejamento de demãos
export interface CoatPlan {
  id: string;
  name: string;
  product: Product;
  thickness: number; // μm
  intervalTime: number; // horas
  order: number;
}

// Tipos para projeto de pintura
export interface PaintProject {
  id: string;
  name: string;
  area: number; // m²
  coats: CoatPlan[];
  createdAt: Date;
  updatedAt: Date;
}

// Tipos para navegação
export type RootStackParamList = {
  Home: undefined;
  Dilution: undefined;
  Consumption: undefined;
  CoatPlanning: undefined;
  TimeControl: undefined;
  Products: undefined;
  ProductDetail: { productId: string };
  Scanner: undefined;
};

export type TabParamList = {
  Calculator: undefined;
  Planning: undefined;
  Products: undefined;
  Timer: undefined;
};