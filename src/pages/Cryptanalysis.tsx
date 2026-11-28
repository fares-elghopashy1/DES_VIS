import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, AlertTriangle, CheckCircle, Info } from 'lucide-react';

export default function Cryptanalysis() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <Navigation />
      <div className="container max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-3 text-gradient-cyber">DES security analysis</h1>
        <p className="text-muted-foreground mb-8 max-w-3xl">A historical cipher for studying block-cipher design and cryptanalysis—not a modern security choice.</p>

        <div className="space-y-6">
          <Card className="bg-card/80 border-destructive/40">
            <CardHeader>
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                <CardTitle className="font-mono">Status: withdrawn</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">NIST withdrew DES in 2005 because its protection was no longer adequate. Use modern authenticated encryption for real information; this site is an educational model.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border pt-4">
                <div><p className="text-2xl font-bold text-primary">64</p><p className="text-sm text-muted-foreground">bits per block</p></div>
                <div><p className="text-2xl font-bold text-secondary">56</p><p className="text-sm text-muted-foreground">effective key bits</p></div>
                <div><p className="text-2xl font-bold text-accent">16</p><p className="text-sm text-muted-foreground">Feistel rounds</p></div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-border">
            <CardHeader>
              <div className="flex items-center gap-3"><Info className="w-6 h-6 text-secondary" /><CardTitle className="font-mono">Why DES became weak</CardTitle></div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h2 className="font-semibold">Short effective key</h2>
                <p className="text-sm text-muted-foreground">DES accepts 64 key bits, but eight are parity positions, leaving only 56 bits to choose from. Exhaustive key search is no longer an acceptable security margin.</p>
              </div>
              <div className="space-y-2">
                <h2 className="font-semibold">Small data blocks</h2>
                <p className="text-sm text-muted-foreground">A 64-bit block space is small by modern standards. Large volumes of encrypted data can reveal patterns and increase collision risks.</p>
              </div>
              <div className="space-y-2">
                <h2 className="font-semibold">Differential cryptanalysis</h2>
                <p className="text-sm text-muted-foreground">This method studies how chosen input differences propagate through a cipher. DES’s S-boxes and round structure can be examined to understand those probability patterns.</p>
              </div>
              <div className="space-y-2">
                <h2 className="font-semibold">Linear cryptanalysis</h2>
                <p className="text-sm text-muted-foreground">Linear approximations relate selected input, key, and output bits. DES is an influential case study in the development of this analysis.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-border">
            <CardHeader>
              <div className="flex items-center gap-3"><Shield className="w-6 h-6 text-primary" /><CardTitle className="font-mono">Limits of this demo</CardTitle></div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p className="flex gap-2"><CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" /> Messages are split into independent DES blocks with PKCS#7 padding for visualization.</p>
              <p className="flex gap-2"><AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" /> Independent blocks reveal repeated patterns; there is no authentication, integrity check, or tamper detection.</p>
              <p className="flex gap-2"><Info className="w-4 h-4 text-secondary shrink-0 mt-0.5" /> The trace is designed to explain the algorithm, not to provide production cryptography.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
