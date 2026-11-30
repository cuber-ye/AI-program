import { useState } from 'react';
import { Home } from './scenes/Home';
import { Greeting } from './scenes/Greeting';
import { Drawing } from './scenes/Drawing';
import { Story } from './scenes/Story';
import { Mistake } from './scenes/Mistake';
import { Math } from './scenes/Math';

export type SceneName = 'home' | 'greeting' | 'drawing' | 'story' | 'mistake' | 'math';

function App() {
  const [scene, setScene] = useState<SceneName>('home');

  const goHome = () => setScene('home');

  return (
    <div className="min-h-screen">
      {scene === 'home' && <Home onSelect={setScene} />}
      {scene === 'greeting' && <Greeting onBack={goHome} />}
      {scene === 'drawing' && <Drawing onBack={goHome} />}
      {scene === 'story' && <Story onBack={goHome} />}
      {scene === 'mistake' && <Mistake onBack={goHome} />}
      {scene === 'math' && <Math onBack={goHome} />}
    </div>
  );
}

export default App;