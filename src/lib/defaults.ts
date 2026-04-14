import type { BikeConfig, Preset } from './types'

export const DEFAULT_BIKE_CONFIG: BikeConfig = {
  bikeModel: 'Canyon Aeroad CFR',
  wheelsetFront: 'Reserve 57',
  wheelsetRear: 'Reserve 64',
  rimWidthFront: 25.4,
  rimWidthRear: 24.4,
  tireWidth: 28,
  tireModel: 'Continental GP 5000 S TR (28c)',
  tireType: 'Tubeless',
  bikeWeight: 7.5,
  wheelDiameter: '700c',
}

export const DEFAULT_PRESET: Preset = {
  name: 'My Main Rig',
  config: DEFAULT_BIKE_CONFIG,
  riderWeight: 71,
  surface: 'professional',
  temperature: 20,
  rimType: 'semi-hooked',
}
