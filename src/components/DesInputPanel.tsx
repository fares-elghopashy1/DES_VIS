import { useState } from 'react';
import { AlertTriangle, Play, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';

interface DesInputPanelProps {
  onExecute: (key: Uint8Array, message: Uint8Array) => void;
}

const DEFAULT_KEY = '133457799BBCDFF1';
const DEFAULT_MESSAGE = 'DES is a historical block cipher.';

export function DesInputPanel({ onExecute }: DesInputPanelProps) {
  const [keyInput, setKeyInput] = useState(DEFAULT_KEY);
  const [messageInput, setMessageInput] = useState(DEFAULT_MESSAGE);
  const [keyError, setKeyError] = useState('');

  const handleExecute = () => {
    const cleanKey = keyInput.trim().replace(/^0x/i, '').replace(/\s+/g, '');
    if (!/^[0-9a-f]{16}$/i.test(cleanKey)) {
      setKeyError('Enter exactly 16 hexadecimal characters (8 bytes).');
      return;
    }

    setKeyError('');
    const key = Uint8Array.from(cleanKey.match(/.{2}/g) ?? [], (byte) => Number.parseInt(byte, 16));
    onExecute(key, new TextEncoder().encode(messageInput));
  };

  const loadExample = () => {
    setKeyInput(DEFAULT_KEY);
    setMessageInput(DEFAULT_MESSAGE);
    setKeyError('');
  };

  const messageBytes = new TextEncoder().encode(messageInput).length;
  const blockCount = Math.floor(messageBytes / 8) + 1;

  return (
    <Card className="p-6 bg-card/80 border-border shadow-deep">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-2xl font-bold text-gradient-cyber">DES input</h2>
        <Button variant="outline" size="sm" onClick={loadExample} className="font-mono">
          <RotateCcw className="w-4 h-4 mr-2" />
          Load example
        </Button>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="des-key" className="text-base font-mono mb-2 block">Key · 8 bytes / 64 bits</Label>
          <Input
            id="des-key"
            value={keyInput}
            onChange={(event) => setKeyInput(event.target.value)}
            className="font-mono text-sm"
            placeholder="133457799BBCDFF1"
            autoComplete="off"
            spellCheck={false}
          />
          <p className="text-xs text-muted-foreground mt-1">Eight parity positions are removed by DES; 56 key bits are used.</p>
          {keyError && <p className="text-sm text-destructive mt-1" role="alert">{keyError}</p>}
        </div>

        <div>
          <Label htmlFor="des-message" className="text-base font-mono mb-2 block">Plaintext</Label>
          <Textarea
            id="des-message"
            value={messageInput}
            onChange={(event) => setMessageInput(event.target.value)}
            className="font-mono text-sm min-h-[140px]"
            placeholder="Enter text to encrypt..."
          />
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            {messageBytes} UTF-8 bytes · {blockCount} padded {blockCount === 1 ? 'block' : 'blocks'}
          </p>
        </div>

        <div className="flex items-start gap-3 border border-destructive/40 bg-destructive/5 p-4 text-sm text-muted-foreground">
          <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
          <p><span className="font-semibold text-foreground">For learning only.</span> DES is obsolete and must not be used to protect real information.</p>
        </div>

        <Button onClick={handleExecute} className="w-full text-lg py-6 font-mono" size="lg">
          <Play className="w-5 h-5 mr-2" />
          Encrypt &amp; visualize
        </Button>
      </div>
    </Card>
  );
}