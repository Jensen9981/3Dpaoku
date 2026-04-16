import { Screen } from '../App';
import TopNav from './TopNav';
import BottomNav from './BottomNav';

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function Hangar({ onNavigate }: Props) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-surface">
      <TopNav 
        title="KINETIC_RUNNER" 
        showBack={true} 
        onBack={() => onNavigate('menu')}
        rightElement={
          <>
            <div className="flex items-center gap-2 bg-surface-container-high/60 px-4 py-1.5 rounded-full outline outline-1 outline-outline-variant/20">
              <span className="material-symbols-outlined text-tertiary-container text-sm filled">diamond</span>
              <span className="font-headline text-sm font-bold tracking-widest text-on-surface">1,250</span>
              <span className="font-headline text-[10px] text-outline-variant font-medium tracking-tighter">FRAGMENTS</span>
            </div>
            <button className="text-[#00f3ff] hover:text-cyan-300 transition-colors p-2 hidden md:block">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </>
        }
      />

      <main className="relative h-full w-full flex flex-col items-center justify-center overflow-hidden pt-20 pb-24">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-container/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-0 w-full h-1/2 reflect-floor"></div>
        </div>

        <div className="absolute top-24 left-6 md:left-12 z-10 flex flex-col">
          <span className="font-headline text-[10px] tracking-[0.5em] text-[#00f3ff]/60 uppercase font-bold ml-1">SYSTEM_ACCESS</span>
          <h2 className="font-headline text-5xl md:text-6xl font-bold tracking-tighter text-on-surface opacity-90">HANGAR</h2>
        </div>

        <div className="relative z-10 w-full flex items-center justify-between px-4 md:px-12 lg:px-24 mt-10">
          <button className="group p-2 md:p-4 bg-surface-container-low/40 rounded-full outline outline-1 outline-outline-variant/10 hover:bg-primary-container/10 hover:outline-primary-container/40 transition-all duration-300 z-20">
            <span className="material-symbols-outlined text-[#00f3ff] text-3xl md:text-4xl group-active:scale-90">chevron_left</span>
          </button>

          <div className="flex-1 flex flex-col items-center track-perspective">
            <div className="relative group cursor-grab active:cursor-grabbing">
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 md:w-64 h-1 bg-[#00f3ff] blur-md opacity-40 rounded-full"></div>
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 md:w-48 h-8 bg-[#00f3ff]/10 blur-xl rounded-full"></div>
              <img 
                alt="Cyber Wing Hovercraft" 
                className="w-[300px] md:w-[500px] h-auto drop-shadow-[0_20px_50px_rgba(0,243,255,0.2)] hover:scale-105 transition-transform duration-700 ease-out" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7yIV2mzIE-hz0-D1ilChYtiop1VooZEiXbySWjmb8LhClDxRCBaCdlriwaCuFHrW4WIMXpBXUuyEHY1u6aVHhHCx4IhvQz6mg8rpz_eX2MEIFScnwQZsDRDnout0OZ3a12w_VkkK2fMjLfBz3pd-enzOz01VlDuDSuJjE39HJdCbP6P_dbee9fItjV0MDhFkYIO_dl5kpOt1dg7ROOj6jsHvKaFQDi65t512c4jOx53cuYZXZWheGa1jyu1ZTY1c2l5KpQqsJ8A"
              />
            </div>
          </div>

          <button className="group p-2 md:p-4 bg-surface-container-low/40 rounded-full outline outline-1 outline-outline-variant/10 hover:bg-primary-container/10 hover:outline-primary-container/40 transition-all duration-300 z-20">
            <span className="material-symbols-outlined text-[#00f3ff] text-3xl md:text-4xl group-active:scale-90">chevron_right</span>
          </button>
        </div>

        <div className="absolute bottom-24 md:bottom-16 left-0 w-full px-4 md:px-8 lg:px-24 z-20">
          <div className="glass-panel rounded-xl outline outline-1 outline-outline-variant/15 p-6 md:p-8 flex flex-col md:flex-row items-end justify-between gap-6 md:gap-8">
            <div className="flex-1 space-y-4 md:space-y-6 w-full">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="bg-tertiary-container/10 text-tertiary-container text-[10px] px-2 py-0.5 rounded outline outline-1 outline-tertiary-container/30 font-bold font-headline tracking-widest uppercase">Prototype</span>
                  <span className="text-on-surface-variant font-headline text-[10px] tracking-widest uppercase font-medium">Model 09-X</span>
                </div>
                <h3 className="font-headline text-3xl md:text-4xl font-bold tracking-widest text-on-surface">CYBER-WING</h3>
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-sm w-full">
                <div className="bg-surface-container-high/40 p-3 rounded-lg outline outline-1 outline-outline-variant/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-headline text-[10px] text-outline-variant uppercase font-bold tracking-wider">Velocity</span>
                    <span className="text-[10px] text-[#00f3ff] font-bold">92%</span>
                  </div>
                  <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary-container w-[92%] shadow-[0_0_8px_rgba(0,243,255,0.6)]"></div>
                  </div>
                </div>
                <div className="bg-surface-container-high/40 p-3 rounded-lg outline outline-1 outline-outline-variant/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-headline text-[10px] text-outline-variant uppercase font-bold tracking-wider">Handling</span>
                    <span className="text-[10px] text-secondary-container font-bold">78%</span>
                  </div>
                  <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-secondary-container w-[78%] shadow-[0_0_8px_rgba(255,36,228,0.6)]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              <button className="px-4 md:px-6 py-3 md:py-4 rounded-xl outline outline-1 outline-outline-variant/30 text-on-surface-variant hover:bg-surface-container-highest transition-colors font-headline text-xs font-bold tracking-widest uppercase flex-1 md:flex-none text-center">
                Spec Sheet
              </button>
              <button className="flex-1 md:flex-none min-w-[160px] md:min-w-[200px] bg-primary-container text-on-primary-container px-6 md:px-10 py-3 md:py-4 rounded-xl font-headline font-extrabold tracking-[0.2em] uppercase text-sm shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 md:gap-3">
                EQUIPPED
                <span className="material-symbols-outlined text-lg filled">check_circle</span>
              </button>
            </div>
          </div>
        </div>

        <div className="absolute right-12 top-1/2 -translate-y-1/2 z-10 hidden xl:flex flex-col gap-12 items-end">
          <div className="text-right">
            <span className="block text-[10px] text-outline-variant font-bold tracking-[0.3em] uppercase mb-1">Manufacturer</span>
            <span className="block font-headline text-lg text-on-surface font-light">KINETIC LABS</span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] text-outline-variant font-bold tracking-[0.3em] uppercase mb-1">Fuel Core</span>
            <span className="block font-headline text-lg text-on-surface font-light">IONIC-PULSE 4</span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] text-outline-variant font-bold tracking-[0.3em] uppercase mb-1">Status</span>
            <span className="block font-headline text-lg text-tertiary-container font-medium active-glow">FLIGHT READY</span>
          </div>
        </div>
      </main>

      <BottomNav active="modes" onNavigate={onNavigate} />
    </div>
  );
}
