import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FloppyDisk, DownloadSimple, Plus } from '@phosphor-icons/react'
import type { Preset } from '@/lib/types'
import { toast } from 'sonner'

interface PresetManagerProps {
  presets: Preset[]
  currentPresetName: string | null
  onSavePreset: (name: string) => void
  onLoadPreset: (name: string) => void
}

export function PresetManager({
  presets,
  currentPresetName,
  onSavePreset,
  onLoadPreset,
}: PresetManagerProps) {
  const [newPresetName, setNewPresetName] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [saveMode, setSaveMode] = useState<'update' | 'new'>('update')

  const handleUpdateCurrent = () => {
    if (currentPresetName) {
      onSavePreset(currentPresetName)
    }
  }

  const handleSaveAsNew = () => {
    if (!newPresetName.trim()) {
      toast.error('Please enter a preset name')
      return
    }
    onSavePreset(newPresetName.trim())
    setNewPresetName('')
    setDialogOpen(false)
  }

  const openSaveDialog = (mode: 'update' | 'new') => {
    setSaveMode(mode)
    if (mode === 'update' && currentPresetName) {
      setNewPresetName(currentPresetName)
    } else {
      setNewPresetName('')
    }
    setDialogOpen(true)
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <Select value={currentPresetName || ''} onValueChange={onLoadPreset}>
          <SelectTrigger className="font-sans">
            <SelectValue placeholder="Select preset..." />
          </SelectTrigger>
          <SelectContent>
            {presets.map((preset) => (
              <SelectItem key={preset.name} value={preset.name}>
                {preset.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button
          variant="secondary"
          onClick={() => currentPresetName && onLoadPreset(currentPresetName)}
          disabled={!currentPresetName}
          className="font-sans flex items-center gap-2"
        >
          <DownloadSimple size={18} weight="bold" />
          Load
        </Button>

        <Button
          onClick={handleUpdateCurrent}
          disabled={!currentPresetName}
          className="font-sans flex items-center gap-2"
        >
          <FloppyDisk size={18} weight="bold" />
          Update
        </Button>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              variant="outline"
              className="font-sans flex items-center gap-2"
            >
              <Plus size={18} weight="bold" />
              Save As
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-sans">Save As New Preset</DialogTitle>
              <DialogDescription className="font-sans">
                Save your current configuration as a new preset.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2 py-4">
              <Label htmlFor="preset-name" className="font-sans">
                Preset Name
              </Label>
              <Input
                id="preset-name"
                value={newPresetName}
                onChange={(e) => setNewPresetName(e.target.value)}
                placeholder="e.g., Racing Setup"
                className="font-sans"
                onKeyDown={(e) => e.key === 'Enter' && handleSaveAsNew()}
              />
            </div>
            <DialogFooter>
              <Button onClick={handleSaveAsNew} className="font-sans">
                Save Preset
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
