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

interface CategoryTemplatesProps {
  onSelectTemplate: (categories: Category[]) => void;
  currentCategoriesCount: number;
}

const TEMPLATES: CategoryTemplate[] = [
  {
    id: 'binary',
    name: '2 Kategori (Biner)',
    description: 'Hanya Positif dan Negatif',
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
    name: '3 Kategori (Terner)',
    description: 'Positif, Negatif, dan Netral',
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
    name: '5 Kategori (Emosi)',
    description: 'Sangat Positif, Positif, Netral, Negatif, Sangat Negatif',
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
  {
    id: 'custom',
    name: 'Kustom',
    description: 'Buat kategori sendiri',
    categories: [],
  },
];

export function CategoryTemplates({ onSelectTemplate, currentCategoriesCount }: CategoryTemplatesProps) {
  const handleSelectTemplate = (template: CategoryTemplate) => {
    const categoriesWithId: Category[] = template.categories.map((cat, index) => ({
      ...cat,
      id: Date.now().toString() + index,
    }));
    onSelectTemplate(categoriesWithId);
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="mb-2">Pilih Template Kategori</h3>
        <p className="text-sm text-muted-foreground">
          Pilih berapa banyak kategori yang ingin Anda gunakan untuk analisis sentimen
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TEMPLATES.map((template) => (
          <Card
            key={template.id}
            className={`p-4 cursor-pointer hover:border-purple-400 transition-all ${
              template.categories.length === currentCategoriesCount && currentCategoriesCount > 0
                ? 'border-purple-500 bg-purple-50'
                : ''
            }`}
            onClick={() => handleSelectTemplate(template)}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="mb-1">{template.name}</h4>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </div>
              {template.categories.length === currentCategoriesCount && currentCategoriesCount > 0 && (
                <Check className="w-5 h-5 text-purple-600 flex-shrink-0" />
              )}
            </div>

            {template.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {template.categories.map((cat, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1.5 px-2 py-1 bg-white rounded-md border text-sm"
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        cat.color === 'green'
                          ? 'bg-green-500'
                          : cat.color === 'red'
                          ? 'bg-red-500'
                          : cat.color === 'blue'
                          ? 'bg-blue-500'
                          : cat.color === 'yellow'
                          ? 'bg-yellow-500'
                          : cat.color === 'orange'
                          ? 'bg-orange-500'
                          : 'bg-gray-500'
                      }`}
                    />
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
