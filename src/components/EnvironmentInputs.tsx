import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { RoadHorizon, Thermometer, CirclesThree } from '@phosphor-icons/react'
import type { SurfaceType, RimType } from '@/lib/types'
import { toast } from 'sonner'

interface EnvironmentInputsProps {
  surface: SurfaceType
  temperature: number
  rimType: RimType
  onSurfaceChange: (surface: SurfaceType) => void
  onTemperatureChange: (temp: number) => void
  onRimTypeChange: (rimType: RimType) => void
}

export function EnvironmentInputs({
  surface,
  temperature,
  rimType,
  onSurfaceChange,
  onTemperatureChange,
  onRimTypeChange,
}: EnvironmentInputsProps) {
  const [isLoadingTemp, setIsLoadingTemp] = useState(false)

  const handleAutoTemp = async () => {
    setIsLoadingTemp(true)
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject)
      })

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&current=temperature_2m`
      )
      const data = await response.json()
      const temp = Math.round(data.current.temperature_2m)
      onTemperatureChange(temp)
      toast.success(`Temperature set to ${temp}°C`)
    } catch (error) {
      toast.error('Failed to fetch temperature. Please enter manually.')
    } finally {
      setIsLoadingTemp(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-sans font-medium">
          <RoadHorizon className="text-primary" size={20} weight="bold" />
          Environment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="surface" className="font-sans text-sm">
            Surface Type
          </Label>
          <Select value={surface} onValueChange={(v) => onSurfaceChange(v as SurfaceType)}>
            <SelectTrigger id="surface" className="font-sans">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">Professional Asphalt</SelectItem>
              <SelectItem value="coarse">Coarse Tarmac</SelectItem>
              <SelectItem value="wet">Wet/Rainy</SelectItem>
              <SelectItem value="gravel">Light Gravel</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="temperature" className="font-sans text-sm flex items-center gap-2">
            <Thermometer size={16} weight="bold" />
            Temperature (°C)
          </Label>
          <div className="flex gap-2">
            <Input
              id="temperature"
              type="number"
              value={temperature}
              onChange={(e) => onTemperatureChange(Number(e.target.value))}
              className="font-mono"
              min={-40}
              max={50}
            />
            <Button
              variant="secondary"
              onClick={handleAutoTemp}
              disabled={isLoadingTemp}
              className="font-sans"
            >
              {isLoadingTemp ? 'Loading...' : 'Auto'}
            </Button>
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-border">
          <Label htmlFor="rim-type" className="font-sans text-sm flex items-center gap-2">
            <CirclesThree size={16} weight="bold" />
            Rim Type
          </Label>
          <Select value={rimType} onValueChange={(v) => onRimTypeChange(v as RimType)}>
            <SelectTrigger id="rim-type" className="font-sans">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hooked">Hooked (Standard)</SelectItem>
              <SelectItem value="hookless">Hookless (72.5 PSI Cap)</SelectItem>
              <SelectItem value="semi-hooked">Semi-Hooked (Advisory)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
