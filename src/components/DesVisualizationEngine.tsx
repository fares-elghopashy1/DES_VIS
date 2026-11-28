import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { bytesToHex } from '@/shared/utils';
import type { DesRun, LogEntry } from '@/shared/types';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface DesVisualizationEngineProps {
  run: DesRun;
  onBack: () => void;
}

function bitString(hex: string | undefined): string[] {
  if (!hex || !/^[0-9a-f]+$/i.test(hex)) return [];
  return Array.from(hex.toLowerCase()).flatMap((digit) => Number.parseInt(digit, 16).toString(2).padStart(4, '0').split(''));
}

function valueText(value: unknown): string {
  return typeof value === 'string' ? value : JSON.stringify(value, null, 2);
}

function stageName(log: LogEntry): string {
  if (log.description.startsWith('PC-1')) return 'Key selection · PC-1';
  if (log.description.startsWith('Round ') && log.description.includes('key:')) return 'Round key schedule';
  if (log.description.startsWith('Round ') && log.description.includes('begins')) return 'Feistel round';
  if (log.description.startsWith('Feistel update')) return 'Swap & XOR';
  if (log.description.startsWith('Expansion E')) return 'Expansion & key XOR';
  if (log.description.startsWith('Eight S-boxes')) return 'S-box substitution';
  if (log.description.startsWith('Permutation P')) return 'P permutation';
  if (log.description.startsWith('Initial permutation')) return 'Initial permutation · IP';
  if (log.description.startsWith('Final permutation')) return 'Final permutation · FP';
  if (log.type === 'padding') return 'Block padding';
  return log.type.replace('-', ' ');
}

export function DesVisualizationEngine({ run, onBack }: DesVisualizationEngineProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(500);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [run]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentStep((previous) => {
        if (previous >= run.logs.length - 1) {
          setIsPlaying(false);
          return previous;
        }
        return previous + 1;
      });
    }, playbackSpeed);
    return () => window.clearInterval(interval);
  }, [isPlaying, playbackSpeed, run.logs.length]);

  const currentLog = run.logs[currentStep];
  const currentStateHex = useMemo(() => {
    for (let index = currentStep; index >= 0; index -= 1) {
      const state = run.logs[index]?.outputs?.state;
      if (typeof state === 'string' && /^[0-9a-f]{16}$/i.test(state)) return state;
    }
    return undefined;
  }, [currentStep, run.logs]);
  const previousStateHex = useMemo(() => {
    for (let index = currentStep - 1; index >= 0; index -= 1) {
      const state = run.logs[index]?.outputs?.state;
      if (typeof state === 'string' && /^[0-9a-f]{16}$/i.test(state)) return state;
    }
    return undefined;
  }, [currentStep, run.logs]);
  const activeBits = bitString(currentStateHex);
  const priorBits = bitString(previousStateHex);
  const changedBits = new Set(activeBits.flatMap((bit, index) => priorBits[index] !== undefined && bit !== priorBits[index] ? [index] : []));

  const exportTrace = () => {
    const data = {
      algorithm: 'DES',
      direction: run.direction,
      keyHex: bytesToHex(run.key),
      inputHex: bytesToHex(run.input),
      outputHex: bytesToHex(run.output),
      logs: run.logs,
      exportedAt: new Date().toISOString(),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `des-${run.direction}-trace.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const inputLabel = run.direction === 'encrypt' ? 'Plaintext input' : 'Ciphertext input';
  const outputLabel = run.direction === 'encrypt' ? 'Ciphertext output' : 'Decrypted plaintext';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={onBack} className="font-mono">← Back to input</Button>
        <Button variant="outline" onClick={exportTrace} className="font-mono" aria-label="Export DES trace">
          <Download className="w-4 h-4 mr-2" /> Export trace
        </Button>
      </div>

      <Card className="bg-card/80 border-border">
        <CardHeader>
          <CardTitle className="font-mono">DES operation parameters</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground mb-1">64-bit key · hex</p>
            <p className="font-mono text-sm break-all bg-muted p-3">{bytesToHex(run.key)}</p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground mb-1">{inputLabel} · hex</p>
            <p className="font-mono text-sm break-all bg-muted p-3">{bytesToHex(run.input)}</p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground mb-1">{outputLabel} · hex</p>
            <p className="font-mono text-sm break-all bg-muted p-3">{bytesToHex(run.output)}</p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground mb-1">Plaintext · UTF-8</p>
            <p className="font-mono text-sm whitespace-pre-wrap break-words bg-muted p-3">
              {new TextDecoder().decode(run.direction === 'encrypt' ? run.input : run.output) || '—'}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/80 border-border">
        <CardHeader>
          <CardTitle className="font-mono">64-bit Feistel state</CardTitle>
          <p className="text-sm text-muted-foreground">Bits are shown in byte rows. Changed bits are outlined as the rounds update.</p>
        </CardHeader>
        <CardContent>
          {activeBits.length === 64 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 max-w-2xl">
                <div className="border border-border p-3">
                  <p className="text-xs text-muted-foreground mb-1">Left half · L</p>
                  <p className="font-mono text-lg break-all">{currentStateHex?.slice(0, 8)}</p>
                </div>
                <div className="border border-border p-3">
                  <p className="text-xs text-muted-foreground mb-1">Right half · R</p>
                  <p className="font-mono text-lg break-all">{currentStateHex?.slice(8, 16)}</p>
                </div>
              </div>
              <div className="grid grid-cols-8 gap-1.5 max-w-2xl" aria-label="64-bit DES state matrix">
                {activeBits.map((bit, index) => (
                  <div
                    key={index}
                    title={`Bit ${index + 1}: ${bit}`}
                    aria-label={`Bit ${index + 1}: ${bit}`}
                    className={`aspect-square min-h-7 flex items-center justify-center border font-mono text-xs ${
                      changedBits.has(index)
                        ? 'border-accent bg-accent/20 text-accent'
                        : bit === '1'
                          ? 'border-primary/50 bg-primary/10 text-primary'
                          : 'border-border bg-muted/40 text-muted-foreground'
                    }`}
                  >
                    {bit}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">The 64-bit data block appears after the key schedule and initial permutation.</p>
          )}
        </CardContent>
      </Card>

      <Card className="bg-card/80 border-border">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase text-muted-foreground">Step {currentStep + 1} of {run.logs.length} · {stageName(currentLog)}</p>
              <CardTitle className="font-mono text-lg mt-2">{currentLog.description}</CardTitle>
            </div>
            <span className="font-mono text-xs text-muted-foreground">{new Date(currentLog.timestamp).toLocaleTimeString()}</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentLog.diffs && currentLog.diffs.length > 0 && (
            <p className="text-sm text-accent">{currentLog.diffs.length} of 64 state bits changed in this Feistel update.</p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <details className="border border-border p-3" open>
              <summary className="cursor-pointer font-mono text-sm text-muted-foreground">Step inputs</summary>
              <pre className="mt-3 overflow-auto whitespace-pre-wrap break-all text-xs font-mono">{valueText(currentLog.inputs ?? {})}</pre>
            </details>
            <details className="border border-border p-3" open>
              <summary className="cursor-pointer font-mono text-sm text-muted-foreground">Step outputs</summary>
              <pre className="mt-3 overflow-auto whitespace-pre-wrap break-all text-xs font-mono">{valueText(currentLog.outputs ?? {})}</pre>
            </details>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/80 border-border">
        <CardHeader><CardTitle className="font-mono">Playback</CardTitle></CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => setCurrentStep(0)} disabled={currentStep === 0} aria-label="First step">
              <SkipBack className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setCurrentStep((step) => Math.max(0, step - 1))} disabled={currentStep === 0} aria-label="Previous step">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? 'Pause trace' : 'Play trace'}>
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button variant="outline" size="icon" onClick={() => setCurrentStep((step) => Math.min(run.logs.length - 1, step + 1))} disabled={currentStep >= run.logs.length - 1} aria-label="Next step">
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setCurrentStep(run.logs.length - 1)} disabled={currentStep >= run.logs.length - 1} aria-label="Last step">
              <SkipForward className="w-4 h-4" />
            </Button>
            <Slider
              aria-label="Jump to operation step"
              value={[currentStep]}
              onValueChange={(value) => setCurrentStep(value[0] ?? 0)}
              max={Math.max(0, run.logs.length - 1)}
              step={1}
              className="flex-1"
            />
          </div>
          <div>
            <label className="text-sm font-mono mb-2 block">Speed · {playbackSpeed} ms per step</label>
            <Slider value={[playbackSpeed]} onValueChange={(value) => setPlaybackSpeed(value[0] ?? 500)} min={100} max={2000} step={100} aria-label="Playback speed" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/80 border-border">
        <CardHeader><CardTitle className="font-mono">{outputLabel}</CardTitle></CardHeader>
        <CardContent>
          <p className="font-mono text-xs break-all text-muted-foreground">{bytesToHex(run.output)}</p>
          <p className="text-sm text-muted-foreground mt-2">{run.output.length} bytes · {run.direction === 'encrypt' ? 'ciphertext' : 'plaintext'}</p>
          {run.direction === 'decrypt' && <p className="font-mono text-sm mt-3 whitespace-pre-wrap break-words">{new TextDecoder().decode(run.output)}</p>}
        </CardContent>
      </Card>
    </div>
  );
}