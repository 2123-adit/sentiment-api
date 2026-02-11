import { useState } from 'react';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Button } from './ui/button';
import { Check } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  color: string;
  keywords: string[];
}

interface AnalyzedWord {
  word: string;
  category: Category | null;
  index: number;
}

interface TextAnalyzerProps {
  categories: Category[];
}

export function TextAnalyzer({ categories }: TextAnalyzerProps) {
  const [text, setText] = useState('');
  const [aiResult, setAiResult] = useState<{ label: string; confidence: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [manualOverrides, setManualOverrides] = useState<{ [index: number]: string | null }>({});

  const analyzeText = (inputText: string): AnalyzedWord[] => {
    const words = inputText.toLowerCase().split(/\s+/).filter(word => word.trim().length > 0);

    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?;:()]/g, '');

      if (manualOverrides[index] !== undefined) {
        const category = categories.find(cat => cat.id === manualOverrides[index]) || null;
        return { word: cleanWord, category, index };
      }

      for (const category of categories) {
        if (category.keywords.some(keyword => cleanWord.includes(keyword))) {
          return { word: cleanWord, category, index };
        }
      }

      return { word: cleanWord, category: null, index };
    });
  };

  const analyzedWords = analyzeText(text);

  const handleCategoryChange = (wordIndex: number, categoryId: string | null) => {
    setManualOverrides(prev => ({ ...prev, [wordIndex]: categoryId }));
  };

  const getCategoryStats = () => {
    const stats = categories.map(cat => ({
      category: cat,
      count: analyzedWords.filter(w => w.category?.id === cat.id).length,
    }));
    const uncategorized = analyzedWords.filter(w => w.category === null).length;
    return { stats, uncategorized };
  };

  const { stats, uncategorized } = getCategoryStats();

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

  // 🔥 CONNECT TO FASTAPI
  const analyzeWithAI = async () => {
    if (!text.trim()) return;

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("API error");

      const data = await res.json();

      setAiResult({
        label: data.sentiment,   // ✅ SESUAI API
        confidence: Number(data.confidence) || 0,
      });


    } catch (error) {
      console.error("API Error:", error);
      setAiResult({ label: "Error", confidence: 0 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Masukkan teks untuk dianalisis sentimen..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        className="resize-none"
      />

      <Button onClick={analyzeWithAI} className="w-full">
        {loading ? "Menganalisis..." : "Analisis Sentimen AI"}
      </Button>

      {text.trim() && (
        <>
          {aiResult && (
            <Card className="p-4 border-2 border-indigo-500">
              <h3 className="mb-2">Hasil Model LSTM + FastText</h3>
              <p><b>Label:</b> {aiResult.label}</p>
              <p><b>Confidence:</b> {(aiResult.confidence * 100).toFixed(2)}%</p>
            </Card>
          )}

          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3>Hasil Analisis</h3>
              <span className="text-sm text-muted-foreground">Klik kata untuk edit kategori</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {analyzedWords.map((item) => (
                <Popover key={item.index}>
                  <PopoverTrigger asChild>
                    <Badge
                      variant="outline"
                      className={`cursor-pointer hover:opacity-80 transition-opacity ${
                        item.category
                          ? getColorClass(item.category.color)
                          : 'bg-gray-100 text-gray-600 border-gray-300'
                      }`}
                    >
                      {item.word}
                    </Badge>
                  </PopoverTrigger>
                  <PopoverContent className="w-48 p-2">
                    <div className="space-y-1">
                      <div className="px-2 py-1.5 text-sm">Pilih kategori:</div>
                      {categories.map((category) => (
                        <Button
                          key={category.id}
                          variant="ghost"
                          size="sm"
                          className="w-full justify-between"
                          onClick={() => handleCategoryChange(item.index, category.id)}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full bg-${category.color}-500`} />
                            <span>{category.name}</span>
                          </div>
                          {item.category?.id === category.id && <Check className="w-4 h-4" />}
                        </Button>
                      ))}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-between"
                        onClick={() => handleCategoryChange(item.index, null)}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gray-400" />
                          <span>Tidak Berkategori</span>
                        </div>
                        {item.category === null && <Check className="w-4 h-4" />}
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="mb-3">Statistik</h3>
            <div className="space-y-2">
              {stats.map(({ category, count }) => (
                <div key={category.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-${category.color}-500`} />
                    <span>{category.name}</span>
                  </div>
                  <Badge variant="secondary">{count}</Badge>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-400" />
                  <span>Tidak Berkategori</span>
                </div>
                <Badge variant="secondary">{uncategorized}</Badge>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
