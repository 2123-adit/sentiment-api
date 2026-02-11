import { ReactNode } from 'react';
import { Battery, Signal, Wifi } from 'lucide-react';

interface MobileFrameProps {
  children: ReactNode;
}

export function MobileFrame({ children }: MobileFrameProps) {
  const currentTime = new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100">
      {/* Phone Frame */}
      <div className="relative w-full max-w-[400px] h-[844px] bg-black rounded-[3rem] p-3 shadow-2xl">
        {/* Screen */}
        <div className="relative w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col">
          {/* Status Bar */}
          <div className="flex items-center justify-between px-6 pt-3 pb-2 bg-white">
            <span className="text-sm">{currentTime}</span>
            <div className="flex items-center gap-1">
              <Signal className="w-4 h-4" />
              <Wifi className="w-4 h-4" />
              <Battery className="w-5 h-4" />
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden">
            {children}
          </div>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full" />
      </div>
    </div>
  );
}
