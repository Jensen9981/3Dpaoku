import { Screen } from '../App';

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function Results({ onNavigate }: Props) {
  return (
    <div className="bg-surface text-on-surface font-body overflow-hidden h-screen w-full flex flex-col items-center justify-center relative">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover blur-md scale-105 opacity-40" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDT-NnnlkPC8YksZn9FfP5NfD8Vm8AzUcCr7A4idAZJIV5RBZrUBhg0ov_I8u_55Ua32rrExspiGbKjIeXzmLB95yLAXeD1c3ssd6c38mCdXfJIVRXjBQmcj6S0mZeaDUVunl1wLIu1Xhe2WWNY-ANPL8caL5ggawfvZ8e3_xHZk1vvPT5ogDHlnFiluE7guDWlQNzbFFBs8vpfhvS_g9COvG5c82xvm9_V1pdGv5yoi--oYlZJIUgYcEULbATPHx0wl3sq629z4g"
          alt="background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface opacity-80"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-6 bg-transparent backdrop-blur-xl">
        <div className="text-2xl font-bold tracking-[0.2em] text-[#00f3ff] drop-shadow-[0_0_8px_rgba(0,243,255,0.4)] font-headline uppercase">
          KINETIC_RUNNER
        </div>
        <div className="flex gap-4">
          <button className="text-cyan-700 hover:text-cyan-300 transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </nav>

      <main className="relative z-10 w-full max-w-lg px-4 md:px-6 flex flex-col items-center mt-12">
        <div className="mb-6 md:mb-8 text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-[0.15em] uppercase text-secondary-container drop-shadow-[0_0_15px_rgba(255,36,228,0.6)]">
            RUN COMPLETE
          </h1>
        </div>

        <div className="glass-panel border-l-2 border-primary-container/20 p-6 md:p-8 w-full rounded-xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          
          <div className="flex flex-col items-center mb-6 md:mb-8">
            <span className="font-label text-xs tracking-widest uppercase text-on-surface-variant mb-2">Final Score</span>
            <div className="font-headline text-6xl md:text-7xl font-bold text-white tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              12,540
            </div>
            <div className="mt-4 bg-tertiary-container/10 border border-tertiary-container/30 px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(189,237,0,0.2)]">
              <span className="font-label text-[10px] font-bold text-tertiary-container tracking-[0.2em] uppercase">NEW HIGH SCORE!</span>
            </div>
          </div>

          <div className="space-y-3 md:space-y-4 mb-8 md:mb-10">
            <div className="flex justify-between items-center p-3 md:p-4 bg-surface-container-low rounded-lg group hover:bg-surface-container-high transition-colors">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary-container">category</span>
                <span className="font-label text-xs md:text-sm uppercase tracking-wider text-on-surface-variant">Fragments Collected</span>
              </div>
              <div className="text-right">
                <div className="font-headline text-base md:text-lg font-bold text-secondary-container">+45</div>
                <div className="font-label text-[10px] text-on-surface-variant/60 uppercase">Total: 1,285</div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 md:p-4 bg-surface-container-low rounded-lg group hover:bg-surface-container-high transition-colors">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-tertiary-container">bolt</span>
                <span className="font-label text-xs md:text-sm uppercase tracking-wider text-on-surface-variant">Max Velocity</span>
              </div>
              <div className="text-right font-headline text-base md:text-lg font-bold text-white">428 KM/H</div>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:gap-4">
            <button 
              onClick={() => onNavigate('hud')}
              className="w-full bg-primary-container text-on-primary-container font-headline font-bold text-base md:text-lg py-3 md:py-4 rounded-lg flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,243,255,0.3)] active:scale-[0.98] transition-all">
              <span className="material-symbols-outlined filled">replay</span>
              RETRY
            </button>
            <div className="grid grid-cols-4 gap-3 md:gap-4">
              <button 
                onClick={() => onNavigate('menu')}
                className="col-span-3 border border-outline-variant text-on-surface font-headline font-semibold py-3 md:py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors active:scale-[0.98]">
                <span className="material-symbols-outlined">home</span>
                HOME
              </button>
              <button className="col-span-1 border border-outline-variant text-on-surface p-3 md:p-4 rounded-lg flex items-center justify-center hover:bg-surface-container-highest transition-colors active:scale-[0.98]">
                <span className="material-symbols-outlined">share</span>
              </button>
            </div>
          </div>

          <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-outline-variant/30 text-center">
            <button className="group w-full flex items-center justify-between px-4 md:px-6 py-3 bg-tertiary-fixed-dim/10 border border-tertiary-fixed-dim/20 rounded-xl hover:bg-tertiary-fixed-dim/20 transition-all">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-tertiary-fixed-dim">smart_display</span>
                <span className="font-label text-[10px] md:text-xs font-bold text-tertiary-fixed-dim uppercase tracking-widest">Double Rewards</span>
              </div>
              <span className="material-symbols-outlined text-tertiary-fixed-dim group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
