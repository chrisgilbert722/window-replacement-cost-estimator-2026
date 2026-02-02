export type WindowType = 'single-hung' | 'double-hung' | 'sliding' | 'casement' | 'bay-bow' | 'picture';
export type WindowMaterial = 'vinyl' | 'aluminum' | 'wood' | 'fiberglass';
export type GlassType = 'single-pane' | 'double-pane' | 'triple-pane';
export type EnergyEfficiency = 'standard' | 'low-e' | 'energy-star';
export type InstallationType = 'retrofit' | 'full-frame';
export type HomeType = 'single-story' | 'two-story' | 'three-story';
export type LocationIndex = 'low' | 'average' | 'high';

export interface WindowInput {
  numberOfWindows: number;
  windowType: WindowType;
  windowMaterial: WindowMaterial;
  glassType: GlassType;
  energyEfficiency: EnergyEfficiency;
  installationType: InstallationType;
  homeType: HomeType;
  removalDisposal: boolean;
  locationIndex: LocationIndex;
}

export interface WindowResult {
  totalLow: number;
  totalHigh: number;
  perWindowLow: number;
  perWindowHigh: number;
  materialsLow: number;
  materialsHigh: number;
  laborLow: number;
  laborHigh: number;
  disposalMiscLow: number;
  disposalMiscHigh: number;
  energySavingsRange: string;
  timelineDays: string;
}

const MATERIAL_COSTS: Record<WindowMaterial, { low: number; high: number }> = {
  'vinyl': { low: 450, high: 900 },
  'aluminum': { low: 400, high: 850 },
  'wood': { low: 800, high: 1500 },
  'fiberglass': { low: 700, high: 1300 }
};

const TYPE_MODIFIERS: Record<WindowType, number> = {
  'single-hung': 1.0,
  'double-hung': 1.0,
  'sliding': 1.1,
  'casement': 1.1,
  'picture': 0.9,
  'bay-bow': 2.5
};

const GLASS_MODIFIERS: Record<GlassType, number> = {
  'single-pane': 0.85,
  'double-pane': 1.0,
  'triple-pane': 1.25
};

const EFFICIENCY_COSTS: Record<EnergyEfficiency, { low: number; high: number }> = {
  'standard': { low: 0, high: 0 },
  'low-e': { low: 75, high: 150 },
  'energy-star': { low: 150, high: 300 }
};

const INSTALLATION_COSTS: Record<InstallationType, { low: number; high: number }> = {
  'retrofit': { low: 0, high: 0 },
  'full-frame': { low: 250, high: 600 }
};

const STORY_MODIFIERS: Record<HomeType, number> = {
  'single-story': 1.0,
  'two-story': 1.15,
  'three-story': 1.3
};

const LOCATION_MODIFIERS: Record<LocationIndex, number> = {
  'low': 0.9,
  'average': 1.0,
  'high': 1.25
};

const ENERGY_SAVINGS: Record<GlassType, string> = {
  'single-pane': '$50–$100/yr (upgrade recommended)',
  'double-pane': '$100–$200/yr potential savings',
  'triple-pane': '$200–$400/yr potential savings'
};

export function calculateWindowCost(input: WindowInput): WindowResult {
  const baseMaterial = MATERIAL_COSTS[input.windowMaterial];
  const typeMod = TYPE_MODIFIERS[input.windowType];
  const glassMod = GLASS_MODIFIERS[input.glassType];
  const efficiency = EFFICIENCY_COSTS[input.energyEfficiency];
  const installation = INSTALLATION_COSTS[input.installationType];
  const storyMod = STORY_MODIFIERS[input.homeType];
  const locationMod = LOCATION_MODIFIERS[input.locationIndex];

  // Calculate per-window base cost
  let perWindowLow = Math.round(baseMaterial.low * typeMod * glassMod);
  let perWindowHigh = Math.round(baseMaterial.high * typeMod * glassMod);

  // Add efficiency costs
  perWindowLow += efficiency.low;
  perWindowHigh += efficiency.high;

  // Add installation costs
  perWindowLow += installation.low;
  perWindowHigh += installation.high;

  // Add removal/disposal if selected: $50–$100 per window
  if (input.removalDisposal) {
    perWindowLow += 50;
    perWindowHigh += 100;
  }

  // Apply story modifier
  perWindowLow = Math.round(perWindowLow * storyMod);
  perWindowHigh = Math.round(perWindowHigh * storyMod);

  // Apply location modifier
  perWindowLow = Math.round(perWindowLow * locationMod);
  perWindowHigh = Math.round(perWindowHigh * locationMod);

  // Calculate totals
  const totalLow = perWindowLow * input.numberOfWindows;
  const totalHigh = perWindowHigh * input.numberOfWindows;

  // Cost allocation: Materials 55%, Labor 35%, Disposal & misc 10%
  const materialsLow = Math.round(totalLow * 0.55);
  const materialsHigh = Math.round(totalHigh * 0.55);
  const laborLow = Math.round(totalLow * 0.35);
  const laborHigh = Math.round(totalHigh * 0.35);
  const disposalMiscLow = Math.round(totalLow * 0.10);
  const disposalMiscHigh = Math.round(totalHigh * 0.10);

  // Timeline: roughly 1–2 windows per day
  const minDays = Math.ceil(input.numberOfWindows / 2);
  const maxDays = Math.ceil(input.numberOfWindows / 1.5);
  const timelineDays = minDays === maxDays ? `${minDays} days` : `${minDays}–${maxDays} days`;

  return {
    totalLow,
    totalHigh,
    perWindowLow,
    perWindowHigh,
    materialsLow,
    materialsHigh,
    laborLow,
    laborHigh,
    disposalMiscLow,
    disposalMiscHigh,
    energySavingsRange: ENERGY_SAVINGS[input.glassType],
    timelineDays
  };
}
