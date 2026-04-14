import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Bicycle, User } from '@phosphor-icons/react'
import type { BikeConfig, WheelDiameter } from '@/lib/types'

interface BikeConfigInputsProps {
  config: BikeConfig
  riderWeight: number
  onConfigChange: (config: BikeConfig) => void
  onRiderWeightChange: (weight: number) => void
}

export function BikeConfigInputs({
  config,
  riderWeight,
  onConfigChange,
  onRiderWeightChange,
}: BikeConfigInputsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-sans font-medium">
            <Bicycle className="text-primary" size={20} weight="bold" />
            Gear Setup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bike-model" className="font-sans text-sm">
              Bike Model
            </Label>
            <Input
              id="bike-model"
              type="text"
              value={config.bikeModel}
              onChange={(e) =>
                onConfigChange({ ...config, bikeModel: e.target.value })
              }
              className="font-mono"
              placeholder="e.g., Canyon Aeroad CFR"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="wheelset-front" className="font-sans text-sm">
                Front Wheelset
              </Label>
              <Input
                id="wheelset-front"
                type="text"
                value={config.wheelsetFront}
                onChange={(e) =>
                  onConfigChange({ ...config, wheelsetFront: e.target.value })
                }
                className="font-mono"
                placeholder="e.g., Reserve 57"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="wheelset-rear" className="font-sans text-sm">
                Rear Wheelset
              </Label>
              <Input
                id="wheelset-rear"
                type="text"
                value={config.wheelsetRear}
                onChange={(e) =>
                  onConfigChange({ ...config, wheelsetRear: e.target.value })
                }
                className="font-mono"
                placeholder="e.g., Reserve 64"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rim-width-front" className="font-sans text-sm">
                Front Rim Width (mm)
              </Label>
              <Input
                id="rim-width-front"
                type="number"
                value={config.rimWidthFront}
                onChange={(e) =>
                  onConfigChange({ ...config, rimWidthFront: Number(e.target.value) })
                }
                className="font-mono"
                min={19}
                max={35}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rim-width-rear" className="font-sans text-sm">
                Rear Rim Width (mm)
              </Label>
              <Input
                id="rim-width-rear"
                type="number"
                value={config.rimWidthRear}
                onChange={(e) =>
                  onConfigChange({ ...config, rimWidthRear: Number(e.target.value) })
                }
                className="font-mono"
                min={19}
                max={35}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tire-width" className="font-sans text-sm">
              Tire Width (mm)
            </Label>
            <Input
              id="tire-width"
              type="number"
              value={config.tireWidth}
              onChange={(e) =>
                onConfigChange({ ...config, tireWidth: Number(e.target.value) })
              }
              className="font-mono"
              min={23}
              max={35}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bike-weight" className="font-sans text-sm">
              Bike Weight (kg)
            </Label>
            <Input
              id="bike-weight"
              type="number"
              value={config.bikeWeight}
              onChange={(e) =>
                onConfigChange({ ...config, bikeWeight: Number(e.target.value) })
              }
              className="font-mono"
              step="0.1"
              min={5}
              max={15}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="wheel-diameter" className="font-sans text-sm">
              Wheel Diameter
            </Label>
            <Select 
              value={config.wheelDiameter} 
              onValueChange={(v) => onConfigChange({ ...config, wheelDiameter: v as WheelDiameter })}
            >
              <SelectTrigger id="wheel-diameter" className="font-sans">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="700c">700c (Standard)</SelectItem>
                <SelectItem value="650b">650b (+2% Pressure)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-sans font-medium">
            <User className="text-primary" size={20} weight="bold" />
            Rider Metrics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="rider-weight" className="font-sans text-sm">
                Body Weight
              </Label>
              <span className="font-mono text-xl font-bold text-foreground">
                {riderWeight} <span className="text-base text-muted-foreground">kg</span>
              </span>
            </div>
            <Slider
              id="rider-weight"
              value={[riderWeight]}
              onValueChange={([value]) => onRiderWeightChange(value)}
              min={40}
              max={150}
              step={1}
              className="py-4"
            />
            <div className="flex justify-between text-xs text-muted-foreground font-mono">
              <span>40kg</span>
              <span>150kg</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
