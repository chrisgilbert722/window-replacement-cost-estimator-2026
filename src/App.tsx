import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculateWindowCost } from './logic/windowCalculations';
import type { WindowInput } from './logic/windowCalculations';

function App() {
  const [values, setValues] = useState<WindowInput>({
    numberOfWindows: 10,
    windowType: 'double-hung',
    windowMaterial: 'vinyl',
    glassType: 'double-pane',
    energyEfficiency: 'low-e',
    installationType: 'retrofit',
    homeType: 'two-story',
    removalDisposal: true,
    locationIndex: 'average'
  });

  const handleChange = (field: keyof WindowInput, value: string | number | boolean) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const result = calculateWindowCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} numberOfWindows={values.numberOfWindows} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
