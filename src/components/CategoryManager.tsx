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

interface CategoryManagerProps {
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

export function CategoryManager({ categories, onCategoriesChange }: CategoryManagerProps) {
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
    <div className="space-y-4">
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm">
          💡 <strong>Tips:</strong> Anda bisa menambah atau menghapus kategori sesuai kebutuhan. Minimal 2 kategori, maksimal 10 kategori.
        </p>
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="Nama kategori baru"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addCategory()}
        />
        <Button onClick={addCategory} disabled={categories.length >= 10}>
          <Plus className="w-4 h-4 mr-2" />
          Tambah Kategori
        </Button>
      </div>

      <div className="space-y-3">
        {categories.map((category) => (
          <Card key={category.id} className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${getColorClass(category.color)}`} />
                <span>{category.name}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeCategory(category.id)}
              >
                <X className="w-4 h-4" />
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
                />
                <Button size="sm" onClick={() => addKeyword(category.id)}>
                  Tambah
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.keywords.map((keyword) => (
                  <Badge
                    key={keyword}
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {keyword}
                    <button
                      onClick={() => removeKeyword(category.id, keyword)}
                      className="ml-1 hover:bg-black/10 rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                {category.keywords.length === 0 && (
                  <span className="text-sm text-muted-foreground">
                    Belum ada kata kunci
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}

        {categories.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            Tambahkan kategori sentimen pertama Anda untuk memulai
          </div>
        )}
      </div>
    </div>
  );
}
