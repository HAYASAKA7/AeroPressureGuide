import { useState, useEffect, useMemo } from 'react'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { Toaster } from '@/components/ui/sonner'
import { Separator } from '@/components/ui/separator'
import { PressureDisplay } from '@/components/PressureDisplay'
import { BikeConfigInputs } from '@/components/BikeConfigInputs'
import { EnvironmentInputs } from '@/components/EnvironmentInputs'
import { PresetManager } from '@/components/PresetManager'
import { BriefingExport } from '@/components/BriefingExport'
import { calculateTirePressure } from '@/lib/calculator'
import { DEFAULT_BIKE_CONFIG, DEFAULT_PRESET } from '@/lib/defaults'
import type { BikeConfig, Preset, SurfaceType, UnitType, RimType } from '@/lib/types'
import { toast } from 'sonner'
import { Gauge } from '@phosphor-icons/react'

function App() {
  const [presets, setPresets] = useLocalStorage<Preset[]>('presets', [DEFAULT_PRESET])
  const [currentConfig, setCurrentConfig] = useState<BikeConfig>(DEFAULT_BIKE_CONFIG)
  const [currentPresetName, setCurrentPresetName] = useState<string | null>('My Main Rig')
  const [riderWeight, setRiderWeight] = useState<number>(DEFAULT_PRESET.riderWeight)
  const [surface, setSurface] = useState<SurfaceType>(DEFAULT_PRESET.surface)
  const [temperature, setTemperature] = useState<number>(DEFAULT_PRESET.temperature)
  const [rimType, setRimType] = useState<RimType>(DEFAULT_PRESET.rimType)
  const [unit, setUnit] = useLocalStorage<UnitType>('unit', 'psi')
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    if (!initialized) {
      window.localStorage.removeItem('presets')
      setPresets([DEFAULT_PRESET])
      setCurrentConfig(DEFAULT_PRESET.config)
      setRiderWeight(DEFAULT_PRESET.riderWeight)
      setSurface(DEFAULT_PRESET.surface)
      setTemperature(DEFAULT_PRESET.temperature)
      setRimType(DEFAULT_PRESET.rimType)
      setCurrentPresetName('My Main Rig')
      setInitialized(true)
    }
  }, [initialized, setPresets])

  const pressureResult = useMemo(() => {
    return calculateTirePressure({
      ...currentConfig,
      riderWeight,
      surface,
      temperature,
      rimType,
    })
  }, [currentConfig, riderWeight, surface, temperature, rimType])

  const handleSavePreset = (name: string) => {
    const newPreset: Preset = { 
      name, 
      config: currentConfig,
      riderWeight: riderWeight,
      surface: surface,
      temperature: temperature,
      rimType: rimType,
    }

    setPresets((currentPresets) => {
      const existingIndex = currentPresets.findIndex((p) => p.name === name)
      if (existingIndex >= 0) {
        const updated = [...currentPresets]
        updated[existingIndex] = newPreset
        toast.success(`Updated preset "${name}"`)
        return updated
      } else {
        toast.success(`Saved preset "${name}"`)
        return [...currentPresets, newPreset]
      }
    })
    setCurrentPresetName(name)
  }

  const handleLoadPreset = (name: string) => {
    const preset = presets.find((p) => p.name === name)
    if (preset) {
      setCurrentConfig(preset.config)
      setRiderWeight(preset.riderWeight)
      setSurface(preset.surface)
      setTemperature(preset.temperature)
      setRimType(preset.rimType)
      setCurrentPresetName(name)
      toast.success(`Loaded preset "${name}"`)
    }
  }

  const handleUnitToggle = () => {
    setUnit((current) => (current === 'psi' ? 'bar' : 'psi'))
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <Gauge className="text-primary" size={40} weight="bold" />
            <h1 className="font-sans font-bold text-4xl md:text-5xl text-foreground tracking-tight">Aero-Pressure Pro</h1>
          </div>
          <p className="font-sans text-muted-foreground text-sm">
            Professional Tire Pressure Calculator for Road Cyclists
          </p>
        </header>

        <Separator className="my-6" />

        <section>
          <h2 className="font-sans font-medium text-lg text-foreground mb-3">Preset Manager</h2>
          <PresetManager
            presets={presets}
            currentPresetName={currentPresetName}
            onSavePreset={handleSavePreset}
            onLoadPreset={handleLoadPreset}
          />
        </section>

        <Separator className="my-6" />

        <section>
          <h2 className="font-sans font-medium text-lg text-foreground mb-3">
            Calculated Pressure
          </h2>
          <PressureDisplay result={pressureResult} unit={unit} />
        </section>

        <section>
          <BriefingExport
            config={currentConfig}
            result={pressureResult}
            surface={surface}
            temperature={temperature}
            unit={unit}
            onUnitToggle={handleUnitToggle}
          />
        </section>

        <Separator className="my-6" />

        <section>
          <h2 className="font-sans font-medium text-lg text-foreground mb-3">Configuration</h2>
          <div className="space-y-6">
            <BikeConfigInputs
              config={currentConfig}
              riderWeight={riderWeight}
              onConfigChange={setCurrentConfig}
              onRiderWeightChange={setRiderWeight}
            />
            <EnvironmentInputs
              surface={surface}
              temperature={temperature}
              rimType={rimType}
              onSurfaceChange={setSurface}
              onTemperatureChange={setTemperature}
              onRimTypeChange={setRimType}
            />
          </div>
        </section>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}

export default App
