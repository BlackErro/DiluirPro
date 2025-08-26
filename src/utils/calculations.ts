import { DilutionCalculation, ConsumptionCalculation } from '../types';

/**
 * Calcula a diluição de tinta com componentes A, B e diluente
 * @param componentA Volume do componente A em ml
 * @param componentB Volume do componente B em ml (opcional)
 * @param thinnerPercentage Percentual de diluente
 * @returns Objeto com os volumes calculados
 */
export const calculateDilution = (
  componentA: number,
  componentB: number = 0,
  thinnerPercentage: number
): DilutionCalculation => {
  const baseVolume = componentA + componentB;
  const thinner = (baseVolume * thinnerPercentage) / 100;
  const total = baseVolume + thinner;

  return {
    componentA,
    componentB: componentB > 0 ? componentB : undefined,
    thinner: Math.round(thinner * 100) / 100,
    total: Math.round(total * 100) / 100,
    thinnerPercentage
  };
};

/**
 * Calcula a proporção de mistura baseada em uma razão (ex: 4:1)
 * @param ratio String da proporção (ex: "4:1" ou "3:1:1")
 * @param totalVolume Volume total desejado em ml
 * @returns Array com os volumes de cada componente
 */
export const calculateMixRatio = (
  ratio: string,
  totalVolume: number
): number[] => {
  const parts = ratio.split(':').map(Number);
  const totalParts = parts.reduce((sum, part) => sum + part, 0);
  
  return parts.map(part => 
    Math.round((part / totalParts) * totalVolume * 100) / 100
  );
};

/**
 * Calcula o consumo de tinta por área
 * @param area Área em m²
 * @param thickness Espessura em μm
 * @param coverage Rendimento em m²/L
 * @param coats Número de demãos
 * @returns Objeto com os volumes calculados
 */
export const calculateConsumption = (
  area: number,
  thickness: number,
  coverage: number,
  coats: number = 1
): ConsumptionCalculation => {
  // Fórmula: Volume = (Área × Espessura) / (Rendimento × 1000)
  // Dividido por 1000 para converter μm para mm
  const volumePerCoat = (area * thickness) / (coverage * 1000);
  const totalVolume = volumePerCoat * coats;

  return {
    area,
    thickness,
    coverage,
    coats,
    volumePerCoat: Math.round(volumePerCoat * 1000) / 1000,
    totalVolume: Math.round(totalVolume * 1000) / 1000
  };
};

/**
 * Calcula o consumo baseado no rendimento teórico
 * @param area Área em m²
 * @param coverage Rendimento em m²/L
 * @param coats Número de demãos
 * @param wastePercentage Percentual de perda (padrão 10%)
 * @returns Volume necessário em litros
 */
export const calculateTheoreticalConsumption = (
  area: number,
  coverage: number,
  coats: number = 1,
  wastePercentage: number = 10
): number => {
  const theoreticalVolume = (area / coverage) * coats;
  const volumeWithWaste = theoreticalVolume * (1 + wastePercentage / 100);
  
  return Math.round(volumeWithWaste * 1000) / 1000;
};

/**
 * Converte unidades de volume
 * @param value Valor a ser convertido
 * @param from Unidade de origem ('ml' | 'l' | 'gal')
 * @param to Unidade de destino ('ml' | 'l' | 'gal')
 * @returns Valor convertido
 */
export const convertVolume = (
  value: number,
  from: 'ml' | 'l' | 'gal',
  to: 'ml' | 'l' | 'gal'
): number => {
  // Converte tudo para ml primeiro
  let valueInMl = value;
  
  switch (from) {
    case 'l':
      valueInMl = value * 1000;
      break;
    case 'gal':
      valueInMl = value * 3785.41; // Galão americano
      break;
  }
  
  // Converte de ml para a unidade desejada
  switch (to) {
    case 'ml':
      return Math.round(valueInMl * 100) / 100;
    case 'l':
      return Math.round((valueInMl / 1000) * 1000) / 1000;
    case 'gal':
      return Math.round((valueInMl / 3785.41) * 1000) / 1000;
    default:
      return valueInMl;
  }
};

/**
 * Calcula o tempo restante de pot-life
 * @param mixTime Horário da mistura
 * @param potLifeMinutes Tempo de vida útil em minutos
 * @returns Minutos restantes
 */
export const calculateRemainingPotLife = (
  mixTime: Date,
  potLifeMinutes: number
): number => {
  const now = new Date();
  const elapsedMinutes = (now.getTime() - mixTime.getTime()) / (1000 * 60);
  const remaining = potLifeMinutes - elapsedMinutes;
  
  return Math.max(0, Math.round(remaining));
};

/**
 * Formata tempo em formato legível
 * @param minutes Minutos
 * @returns String formatada (ex: "2h 30min")
 */
export const formatTime = (minutes: number): string => {
  if (minutes < 60) {
    return `${Math.round(minutes)}min`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = Math.round(minutes % 60);
  
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h ${remainingMinutes}min`;
};