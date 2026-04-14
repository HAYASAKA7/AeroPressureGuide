import { motion } from 'framer-motion'
import type { PressureResult, UnitType } from '@/lib/types'
import { formatPressure } from '@/lib/calculator'
import { WarningCircle, LockKey, Info } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface PressureDisplayProps {
  result: PressureResult
  unit: UnitType
}

export function PressureDisplay({ result, unit }: PressureDisplayProps) {
  const unitLabel = unit.toUpperCase()

  return (
    <div className="space-y-4">
      <Alert className="border-primary/30 bg-primary/5">
        <Info className="h-4 w-4 text-primary" weight="bold" />
        <AlertDescription className="font-sans text-sm text-foreground">
          <span className="font-medium">Advisory Calculation:</span> These recommendations are starting points based on industry-standard formulas. Personal refinement through testing is encouraged to find your optimal setup. Factors like riding style, comfort preferences, and specific road conditions may require adjustments.
        </AlertDescription>
      </Alert>
      
      {result.warningMessage && (
        <Alert 
          variant={result.frontCapped || result.rearCapped ? 'destructive' : 'default'} 
          className={result.frontCapped || result.rearCapped 
            ? 'border-destructive bg-destructive/10' 
            : 'border-warning bg-warning/10'
          }
        >
          <LockKey 
            className={result.frontCapped || result.rearCapped ? 'h-4 w-4 text-destructive' : 'h-4 w-4 text-warning'} 
            weight="bold" 
          />
          <AlertDescription 
            className={result.frontCapped || result.rearCapped 
              ? 'font-sans text-destructive font-bold' 
              : 'font-sans text-warning-foreground font-medium'
            }
          >
            {result.warningMessage}
          </AlertDescription>
        </Alert>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PressureCard
          label="FRONT"
          value={formatPressure(result.front, unit)}
          unit={unitLabel}
          capped={result.frontCapped}
          warning={result.frontWarning}
        />
        <PressureCard
          label="REAR"
          value={formatPressure(result.rear, unit)}
          unit={unitLabel}
          capped={result.rearCapped}
          warning={result.rearWarning}
        />
      </div>
    </div>
  )
}

interface PressureCardProps {
  label: string
  value: string
  unit: string
  capped: boolean
  warning: boolean
}

function PressureCard({ label, value, unit, capped, warning }: PressureCardProps) {
  return (
    <div className="relative bg-card border border-border rounded-lg p-8">
      <div className="text-sm font-sans font-medium text-muted-foreground mb-2 tracking-wide">
        {label}
      </div>
      <div className="flex items-baseline gap-3">
        <motion.div
          key={value}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="font-mono font-bold text-6xl md:text-7xl text-foreground"
        >
          {value}
        </motion.div>
        <div className="font-mono text-2xl text-muted-foreground">{unit}</div>
      </div>
      {capped && (
        <Badge
          variant="outline"
          className="absolute top-4 right-4 bg-destructive/20 text-destructive border-destructive flex items-center gap-1"
        >
          <LockKey size={14} weight="fill" />
          CAPPED
        </Badge>
      )}
      {warning && !capped && (
        <Badge
          variant="outline"
          className="absolute top-4 right-4 bg-warning/20 text-warning-foreground border-warning flex items-center gap-1"
        >
          <WarningCircle size={14} weight="fill" />
          WARNING
        </Badge>
      )}
    </div>
  )
}
