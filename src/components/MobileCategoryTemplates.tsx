import { Button } from './ui/button';
import { Card } from './ui/card';
import { Check } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  color: string;
  keywords: string[];
}

interface CategoryTemplate {
  id: string;
  name: string;
  description: string;
  categories: Omit<Category, 'id'>[];
}

interface MobileCategoryTemplatesProps {
  onSelectTemplate: (categories: Category[]) => void;
  currentCategoriesCount: number;
}

const TEMPLATES: CategoryTemplate[] = [
  {
    id: 'binary',
    name: '2 Kategori',
    description: 'Positif dan Negatif',
    categories: [
      {
        name: 'Positif',
        color: 'green',
        keywords: ['senang', 'bagus', 'hebat', 'luar biasa', 'indah', 'baik', 'suka', 'terbaik', 'mantap', 'keren'],
      },
      {
        name: 'Negatif',
        color: 'red',
        keywords: ['sedih', 'buruk', 'jelek', 'tidak bagus', 'mengecewakan', 'benci', 'terburuk', 'payah', 'marah', 'kecewa'],
      },
    ],
  },
  {
    id: 'ternary',
    name: '3 Kategori',
    description: 'Positif, Negatif, Netral',
    categories: [
      {
        name: 'Positif',
        color: 'green',
        keywords: ['senang', 'bagus', 'hebat', 'luar biasa', 'indah', 'baik', 'suka', 'terbaik', 'mantap', 'keren'],
      },
      {
        name: 'Negatif',
        color: 'red',
        keywords: ['sedih', 'buruk', 'jelek', 'tidak bagus', 'mengecewakan', 'benci', 'terburuk', 'payah', 'marah', 'kecewa'],
      },
      {
        name: 'Netral',
        color: 'blue',
        keywords: ['biasa', 'standar', 'normal', 'rata-rata', 'cukup', 'lumayan', 'oke', 'sedang'],
      },
    ],
  },
  {
    id: 'emotion',
    name: '5 Kategori',
    description: 'Sangat Positif hingga Sangat Negatif',
    categories: [
      {
        name: 'Sangat Positif',
        color: 'green',
        keywords: ['luar biasa', 'sempurna', 'fantastis', 'hebat sekali', 'sangat bagus', 'terbaik'],
      },
      {
        name: 'Positif',
        color: 'blue',
        keywords: ['senang', 'bagus', 'baik', 'suka', 'mantap', 'keren'],
      },
      {
        name: 'Netral',
        color: 'yellow',
        keywords: ['biasa', 'standar', 'normal', 'rata-rata', 'cukup', 'oke'],
      },
      {
        name: 'Negatif',
        color: 'orange',
        keywords: ['buruk', 'jelek', 'tidak bagus', 'kecewa', 'kurang'],
      },
      {
        name: 'Sangat Negatif',
        color: 'red',
        keywords: ['sangat buruk', 'terburuk', 'payah sekali', 'mengecewakan', 'benci', 'marah'],
      },
    ],
  },
];

export function MobileCategoryTemplates({ onSelectTemplate, currentCategoriesCount }: MobileCategoryTemplatesProps) {
  const handleSelectTemplate = (template: CategoryTemplate) => {
    const categoriesWithId: Category[] = template.categories.map((cat, index) => ({
      ...cat,
      id: Date.now().toString() + index,
    }));
    onSelectTemplate(categoriesWithId);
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
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <p className="text-xs">
          💡 Pilih template kategori sesuai kebutuhan analisis Anda
        </p>
      </div>

      <div className="space-y-3">
        {TEMPLATES.map((template) => (
          <Card
            key={template.id}
            className={`p-3 cursor-pointer transition-all ${
              template.categories.length === currentCategoriesCount && currentCategoriesCount > 0
                ? 'border-purple-500 bg-purple-50'
                : 'hover:border-purple-300'
            }`}
            onClick={() => handleSelectTemplate(template)}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="text-sm mb-0.5">{template.name}</h4>
                <p className="text-xs text-muted-foreground">{template.description}</p>
              </div>
              {template.categories.length === currentCategoriesCount && currentCategoriesCount > 0 && (
                <Check className="w-4 h-4 text-purple-600 flex-shrink-0" />
              )}
            </div>

            {template.categories.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {template.categories.map((cat, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 px-2 py-0.5 bg-white rounded border text-xs"
                  >
                    <div className={`w-2 h-2 rounded-full ${getBgColorClass(cat.color)}`} />
                    <span>{cat.name}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
