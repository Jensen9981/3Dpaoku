import { Screen } from '../App';
import TopNav from './TopNav';
import BottomNav from './BottomNav';

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function MainMenu({ onNavigate }: Props) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between overflow-hidden bg-[#0A0B10]"
         style={{
           backgroundImage: `linear-gradient(rgba(0, 243, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.03) 1px, transparent 1px)`,
           backgroundSize: '60px 60px',
           backgroundPosition: 'center center'
         }}>
      
      <TopNav title="1,240" icon="deployed_code" showBack={false} />

      <main className="relative h-full w-full flex flex-col items-center justify-between py-24 px-8 z-10">
        <section className="relative z-10 text-center space-y-2 pt-12">
          <h1 className="font-headline font-bold text-6xl md:text-8xl tracking-[0.3em] text-[#00f3ff] drop-shadow-[0_0_15px_rgba(0,243,255,0.5)]">
            NEON RUSH
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#00f3ff]/50"></div>
            <span className="font-headline font-medium text-xs tracking-[0.5em] text-[#00f3ff]/60 uppercase">Kinetic Frontier Engine</span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#00f3ff]/50"></div>
          </div>
        </section>

        <section className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-full max-w-4xl aspect-video flex items-center justify-center mt-20">
            <div className="absolute w-[60%] h-[40%] bg-primary-container/5 rounded-full blur-[120px]"></div>
            <img 
              alt="futuristic hovercraft model" 
              className="relative z-0 w-3/4 object-contain drop-shadow-[0_0_40px_rgba(0,243,255,0.2)]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_uoew63RPVjp_rVIb1SQCh8V-0tx10Xr0taSfDRQg_6258Ct90YwBi2HivXXnxGJ_n-vymPx8_F2850R2uF2Ooo0Sz0_8iXosh6NU1PQdSwF74hLP8nt5t-wG-38Yq93OVZ9aTFuobgR1Dzc9sdUL8bSFMd-mlx_sp3wQqOnuXmkasKTVHd7zdPYj_IJAtj-KZMmwCzD1THxLiJHAax3Sa1kZzoPWrNZo0bBj2Xk9FPSJir8dqy1R8wnaegI2AZnJ9sbZSlF7fA"
            />
            <div className="absolute inset-0 z-10 flex items-center justify-center opacity-40">
              <div className="w-full h-full border border-[#00f3ff]/10 rounded-full scale-110 rotate-12"></div>
              <div className="absolute w-full h-full border-2 border-dashed border-[#00f3ff]/5 rounded-full scale-125 -rotate-12"></div>
            </div>
          </div>
        </section>

        <section className="relative z-20 w-full max-w-md flex flex-col items-center gap-6 pb-12 mt-auto">
          <button 
            onClick={() => onNavigate('hud')}
            className="group relative w-full py-5 flex items-center justify-center overflow-hidden rounded-xl bg-primary-container transition-all active:scale-95 shadow-[0_0_30px_rgba(0,243,255,0.4)]">
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
            <span className="relative font-headline font-extrabold text-2xl tracking-[0.2em] text-on-primary-container">START</span>
            <div className="absolute inset-0 border-2 border-primary-container rounded-xl animate-ping opacity-20"></div>
          </button>
          
          <button 
            onClick={() => onNavigate('hangar')}
            className="w-full py-4 flex items-center justify-center rounded-xl bg-surface-container-low/40 border border-secondary-container/40 hover:bg-secondary-container/10 transition-all active:scale-95">
            <span className="font-headline font-bold text-lg tracking-[0.15em] text-secondary">HANGAR</span>
          </button>
          
          <div className="mt-8 flex flex-col items-center gap-1 opacity-60">
            <span className="font-label text-[10px] tracking-[0.3em] uppercase text-on-surface-variant">Best Performance</span>
            <span className="font-headline font-bold text-lg tracking-widest text-on-surface">HI: 25,430</span>
          </div>
        </section>
      </main>

      <BottomNav active="home" onNavigate={onNavigate} />

      <div className="fixed bottom-12 left-8 pointer-events-none opacity-20">
        <div className="w-16 h-1 border-l-4 border-[#00f3ff]"></div>
        <div className="w-1 h-16 border-t-4 border-[#00f3ff] mt-[-4px]"></div>
      </div>
      <div className="fixed top-12 right-8 pointer-events-none opacity-20 rotate-180">
        <div className="w-16 h-1 border-l-4 border-[#00f3ff]"></div>
        <div className="w-1 h-16 border-t-4 border-[#00f3ff] mt-[-4px]"></div>
      </div>
    </div>
  );
}
