import { ReactNode } from 'react';
import { Screen } from '../App';

interface Props {
  title?: string;
  icon?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightElement?: ReactNode;
}

export default function TopNav({ title, icon, showBack, onBack, rightElement }: Props) {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-6 bg-transparent backdrop-blur-xl pointer-events-auto">
      <div className="flex items-center gap-4">
        {showBack ? (
          <button onClick={onBack} className="p-2 text-[#00f3ff] active:scale-95 transition-transform">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        ) : (
          <button className="flex items-center justify-center w-12 h-12 rounded-lg bg-surface-container-low/40 border border-outline-variant/15 text-[#00f3ff] hover:text-cyan-300 transition-all active:scale-95">
            <span className="material-symbols-outlined">settings</span>
          </button>
        )}
        {title && showBack && (
          <h1 className="text-2xl font-bold tracking-[0.2em] text-[#00f3ff] drop-shadow-[0_0_8px_rgba(0,243,255,0.4)] font-headline uppercase hidden md:block">
            {title}
          </h1>
        )}
      </div>
      
      <div className="flex items-center gap-6">
        {rightElement ? rightElement : (
          <div className="flex items-center gap-3 bg-surface-container-lowest/60 px-4 py-2 rounded-full border border-outline-variant/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            {icon && <span className="material-symbols-outlined text-tertiary-container text-sm">{icon}</span>}
            <span className="font-headline font-bold tracking-widest text-on-surface text-sm">{title && !showBack ? title : "1,240"}</span>
          </div>
        )}
      </div>
    </header>
  );
}
