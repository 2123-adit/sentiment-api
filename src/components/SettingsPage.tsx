import { useState } from 'react';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Slider } from './ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Bell, Eye, Zap, Download, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function SettingsPage() {
  const [settings, setSettings] = useState({
    autoAnalysis: true,
    showStatistics: true,
    colorBlindMode: false,
    caseSensitive: false,
    matchingMode: 'contains' as 'exact' | 'contains' | 'startsWith',
    analysisSpeed: 50,
    exportFormat: 'json',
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
      exportFormat: 'json',
    });
    toast.success('Pengaturan dikembalikan ke default');
  };

  const handleExportSettings = () => {
    const data = JSON.stringify(settings, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pengaturan-analisis-sentimen.json';
    a.click();
    toast.success('Pengaturan berhasil diekspor');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2">Pengaturan</h2>
        <p className="text-sm text-muted-foreground">
          Sesuaikan pengaturan aplikasi sesuai preferensi Anda
        </p>
      </div>

      {/* Analisis */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-purple-600" />
          <h3>Pengaturan Analisis</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Analisis Otomatis</Label>
              <p className="text-sm text-muted-foreground">
                Analisis teks secara otomatis saat mengetik
              </p>
            </div>
            <Switch
              checked={settings.autoAnalysis}
              onCheckedChange={() => handleToggle('autoAnalysis')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Case Sensitive</Label>
              <p className="text-sm text-muted-foreground">
                Membedakan huruf besar dan kecil dalam pencocokan kata
              </p>
            </div>
            <Switch
              checked={settings.caseSensitive}
              onCheckedChange={() => handleToggle('caseSensitive')}
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <Label>Mode Pencocokan Kata Kunci</Label>
            <RadioGroup
              value={settings.matchingMode}
              onValueChange={(value) =>
                setSettings({ ...settings, matchingMode: value as any })
              }
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="exact" id="exact" />
                <Label htmlFor="exact" className="cursor-pointer">
                  Persis (Exact Match)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="contains" id="contains" />
                <Label htmlFor="contains" className="cursor-pointer">
                  Mengandung (Contains)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="startsWith" id="startsWith" />
                <Label htmlFor="startsWith" className="cursor-pointer">
                  Dimulai dengan (Starts With)
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Kecepatan Analisis</Label>
              <span className="text-sm text-muted-foreground">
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
            <p className="text-xs text-muted-foreground">
              Delay sebelum analisis otomatis dimulai (0 = instant)
            </p>
          </div>
        </div>
      </Card>

      {/* Tampilan */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Eye className="w-5 h-5 text-purple-600" />
          <h3>Pengaturan Tampilan</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Tampilkan Statistik</Label>
              <p className="text-sm text-muted-foreground">
                Tampilkan statistik analisis secara otomatis
              </p>
            </div>
            <Switch
              checked={settings.showStatistics}
              onCheckedChange={() => handleToggle('showStatistics')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Mode Buta Warna</Label>
              <p className="text-sm text-muted-foreground">
                Gunakan pola selain warna untuk membedakan kategori
              </p>
            </div>
            <Switch
              checked={settings.colorBlindMode}
              onCheckedChange={() => handleToggle('colorBlindMode')}
            />
          </div>
        </div>
      </Card>

      {/* Export */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Download className="w-5 h-5 text-purple-600" />
          <h3>Pengaturan Ekspor</h3>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Format Ekspor Default</Label>
            <Select
              value={settings.exportFormat}
              onValueChange={(value) =>
                setSettings({ ...settings, exportFormat: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="txt">Text</SelectItem>
                <SelectItem value="xlsx">Excel</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleExportSettings} variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Ekspor Pengaturan
          </Button>
        </div>
      </Card>

      {/* Reset */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Trash2 className="w-5 h-5 text-red-600" />
          <h3>Reset Pengaturan</h3>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          Kembalikan semua pengaturan ke nilai default
        </p>

        <Button onClick={handleReset} variant="destructive">
          Reset ke Default
        </Button>
      </Card>
    </div>
  );
}
