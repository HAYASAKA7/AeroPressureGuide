export type SurfaceType = 'professional' | 'coarse' | 'wet' | 'gravel'

export type UnitType = 'psi' | 'bar'

export type RimType = 'hooked' | 'hookless' | 'semi-hooked'

export type WheelDiameter = '700c' | '650b'

export interface BikeConfig {
  bikeModel: string
  wheelsetFront: string
  wheelsetRear: string
  rimWidthFront: number
  rimWidthRear: number
  tireWidth: number
  tireModel: string
  tireType: string
  bikeWeight: number
  wheelDiameter: WheelDiameter
}

export interface CalculationParams extends BikeConfig {
  riderWeight: number
  surface: SurfaceType
  temperature: number
  rimType: RimType
}

export interface Preset {
  name: string
  config: BikeConfig
  riderWeight: number
  surface: SurfaceType
  temperature: number
  rimType: RimType
}

export interface PressureResult {
  front: number
  rear: number
  frontCapped: boolean
  rearCapped: boolean
  frontWarning: boolean
  rearWarning: boolean
  warningMessage?: string
}
