import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Upload, FileText, X } from 'lucide-react';
import { toast } from 'sonner';

interface MobileFileUploaderProps {
  onFileRead: (content: string, filename: string) => void;
}

export function MobileFileUploader({ onFileRead }: MobileFileUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    const validTypes = [
      'text/plain',
      'text/csv',
      'application/json',
    ];

    const isValidType = validTypes.includes(file.type) || 
                        file.name.endsWith('.txt') || 
                        file.name.endsWith('.csv') ||
                        file.name.endsWith('.json');

    if (!isValidType) {
      toast.error('Tipe file tidak didukung');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran file maks 5MB');
      return;
    }

    setSelectedFile(file);
    readFile(file);
  };

  const readFile = (file: File) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (content) {
        onFileRead(content, file.name);
        toast.success(`File berhasil dimuat`);
      }
    };

    reader.onerror = () => {
      toast.error('Gagal membaca file');
    };

    reader.readAsText(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="p-4 border-2 border-dashed border-gray-300">
      <div className="flex flex-col items-center text-center">
        <Upload className="w-8 h-8 mb-2 text-gray-400" />
        
        {!selectedFile ? (
          <>
            <p className="text-xs mb-2">Upload file untuk analisis</p>
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              Pilih File
            </Button>
            <p className="text-xs text-muted-foreground mt-2">
              TXT, CSV, JSON (Max 5MB)
            </p>
          </>
        ) : (
          <div className="w-full">
            <div className="flex items-center justify-between p-2 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-600" />
                <div className="text-left">
                  <p className="text-xs truncate max-w-[180px]">{selectedFile.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(selectedFile.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={clearFile}
                className="h-6 w-6"
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.csv,.json"
        onChange={handleFileInputChange}
        className="hidden"
      />
    </Card>
  );
}
