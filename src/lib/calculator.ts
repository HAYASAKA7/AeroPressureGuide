import type { CalculationParams, PressureResult, SurfaceType, RimType } from './types'

const HOOKLESS_MAX_PSI = 72.5
const HOOKLESS_MAX_BAR = 5.0
const SEMI_HOOKED_WARNING_PSI = 72.5
const PSI_TO_BAR = 0.0689476
const K_CONSTANT = 125

export function calculateTirePressure(params: CalculationParams): PressureResult {
  const totalWeight = params.riderWeight + params.bikeWeight
  
  const measuredWidthFront = calculateMeasuredWidth(params.tireWidth, params.rimWidthFront)
  const measuredWidthRear = calculateMeasuredWidth(params.tireWidth, params.rimWidthRear)
  
  const basePressureFront = calculateBasePressure(totalWeight, measuredWidthFront)
  const basePressureRear = calculateBasePressure(totalWeight, measuredWidthRear)
  
  let frontPressure = basePressureFront * 0.95
  let rearPressure = basePressureRear * 1.05
  
  const rimTypeMultiplier = getRimTypeMultiplier(params.rimType)
  frontPressure *= rimTypeMultiplier
  rearPressure *= rimTypeMultiplier
  
  const surfaceModifier = getSurfaceModifier(params.surface)
  frontPressure *= surfaceModifier
  rearPressure *= surfaceModifier
  
  const tempCompensation = calculateTemperatureCompensation(params.temperature)
  frontPressure += tempCompensation
  rearPressure += tempCompensation
  
  const result: PressureResult = {
    front: frontPressure,
    rear: rearPressure,
    frontCapped: false,
    rearCapped: false,
    frontWarning: false,
    rearWarning: false,
  }
  
  applySafetyLimits(result, params.rimType)
  
  return result
}

function getWheelDiameterMultiplier(diameter: string): number {
  if (diameter === '650b') {
    return 1.02
  }
  return 1.0
}

function getRimTypeMultiplier(rimType: RimType): number {
  const multipliers: Record<RimType, number> = {
    hooked: 1.0,
    hookless: 0.93,
    'semi-hooked': 0.96,
  }
  return multipliers[rimType]
}

function applySafetyLimits(result: PressureResult, rimType: RimType): void {
  switch (rimType) {
    case 'hookless':
      if (result.front > HOOKLESS_MAX_PSI) {
        result.front = HOOKLESS_MAX_PSI
        result.frontCapped = true
      }
      if (result.rear > HOOKLESS_MAX_PSI) {
        result.rear = HOOKLESS_MAX_PSI
        result.rearCapped = true
      }
      if (result.frontCapped || result.rearCapped) {
        result.warningMessage = `ISO-72.5 PSI LIMIT - Hookless rim safety cap enforced`
      }
      break
      
    case 'semi-hooked':
      if (result.front > SEMI_HOOKED_WARNING_PSI) {
        result.frontWarning = true
      }
      if (result.rear > SEMI_HOOKED_WARNING_PSI) {
        result.rearWarning = true
      }
      if (result.frontWarning || result.rearWarning) {
        result.warningMessage = `Semi-hooked Safety Margin - Exceeds 72.5 PSI advisory limit`
      }
      break
      
    case 'hooked':
      result.warningMessage = `Check tire sidewall for MAX PSI rating`
      break
  }
}

function calculateMeasuredWidth(nominalWidth: number, rimWidth: number): number {
  const widthIncrease = (rimWidth - 19) * 0.4
  return nominalWidth + widthIncrease
}

function calculateBasePressure(totalWeight: number, measuredWidth: number): number {
  return K_CONSTANT * (totalWeight / Math.pow(measuredWidth, 1.5))
}

function getSurfaceModifier(surface: SurfaceType): number {
  const modifiers: Record<SurfaceType, number> = {
    professional: 1.0,
    coarse: 1.08,
    wet: 0.91,
    gravel: 1.15,
  }
  return modifiers[surface]
}

function calculateTemperatureCompensation(temperature: number): number {
  const baselineTemp = 20
  const tempDiff = temperature - baselineTemp
  return tempDiff * 0.2
}

export function convertPSItoBAR(psi: number): number {
  return psi * PSI_TO_BAR
}

export function convertBARtoPSI(bar: number): number {
  return bar / PSI_TO_BAR
}

export function formatPressure(value: number, unit: 'psi' | 'bar'): string {
  if (unit === 'bar') {
    return convertPSItoBAR(value).toFixed(2)
  }
  return value.toFixed(1)
}
