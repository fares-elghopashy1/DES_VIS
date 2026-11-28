import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { AlertTriangle, Terminal, Lock, Unlock, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="min-h-screen pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-primary">FIPS 46-3 · Historical standard</span>
          </div>
          
          <h1 className="text-5xl font-bold mb-6">
            <span className="text-gradient-cyber">Data Encryption Standard</span>
            <br />
            <span className="text-foreground">DES visualizer</span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            Follow the 64-bit block through its key schedule, permutations, S-boxes, and sixteen Feistel rounds. Inspect encryption, decryption, and the limits of this historic cipher.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              asChild
              className="text-lg px-8 py-6 font-mono group"
            >
              <Link to="/encrypt">
                Explore encryption
                <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
              </Link>
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              asChild
              className="text-lg px-8 py-6 font-mono"
            >
              <a href="https://csrc.nist.gov/files/pubs/fips/46-3/final/docs/fips46-3.pdf" target="_blank" rel="noopener noreferrer">
                Read FIPS 46-3
              </a>
            </Button>
          </div>

          <div className="flex items-start gap-3 border border-destructive/40 bg-destructive/5 p-4 text-left max-w-3xl mx-auto mb-16">
            <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground"><span className="font-semibold text-foreground">DES is for study, not security.</span> NIST withdrew the standard because it no longer provides adequate protection.</p>
          </div>

          {/* Dean and Supervisor Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-3xl mx-auto">
            <Card className="bg-card/50 border-primary/20 backdrop-blur-sm hover:border-primary/50 transition-all">
              <CardHeader>
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border border-primary/30">
                  <img src="/images/supervisor.png" alt="Photo of the dean" className="h-full w-full object-cover object-center" />
                </div>
                <h3 className="text-xl font-bold">Dean</h3>
                <p className="text-sm text-primary font-mono">Project Sponsor</p>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground mt-2">Faculty of Computer Science</p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-primary/20 backdrop-blur-sm hover:border-primary/50 transition-all">
              <CardHeader>
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border border-secondary/30">
                  <img src="/images/ibra.png" alt="Photo of the supervisor" className="h-full w-full object-cover object-center" />
                </div>
                <h3 className="text-xl font-bold">Supervisor</h3>
                <p className="text-sm text-secondary font-mono">Project Advisor</p>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground mt-2">Cryptography advisor</p>
              </CardContent>
            </Card>
          </div>
          
          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <Card className="bg-card/50 border-border backdrop-blur-sm hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold">Encryption</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Inspect the 16-round Feistel process, including the evolving left and right halves, subkeys, and XOR steps.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 border-border backdrop-blur-sm hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Unlock className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-bold">Decryption</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Reverse the process and decrypt ciphertext back to plaintext with step-by-step visualization
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 border-border backdrop-blur-sm hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold">Cryptanalysis</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Learn why DES’s short effective key and small block size make it unsuitable for modern data protection.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
