import { useState } from 'react';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from './ui/drawer';
import { Button } from './ui/button';
import { Check, Type, FileText, Download } from 'lucide-react';
import { MobileFileUploader } from './MobileFileUploader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { toast } from 'sonner';

interface Category {
  id: string;
  name: string;
  color: string;
  keywords: string[];
}

interface AnalyzedItem {
  content: string;
  category: Category | null;
  index: number;
}

interface MobileTextAnalyzerProps {
  categories: Category[];
}

export function MobileTextAnalyzer({ categories }: MobileTextAnalyzerProps) {
  const [text, setText] = useState('');
  const [inputMode, setInputMode] = useState<'text' | 'file'>('text');
  const [analysisMode, setAnalysisMode] = useState<'word' | 'sentence'>('word');
  const [fileName, setFileName] = useState('');
  const [manualOverrides, setManualOverrides] = useState<{ [index: number]: string | null }>({});

  const handleFileRead = (content: string, filename: string) => {
    setText(content);
    setFileName(filename);
    setManualOverrides({});
  };

  const analyzeByWord = (inputText: string): AnalyzedItem[] => {
    const words = inputText
      .toLowerCase()
      .split(/\s+/)
      .filter(word => word.trim().length > 0);

    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?;:()]/g, '');
      
      if (manualOverrides[index] !== undefined) {
        const category = categories.find(cat => cat.id === manualOverrides[index]) || null;
        return { content: cleanWord, category, index };
      }
      
      for (const category of categories) {
        if (category.keywords.some(keyword => cleanWord.includes(keyword))) {
          return { content: cleanWord, category, index };
        }
      }

      return { content: cleanWord, category: null, index };
    });
  };

  const analyzeBySentence = (inputText: string): AnalyzedItem[] => {
    const sentences = inputText
      .split(/[.!?]+/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    return sentences.map((sentence, index) => {
      if (manualOverrides[index] !== undefined) {
        const category = categories.find(cat => cat.id === manualOverrides[index]) || null;
        return { content: sentence, category, index };
      }

      // Analyze sentence by checking if it contains keywords
      const lowerSentence = sentence.toLowerCase();
      const categoryScores = categories.map(cat => ({
        category: cat,
        score: cat.keywords.filter(keyword => lowerSentence.includes(keyword)).length,
      }));

      const bestMatch = categoryScores.reduce((best, current) => 
        current.score > best.score ? current : best
      );

      return {
        content: sentence,
        category: bestMatch.score > 0 ? bestMatch.category : null,
        index,
      };
    });
  };

  const analyzedItems = analysisMode === 'word' 
    ? analyzeByWord(text)
    : analyzeBySentence(text);

  const handleCategoryChange = (itemIndex: number, categoryId: string | null) => {
    setManualOverrides(prev => ({
      ...prev,
      [itemIndex]: categoryId
    }));
  };

  const getCategoryStats = () => {
    const stats = categories.map(cat => ({
      category: cat,
      count: analyzedItems.filter(item => item.category?.id === cat.id).length,
    }));

    const uncategorized = analyzedItems.filter(item => item.category === null).length;
    const total = analyzedItems.length;

    return { stats, uncategorized, total };
  };

  const { stats, uncategorized, total } = getCategoryStats();

  const exportResults = () => {
    const results = {
      fileName: fileName || 'manual-input',
      analysisMode,
      timestamp: new Date().toISOString(),
      total,
      statistics: stats.map(s => ({
        category: s.category.name,
        count: s.count,
        percentage: ((s.count / total) * 100).toFixed(2) + '%',
      })),
      uncategorized: {
        count: uncategorized,
        percentage: ((uncategorized / total) * 100).toFixed(2) + '%',
      },
      items: analyzedItems.map(item => ({
        content: item.content,
        category: item.category?.name || 'Tidak Berkategori',
      })),
    };

    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analisis-sentimen-${Date.now()}.json`;
    a.click();
    toast.success('Hasil berhasil diekspor');
  };

  const getColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      green: 'bg-green-100 text-green-800 border-green-300',
      red: 'bg-red-100 text-red-800 border-red-300',
      blue: 'bg-blue-100 text-blue-800 border-blue-300',
      yellow: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      purple: 'bg-purple-100 text-purple-800 border-purple-300',
      orange: 'bg-orange-100 text-orange-800 border-orange-300',
      pink: 'bg-pink-100 text-pink-800 border-pink-300',
      indigo: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    };
    return colorMap[color] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getBgColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      green: 'bg-green-500',
      red: 'bg-red-500',
      blue: 'bg-blue-500',
      yellow: 'bg-yellow-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500',
      pink: 'bg-pink-500',
      indigo: 'bg-indigo-500',
    };
    return colorMap[color] || 'bg-gray-500';
  };

  return (
    <div className="space-y-3 p-4">
      {/* Input Mode Tabs */}
      <Tabs value={inputMode} onValueChange={(v) => setInputMode(v as 'text' | 'file')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="text" className="text-xs">
            <Type className="w-3 h-3 mr-1" />
            Teks Manual
          </TabsTrigger>
          <TabsTrigger value="file" className="text-xs">
            <FileText className="w-3 h-3 mr-1" />
            Upload File
          </TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="mt-3">
          <Textarea
            placeholder="Masukkan teks untuk dianalisis..."
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setManualOverrides({});
            }}
            rows={5}
            className="resize-none text-sm"
          />
        </TabsContent>

        <TabsContent value="file" className="mt-3">
          <MobileFileUploader onFileRead={handleFileRead} />
        </TabsContent>
      </Tabs>

      {/* Analysis Mode Selection */}
      {text.trim() && (
        <>
          <Card className="p-3">
            <Label className="text-xs mb-2 block">Mode Analisis:</Label>
            <RadioGroup value={analysisMode} onValueChange={(v) => {
              setAnalysisMode(v as 'word' | 'sentence');
              setManualOverrides({});
            }}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="word" id="word" />
                <Label htmlFor="word" className="text-xs cursor-pointer">
                  Per Kata ({analyzeByWord(text).length} kata)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sentence" id="sentence" />
                <Label htmlFor="sentence" className="text-xs cursor-pointer">
                  Per Kalimat ({analyzeBySentence(text).length} kalimat)
                </Label>
              </div>
            </RadioGroup>
          </Card>

          {/* Results */}
          <Card className="p-3">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-sm mb-0.5">Hasil Analisis</h3>
                <p className="text-xs text-muted-foreground">
                  {total} {analysisMode === 'word' ? 'kata' : 'kalimat'}
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={exportResults} className="text-xs h-7">
                <Download className="w-3 h-3 mr-1" />
                Export
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-1.5 max-h-[200px] overflow-y-auto">
              {analyzedItems.map((item) => (
                <Drawer key={item.index}>
                  <DrawerTrigger asChild>
                    <Badge
                      variant="outline"
                      className={`cursor-pointer text-xs ${
                        item.category
                          ? getColorClass(item.category.color)
                          : 'bg-gray-100 text-gray-600 border-gray-300'
                      } ${analysisMode === 'sentence' ? 'max-w-full whitespace-normal text-left h-auto py-1' : ''}`}
                    >
                      {analysisMode === 'word' 
                        ? item.content
                        : item.content.length > 50 
                          ? item.content.substring(0, 50) + '...'
                          : item.content
                      }
                    </Badge>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle className="text-sm">
                        {analysisMode === 'word' ? 'Pilih kategori' : 'Kategori kalimat'}
                      </DrawerTitle>
                      {analysisMode === 'sentence' && (
                        <p className="text-xs text-muted-foreground mt-1">"{item.content}"</p>
                      )}
                    </DrawerHeader>
                    <div className="p-4 space-y-2 max-h-[300px] overflow-y-auto">
                      {categories.map((category) => (
                        <Button
                          key={category.id}
                          variant="outline"
                          className="w-full justify-between h-auto py-2"
                          onClick={() => handleCategoryChange(item.index, category.id)}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getBgColorClass(category.color)}`} />
                            <span className="text-xs">{category.name}</span>
                          </div>
                          {item.category?.id === category.id && (
                            <Check className="w-3 h-3 text-green-600" />
                          )}
                        </Button>
                      ))}
                      <Button
                        variant="outline"
                        className="w-full justify-between h-auto py-2"
                        onClick={() => handleCategoryChange(item.index, null)}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-gray-400" />
                          <span className="text-xs">Tidak Berkategori</span>
                        </div>
                        {item.category === null && (
                          <Check className="w-3 h-3 text-green-600" />
                        )}
                      </Button>
                    </div>
                  </DrawerContent>
                </Drawer>
              ))}
            </div>
          </Card>

          {/* Statistics */}
          <Card className="p-3">
            <h3 className="text-sm mb-2">Statistik</h3>
            <div className="space-y-2">
              {stats.map(({ category, count }) => {
                const percentage = total > 0 ? ((count / total) * 100).toFixed(1) : 0;
                return (
                  <div key={category.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${getBgColorClass(category.color)}`} />
                        <span>{category.name}</span>
                      </div>
                      <span className="text-muted-foreground">
                        {count} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getBgColorClass(category.color)}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-gray-400" />
                    <span>Tidak Berkategori</span>
                  </div>
                  <span className="text-muted-foreground">
                    {uncategorized} ({total > 0 ? ((uncategorized / total) * 100).toFixed(1) : 0}%)
                  </span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gray-400"
                    style={{ width: `${total > 0 ? (uncategorized / total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
