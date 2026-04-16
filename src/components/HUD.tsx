import { Screen } from '../App';

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function HUD({ onNavigate }: Props) {
  return (
    <div className="bg-surface text-on-surface font-body overflow-hidden h-screen w-full relative">
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat track-perspective flex items-center justify-center"
        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDNNb-TdPPTF8CH2kbFNt--w1yg9PrILwUJ2Q6aEX3rSSQvRSjYX6h2SSx-XDgjtld-skz0_Wamcb2ADo_prR0tdklrFiFV3VX0yhpYgrJkrAHXtJwRkvXG7oxILZSIICXrene2D2n9wxPy5ymuj-7av07b5Yd6l31h47yffaEkeYSyfW69vL8dpQFBdDNiOvfGitpWgH47icwivb8wVwogYo6kKC1ib9lPwwvnvZ-B5xjyMUrk8-OiIlIlcADkPXD7yacQbI6iWg')` }}>
        
        <div className="absolute bottom-0 w-full h-full bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"></div>
        <div className="relative w-[120%] h-[200%] -rotate-x-60 translate-y-1/2 flex justify-center gap-1">
          <div className="w-1/3 border-x border-primary-container/20 bg-gradient-to-b from-primary-container/5 to-transparent"></div>
          <div className="w-1/3 border-x border-primary-container/40 bg-gradient-to-b from-primary-container/10 to-transparent"></div>
          <div className="w-1/3 border-x border-primary-container/20 bg-gradient-to-b from-primary-container/5 to-transparent"></div>
        </div>
      </div>

      <div className="relative z-10 w-full h-full flex flex-col p-4 md:p-8 pointer-events-none">
        
        <div className="flex justify-between items-start w-full">
          <div className="pointer-events-auto">
            <button 
              onClick={() => onNavigate('results')}
              className="hud-glass px-3 md:px-4 py-2 flex items-center gap-2 group transition-all active:scale-95 rounded">
              <span className="material-symbols-outlined text-primary-container text-xl">pause</span>
              <span className="font-label text-xs tracking-[0.2em] uppercase font-bold text-primary-fixed-dim hidden md:inline">PAUSE</span>
            </button>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center top-4 md:top-8">
            <span className="font-label text-[10px] tracking-[0.4em] uppercase text-on-surface-variant opacity-60 mb-1">SCORE</span>
            <div className="font-mono text-4xl md:text-6xl font-bold text-primary-container neon-glow-primary tracking-tighter">
              004320
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hud-glass px-3 md:px-5 py-2 flex items-center gap-2 md:gap-3 rounded">
              <div className="flex flex-col items-end">
                <span className="font-label text-[8px] md:text-[9px] tracking-[0.2em] uppercase text-secondary-fixed-dim/60 leading-none">FRAGMENTS</span>
                <span className="font-headline text-xl md:text-2xl font-bold text-secondary">12</span>
              </div>
              <span className="material-symbols-outlined text-secondary text-xl md:text-2xl filled">view_in_ar</span>
            </div>
          </div>
        </div>

        <div className="flex-grow flex items-center justify-center">
          <div className="absolute right-[5%] md:right-[15%] top-1/3 rotate-3">
            <div className="hud-glass p-3 md:p-4 border-l-4 border-l-tertiary-container rounded">
              <span className="font-label text-[10px] tracking-[0.2em] text-tertiary-fixed-dim block mb-1">STREAK</span>
              <span className="font-headline text-3xl md:text-4xl font-extrabold text-tertiary-container italic">x4.5</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end w-full pb-4 md:pb-8">
          <div className="flex flex-col gap-2 w-32 md:w-64">
            <div className="flex justify-between items-end px-1">
              <span className="font-label text-[8px] md:text-[10px] tracking-[0.2em] uppercase text-primary-fixed-dim">VELOCITY</span>
              <div className="flex items-baseline gap-1">
                <span className="font-headline text-2xl md:text-3xl font-bold text-primary-container">482</span>
                <span className="font-label text-[8px] md:text-[10px] text-on-surface-variant">KM/H</span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-surface-container-highest/40 overflow-hidden relative rounded-r">
              <div className="absolute inset-0 bg-primary-container/20"></div>
              <div className="h-full bg-primary-container w-[78%] shadow-[0_0_15px_rgba(0,243,255,0.8)]"></div>
            </div>
            <div className="flex justify-between px-0.5">
              <div className="w-[1px] h-1 bg-on-surface-variant/30"></div>
              <div className="w-[1px] h-1 bg-on-surface-variant/30"></div>
              <div className="w-[1px] h-1 bg-on-surface-variant/30"></div>
              <div className="w-[1px] h-1 bg-on-surface-variant/30"></div>
              <div className="w-[1px] h-1 bg-on-surface-variant/30"></div>
            </div>
          </div>

          <div className="flex flex-col gap-2 w-32 md:w-64 items-end">
            <div className="flex justify-between items-end px-1 w-full">
              <div className="flex items-baseline gap-1">
                <span className="font-headline text-2xl md:text-3xl font-bold text-tertiary-container">92</span>
                <span className="font-label text-[8px] md:text-[10px] text-on-surface-variant">%</span>
              </div>
              <span className="font-label text-[8px] md:text-[10px] tracking-[0.2em] uppercase text-tertiary-fixed-dim">STABILITY</span>
            </div>
            <div className="h-1.5 w-full bg-surface-container-highest/40 overflow-hidden relative rounded-l">
              <div className="absolute inset-0 bg-tertiary-container/10"></div>
              <div className="h-full bg-tertiary-container w-[92%] ml-auto shadow-[0_0_15px_rgba(189,237,0,0.8)]"></div>
            </div>
            <div className="flex gap-2 md:gap-4 mt-1 md:mt-2">
              <div className="flex items-center gap-1 md:gap-1.5">
                <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-tertiary-container"></div>
                <span className="font-label text-[7px] md:text-[9px] uppercase tracking-widest text-on-surface">SYS_OK</span>
              </div>
              <div className="flex items-center gap-1 md:gap-1.5">
                <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-on-surface-variant/20"></div>
                <span className="font-label text-[7px] md:text-[9px] uppercase tracking-widest text-on-surface-variant">BOOST_RDY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03]" style={{ background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0) 0px, rgba(0,0,0,1) 2px, rgba(0,0,0,0) 4px)' }}></div>
      <div className="fixed inset-0 pointer-events-none z-[5] shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]"></div>
    </div>
  );
}
