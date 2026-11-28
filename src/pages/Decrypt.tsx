import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { DesVisualizationEngine } from '@/components/DesVisualizationEngine';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createLogger } from '@/shared/logger';
import { decryptDes } from '@/shared/des';
import type { DesRun } from '@/shared/types';

function parseHexBytes(value: string): Uint8Array {
  const clean = value.trim().replace(/^0x/i, '').replace(/\s+/g, '');
  if (!/^[0-9a-f]+$/i.test(clean) || clean.length % 2 !== 0) {
    throw new Error('Enter valid hexadecimal bytes.');
  }
  return Uint8Array.from(clean.match(/.{2}/g) ?? [], (byte) => Number.parseInt(byte, 16));
}

export default function Decrypt() {
  const [keyInput, setKeyInput] = useState('133457799BBCDFF1');
  const [ciphertextInput, setCiphertextInput] = useState('');
  const [error, setError] = useState('');
  const [run, setRun] = useState<DesRun | null>(null);
  const [showVisualization, setShowVisualization] = useState(false);

  const handleDecrypt = () => {
    try {
      const key = parseHexBytes(keyInput);
      const ciphertext = parseHexBytes(ciphertextInput);
      if (key.length !== 8) throw new Error('The DES key must be exactly 8 bytes (16 hexadecimal characters).');
      if (ciphertext.length === 0 || ciphertext.length % 8 !== 0) {
        throw new Error('Ciphertext must contain one or more complete 8-byte blocks.');
      }

      const logger = createLogger();
      const output = decryptDes(key, ciphertext, logger);
      setRun({ key, input: ciphertext, output, direction: 'decrypt', logs: logger.getEntries() });
      setError('');
      setShowVisualization(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not decrypt these bytes.');
      setRun(null);
      setShowVisualization(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <Navigation />
      <div className={`container mx-auto px-6 py-12 ${showVisualization ? 'max-w-7xl' : 'max-w-4xl'}`}>
        {showVisualization && run ? (
          <DesVisualizationEngine run={run} onBack={() => setShowVisualization(false)} />
        ) : (
          <>
            <h1 className="text-4xl font-bold mb-3 text-gradient-cyber">DES decryption</h1>
            <p className="text-muted-foreground mb-8">Enter the same 8-byte key and ciphertext in hexadecimal to reverse the 16 rounds.</p>
            <Card className="bg-card/80 border-border">
              <CardHeader><CardTitle className="font-mono">Decrypt DES blocks</CardTitle></CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <Label htmlFor="des-decrypt-key" className="font-mono">Key · 16 hex characters</Label>
                  <Input id="des-decrypt-key" value={keyInput} onChange={(event) => setKeyInput(event.target.value)} placeholder="133457799BBCDFF1" className="font-mono mt-2" autoComplete="off" spellCheck={false} />
                </div>
                <div>
                  <Label htmlFor="des-ciphertext" className="font-mono">Ciphertext · hex</Label>
                  <Textarea id="des-ciphertext" value={ciphertextInput} onChange={(event) => setCiphertextInput(event.target.value)} placeholder="Paste ciphertext hex; spaces and line breaks are accepted" className="font-mono min-h-[140px] mt-2" spellCheck={false} />
                  <p className="text-xs text-muted-foreground mt-1">Each block is 16 hex characters. DES cannot detect whether ciphertext was modified.</p>
                </div>
                {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
                <Button onClick={handleDecrypt} className="w-full font-mono">Decrypt &amp; inspect</Button>
                {run && (
                  <div className="space-y-4 pt-4 border-t border-border">
                    <div>
                      <Label htmlFor="des-plaintext-result" className="font-mono text-primary">Decrypted plaintext</Label>
                      <Textarea id="des-plaintext-result" value={new TextDecoder().decode(run.output)} readOnly className="font-mono min-h-[120px] mt-2 bg-primary/5 border-primary/20" />
                    </div>
                    <Button onClick={() => setShowVisualization(true)} variant="outline" className="w-full font-mono">Show decryption trace</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
