import { useState } from 'react';
import { DesInputPanel } from '@/components/DesInputPanel';
import { DesVisualizationEngine } from '@/components/DesVisualizationEngine';
import { Navigation } from '@/components/Navigation';
import { createLogger } from '@/shared/logger';
import { encryptDes } from '@/shared/des';
import type { DesRun } from '@/shared/types';

export default function Encrypt() {
  const [run, setRun] = useState<DesRun | null>(null);

  const handleExecute = (key: Uint8Array, message: Uint8Array) => {
    const logger = createLogger();
    const output = encryptDes(key, message, logger);
    setRun({ key, input: message, output, direction: 'encrypt', logs: logger.getEntries() });
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <Navigation />
      <div className={`container mx-auto px-6 py-12 ${run ? 'max-w-7xl' : 'max-w-4xl'}`}>
        {run ? (
          <DesVisualizationEngine run={run} onBack={() => setRun(null)} />
        ) : (
          <>
            <h1 className="text-4xl font-bold mb-3 text-gradient-cyber">DES encryption</h1>
            <p className="text-muted-foreground mb-8">Encrypt UTF-8 text in 64-bit blocks and inspect every DES stage.</p>
            <DesInputPanel onExecute={handleExecute} />
          </>
        )}
      </div>
    </div>
  );
}
