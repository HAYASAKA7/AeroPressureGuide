import { Button } from '@/components/ui/button'
import { Copy } from '@phosphor-icons/react'
import type { PressureResult, BikeConfig, SurfaceType, UnitType } from '@/lib/types'
import { formatPressure } from '@/lib/calculator'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'

interface BriefingExportProps {
  config: BikeConfig
  result: PressureResult
  surface: SurfaceType
  temperature: number
  unit: UnitType
  onUnitToggle: () => void
}

const surfaceLabels: Record<SurfaceType, string> = {
  professional: 'Professional Asphalt',
  coarse: 'Coarse Tarmac',
  wet: 'Wet/Rainy',
  gravel: 'Light Gravel',
}

export function BriefingExport({
  config,
  result,
  surface,
  temperature,
  unit,
  onUnitToggle,
}: BriefingExportProps) {
  const briefingText = `${config.bikeModel} | ${config.wheelsetFront} (F): ${formatPressure(result.front, unit)} ${unit.toUpperCase()} | ${config.wheelsetRear} (R): ${formatPressure(result.rear, unit)} ${unit.toUpperCase()} | ${surfaceLabels[surface]}, ${temperature}°C`

  const handleCopy = () => {
    navigator.clipboard.writeText(briefingText)
    toast.success('Briefing copied to clipboard!')
  }

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 bg-secondary/30 border border-border rounded-lg">
      <div className="flex-1">
        <div className="text-xs font-sans text-muted-foreground mb-1 uppercase tracking-wide">
          Race Briefing
        </div>
        <div className="font-mono text-sm text-foreground break-all">{briefingText}</div>
      </div>
      <div className="flex gap-2">
        <Badge
          variant="outline"
          className="cursor-pointer hover:bg-secondary transition-colors"
          onClick={onUnitToggle}
        >
          <span className="font-mono font-bold">{unit.toUpperCase()}</span>
        </Badge>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleCopy}
          className="font-sans flex items-center gap-2"
        >
          <Copy size={16} weight="bold" />
          Copy
        </Button>
      </div>
    </div>
  )
}
