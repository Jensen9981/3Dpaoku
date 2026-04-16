import { useState } from 'react';
import MainMenu from './components/MainMenu';
import Hangar from './components/Hangar';
import HUD from './components/HUD';
import Results from './components/Results';

export type Screen = 'menu' | 'hangar' | 'hud' | 'results';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');

  return (
    <div className="w-full h-screen overflow-hidden bg-surface text-on-surface">
      {currentScreen === 'menu' && <MainMenu onNavigate={setCurrentScreen} />}
      {currentScreen === 'hangar' && <Hangar onNavigate={setCurrentScreen} />}
      {currentScreen === 'hud' && <HUD onNavigate={setCurrentScreen} />}
      {currentScreen === 'results' && <Results onNavigate={setCurrentScreen} />}
    </div>
  );
}
