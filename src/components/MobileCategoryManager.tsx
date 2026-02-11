import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { X, Plus } from 'lucide-react';
import { Card } from './ui/card';

interface Category {
  id: string;
  name: string;
  color: string;
  keywords: string[];
}

interface MobileCategoryManagerProps {
  categories: Category[];
  onCategoriesChange: (categories: Category[]) => void;
}

const COLOR_OPTIONS = [
  { name: 'green', class: 'bg-green-500' },
  { name: 'red', class: 'bg-red-500' },
  { name: 'blue', class: 'bg-blue-500' },
  { name: 'yellow', class: 'bg-yellow-500' },
  { name: 'purple', class: 'bg-purple-500' },
  { name: 'orange', class: 'bg-orange-500' },
  { name: 'pink', class: 'bg-pink-500' },
  { name: 'indigo', class: 'bg-indigo-500' },
];

export function MobileCategoryManager({ categories, onCategoriesChange }: MobileCategoryManagerProps) {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newKeyword, setNewKeyword] = useState<{ [key: string]: string }>({});

  const addCategory = () => {
    if (!newCategoryName.trim()) return;

    const newCategory: Category = {
      id: Date.now().toString(),
      name: newCategoryName,
      color: COLOR_OPTIONS[categories.length % COLOR_OPTIONS.length].name,
      keywords: [],
    };

    onCategoriesChange([...categories, newCategory]);
    setNewCategoryName('');
  };

  const removeCategory = (id: string) => {
    onCategoriesChange(categories.filter(cat => cat.id !== id));
  };

  const addKeyword = (categoryId: string) => {
    const keyword = newKeyword[categoryId]?.trim();
    if (!keyword) return;

    onCategoriesChange(
      categories.map(cat =>
        cat.id === categoryId
          ? { ...cat, keywords: [...cat.keywords, keyword.toLowerCase()] }
          : cat
      )
    );

    setNewKeyword({ ...newKeyword, [categoryId]: '' });
  };

  const removeKeyword = (categoryId: string, keywordToRemove: string) => {
    onCategoriesChange(
      categories.map(cat =>
        cat.id === categoryId
          ? { ...cat, keywords: cat.keywords.filter(k => k !== keywordToRemove) }
          : cat
      )
    );
  };

  const getColorClass = (color: string) => {
    return COLOR_OPTIONS.find(c => c.name === color)?.class || 'bg-gray-500';
  };

  return (
    <div className="space-y-3 p-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <p className="text-xs">
          💡 Kelola kategori dan kata kunci untuk analisis yang lebih akurat
        </p>
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="Nama kategori baru"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addCategory()}
          className="text-sm"
        />
        <Button onClick={addCategory} disabled={categories.length >= 10} size="sm">
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2">
        {categories.map((category) => (
          <Card key={category.id} className="p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${getColorClass(category.color)}`} />
                <span className="text-sm">{category.name}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => removeCategory(category.id)}
              >
                <X className="w-3.5 h-3.5" />
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex gap-2">
                <Input
                  placeholder="Tambah kata kunci"
                  value={newKeyword[category.id] || ''}
                  onChange={(e) =>
                    setNewKeyword({ ...newKeyword, [category.id]: e.target.value })
                  }
                  onKeyPress={(e) => e.key === 'Enter' && addKeyword(category.id)}
                  className="text-sm"
                />
                <Button size="sm" onClick={() => addKeyword(category.id)} className="text-xs">
                  +
                </Button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {category.keywords.map((keyword) => (
                  <Badge
                    key={keyword}
                    variant="secondary"
                    className="flex items-center gap-1 text-xs"
                  >
                    {keyword}
                    <button
                      onClick={() => removeKeyword(category.id, keyword)}
                      className="ml-0.5 hover:bg-black/10 rounded-full"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </Badge>
                ))}
                {category.keywords.length === 0 && (
                  <span className="text-xs text-muted-foreground">
                    Belum ada kata kunci
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}

        {categories.length === 0 && (
          <div className="text-center py-6 text-sm text-muted-foreground">
            Tambahkan kategori pertama Anda
          </div>
        )}
      </div>
    </div>
  );
}
