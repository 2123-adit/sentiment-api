import { Brain, Menu, Bell } from 'lucide-react';
import { Button } from './ui/button';

interface MobileHeaderProps {
  title: string;
  subtitle?: string;
}

export function MobileHeader({ title, subtitle }: MobileHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-4 shadow-md">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Brain className="w-6 h-6" />
          <h1 className="text-lg">{title}</h1>
        </div>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
          <Bell className="w-5 h-5" />
        </Button>
      </div>
      {subtitle && (
        <p className="text-sm text-purple-100">
          {subtitle}
        </p>
      )}
    </div>
  );
}
