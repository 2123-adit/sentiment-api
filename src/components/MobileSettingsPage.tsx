import { useState } from 'react';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Slider } from './ui/slider';
import { Zap, Eye, Download, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function MobileSettingsPage() {
  const [settings, setSettings] = useState({
    autoAnalysis: true,
    showStatistics: true,
    colorBlindMode: false,
    caseSensitive: false,
    matchingMode: 'contains' as 'exact' | 'contains' | 'startsWith',
    analysisSpeed: 50,
  });

  const handleToggle = (key: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }));
  };

  const handleReset = () => {
    setSettings({
      autoAnalysis: true,
      showStatistics: true,
      colorBlindMode: false,
      caseSensitive: false,
      matchingMode: 'contains',
      analysisSpeed: 50,
    });
    toast.success('Pengaturan dikembalikan ke default');
  };

  return (
    <div className="space-y-3 p-4">
      {/* Analisis */}
      <Card className="p-3">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-purple-600" />
          <h3 className="text-sm">Pengaturan Analisis</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-xs">Analisis Otomatis</Label>
              <p className="text-xs text-muted-foreground">
                Analisis saat mengetik
              </p>
            </div>
            <Switch
              checked={settings.autoAnalysis}
              onCheckedChange={() => handleToggle('autoAnalysis')}
            />
          </div>

          <div className="h-px bg-border" />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-xs">Case Sensitive</Label>
              <p className="text-xs text-muted-foreground">
                Bedakan huruf besar/kecil
              </p>
            </div>
            <Switch
              checked={settings.caseSensitive}
              onCheckedChange={() => handleToggle('caseSensitive')}
            />
          </div>

          <div className="h-px bg-border" />

          <div className="space-y-2">
            <Label className="text-xs">Mode Pencocokan</Label>
            <RadioGroup
              value={settings.matchingMode}
              onValueChange={(value) =>
                setSettings({ ...settings, matchingMode: value as any })
              }
              className="space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="exact" id="exact" />
                <Label htmlFor="exact" className="text-xs cursor-pointer">
                  Persis
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="contains" id="contains" />
                <Label htmlFor="contains" className="text-xs cursor-pointer">
                  Mengandung
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="startsWith" id="startsWith" />
                <Label htmlFor="startsWith" className="text-xs cursor-pointer">
                  Dimulai dengan
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="h-px bg-border" />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs">Kecepatan Analisis</Label>
              <span className="text-xs text-muted-foreground">
                {settings.analysisSpeed}ms
              </span>
            </div>
            <Slider
              value={[settings.analysisSpeed]}
              onValueChange={(value) =>
                setSettings({ ...settings, analysisSpeed: value[0] })
              }
              min={0}
              max={1000}
              step={50}
            />
          </div>
        </div>
      </Card>

      {/* Tampilan */}
      <Card className="p-3">
        <div className="flex items-center gap-2 mb-3">
          <Eye className="w-4 h-4 text-purple-600" />
          <h3 className="text-sm">Pengaturan Tampilan</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-xs">Tampilkan Statistik</Label>
              <p className="text-xs text-muted-foreground">
                Auto-show statistik
              </p>
            </div>
            <Switch
              checked={settings.showStatistics}
              onCheckedChange={() => handleToggle('showStatistics')}
            />
          </div>

          <div className="h-px bg-border" />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-xs">Mode Buta Warna</Label>
              <p className="text-xs text-muted-foreground">
                Gunakan pola tambahan
              </p>
            </div>
            <Switch
              checked={settings.colorBlindMode}
              onCheckedChange={() => handleToggle('colorBlindMode')}
            />
          </div>
        </div>
      </Card>

      {/* Reset */}
      <Card className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <Trash2 className="w-4 h-4 text-red-600" />
          <h3 className="text-sm">Reset Pengaturan</h3>
        </div>

        <p className="text-xs text-muted-foreground mb-3">
          Kembalikan semua pengaturan ke nilai default
        </p>

        <Button onClick={handleReset} variant="destructive" size="sm" className="w-full text-xs">
          Reset ke Default
        </Button>
      </Card>
    </div>
  );
}
