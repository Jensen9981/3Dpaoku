import { Screen } from '../App';

interface Props {
  active: 'home' | 'modes' | 'ranks';
  onNavigate: (screen: Screen) => void;
}

export default function BottomNav({ active, onNavigate }: Props) {
  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pb-6 bg-slate-950/40 backdrop-blur-2xl rounded-t-xl shadow-[0_-4px_20px_rgba(0,243,255,0.1)]">
      <button 
        onClick={() => onNavigate('menu')}
        className={`flex flex-col items-center justify-center p-3 transition-all active:scale-90 duration-150 ${active === 'home' ? 'bg-[#00f3ff]/20 text-cyan-300 rounded-lg shadow-[0_0_15px_rgba(0,243,255,0.3)]' : 'text-slate-500 hover:bg-slate-800/50 hover:text-cyan-200'}`}>
        <span className="material-symbols-outlined">home</span>
        <span className="font-headline text-[10px] tracking-widest uppercase mt-1">home</span>
      </button>
      
      <button 
        onClick={() => onNavigate('hangar')}
        className={`flex flex-col items-center justify-center p-3 transition-all active:scale-90 duration-150 ${active === 'modes' ? 'bg-[#00f3ff]/20 text-cyan-300 rounded-lg shadow-[0_0_15px_rgba(0,243,255,0.3)]' : 'text-slate-500 hover:bg-slate-800/50 hover:text-cyan-200'}`}>
        <span className="material-symbols-outlined filled">sports_esports</span>
        <span className="font-headline text-[10px] tracking-widest uppercase mt-1">modes</span>
      </button>
      
      <button 
        onClick={() => onNavigate('results')}
        className={`flex flex-col items-center justify-center p-3 transition-all active:scale-90 duration-150 ${active === 'ranks' ? 'bg-[#00f3ff]/20 text-cyan-300 rounded-lg shadow-[0_0_15px_rgba(0,243,255,0.3)]' : 'text-slate-500 hover:bg-slate-800/50 hover:text-cyan-200'}`}>
        <span className="material-symbols-outlined">leaderboard</span>
        <span className="font-headline text-[10px] tracking-widest uppercase mt-1">ranks</span>
      </button>
    </nav>
  );
}
