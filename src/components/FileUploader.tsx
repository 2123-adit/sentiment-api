import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Upload, FileText, X, Download } from 'lucide-react';
import { toast } from 'sonner';

interface FileUploaderProps {
  onFileRead: (content: string, filename: string) => void;
}

export function FileUploader({ onFileRead }: FileUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    // Check file type
    const validTypes = [
      'text/plain',
      'text/csv',
      'application/json',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    const isValidType = validTypes.includes(file.type) || 
                        file.name.endsWith('.txt') || 
                        file.name.endsWith('.csv') ||
                        file.name.endsWith('.json');

    if (!isValidType) {
      toast.error('Tipe file tidak didukung. Gunakan file TXT, CSV, atau JSON');
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran file terlalu besar. Maksimal 5MB');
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
        toast.success(`File "${file.name}" berhasil dimuat`);
      }
    };

    reader.onerror = () => {
      toast.error('Gagal membaca file');
    };

    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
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
    <div className="space-y-3">
      <Card
        className={`p-6 border-2 border-dashed transition-all ${
          isDragging
            ? 'border-purple-500 bg-purple-50'
            : 'border-gray-300 hover:border-purple-400'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="flex flex-col items-center justify-center text-center">
          <Upload className={`w-10 h-10 mb-3 ${isDragging ? 'text-purple-600' : 'text-gray-400'}`} />
          
          {!selectedFile ? (
            <>
              <p className="text-sm mb-2">
                Seret file ke sini atau
              </p>
              <Button
                onClick={() => fileInputRef.current?.click()}
                variant="outline"
                size="sm"
              >
                Pilih File
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                Mendukung TXT, CSV, JSON (Max 5MB)
              </p>
            </>
          ) : (
            <div className="w-full">
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  <div className="text-left">
                    <p className="text-sm">{selectedFile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(selectedFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearFile}
                  className="h-8 w-8"
                >
                  <X className="w-4 h-4" />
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
    </div>
  );
}
