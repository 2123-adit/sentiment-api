import { useState } from "react";
import { MobileFrame } from "./components/MobileFrame";
import { MobileHeader } from "./components/MobileHeader";
import { MobileNavigation } from "./components/MobileNavigation";
import { MobileTextAnalyzer } from "./components/MobileTextAnalyzer";
import { MobileCategoryTemplates } from "./components/MobileCategoryTemplates";
import { MobileCategoryManager } from "./components/MobileCategoryManager";
import { MobileProfilePage } from "./components/MobileProfilePage";
import { MobileSettingsPage } from "./components/MobileSettingsPage";
import { ScrollArea } from "./components/ui/scroll-area";
import { Toaster } from "./components/ui/sonner";

interface Category {
  id: string;
  name: string;
  color: string;
  keywords: string[];
}

const DEFAULT_CATEGORIES: Category[] = [
  {
    id: "1",
    name: "Positif",
    color: "green",
    keywords: [
      "senang",
      "bagus",
      "hebat",
      "luar biasa",
      "indah",
      "baik",
      "suka",
      "terbaik",
      "mantap",
      "keren",
    ],
  },
  {
    id: "2",
    name: "Negatif",
    color: "red",
    keywords: [
      "sedih",
      "buruk",
      "jelek",
      "tidak bagus",
      "mengecewakan",
      "benci",
      "terburuk",
      "payah",
      "marah",
      "kecewa",
    ],
  },
  {
    id: "3",
    name: "Netral",
    color: "blue",
    keywords: [
      "biasa",
      "standar",
      "normal",
      "rata-rata",
      "cukup",
      "lumayan",
      "oke",
      "sedang",
    ],
  },
];

export default function App() {
  const [categories, setCategories] = useState<Category[]>(
    DEFAULT_CATEGORIES,
  );
  const [activeTab, setActiveTab] = useState("analyze");

  const getHeaderInfo = () => {
    switch (activeTab) {
      case "analyze":
        return {
          title: "Analisis Sentimen",
          subtitle: "Analisis teks secara real-time",
        };
      case "templates":
        return {
          title: "Template Kategori",
          subtitle: "Pilih template yang sesuai",
        };
      case "categories":
        return {
          title: "Kelola Kategori",
          subtitle: "Atur kategori & kata kunci",
        };
      case "profile":
        return {
          title: "Profil Saya",
          subtitle: "Informasi akun Anda",
        };
      case "settings":
        return {
          title: "Pengaturan",
          subtitle: "Sesuaikan preferensi aplikasi",
        };
      default:
        return { title: "Analisis Sentimen", subtitle: "" };
    }
  };

  const headerInfo = getHeaderInfo();

  return (
    <MobileFrame>
      <div className="flex flex-col h-full">
        <MobileHeader
          title={headerInfo.title}
          subtitle={headerInfo.subtitle}
        />

        <ScrollArea className="flex-1">
          {activeTab === "analyze" && (
            <MobileTextAnalyzer categories={categories} />
          )}
          {activeTab === "templates" && (
            <MobileCategoryTemplates
              onSelectTemplate={setCategories}
              currentCategoriesCount={categories.length}
            />
          )}
          {activeTab === "categories" && (
            <MobileCategoryManager
              categories={categories}
              onCategoriesChange={setCategories}
            />
          )}
          {activeTab === "profile" && <MobileProfilePage />}
          {activeTab === "settings" && <MobileSettingsPage />}
        </ScrollArea>

        <MobileNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>
      <Toaster />
    </MobileFrame>
  );
}