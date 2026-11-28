import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, FileText, ExternalLink, ShieldAlert } from 'lucide-react';

const resources = [
  {
    category: 'Official standards and history',
    icon: FileText,
    items: [
      { title: 'FIPS 46-3: Data Encryption Standard (archived)', url: 'https://csrc.nist.gov/files/pubs/fips/46-3/final/docs/fips46-3.pdf' },
      { title: 'NIST notice withdrawing the DES standard', url: 'https://csrc.nist.gov/news/2005/withdrawal-of-fips-46-3-fips-74-and-fips-81' },
      { title: 'NIST history of the Data Encryption Standard', url: 'https://csrc.nist.gov/nist-cyber-history/cryptography/chapter' },
    ],
  },
  {
    category: 'Modern cryptography context',
    icon: BookOpen,
    items: [
      { title: 'FIPS 197: Advanced Encryption Standard (AES)', url: 'https://csrc.nist.gov/pubs/fips/197/final' },
      { title: 'NIST guidance on transitioning from older algorithms', url: 'https://csrc.nist.gov/pubs/sp/800/131/a/r2/final' },
      { title: 'NIST block cipher resources', url: 'https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines' },
    ],
  },
  {
    category: 'Cryptanalysis reading',
    icon: ShieldAlert,
    items: [
      { title: 'NIST material on differential and linear cryptanalysis', url: 'https://csrc.nist.gov/CSRC/media/Projects/Cryptographic-Standards-and-Guidelines/documents/aes-development/PropCorr.pdf' },
      { title: 'NIST overview: cryptography and DES history', url: 'https://csrc.nist.gov/nist-cyber-history/cryptography/chapter' },
    ],
  },
];

export default function Resources() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <Navigation />
      
      <div className="container max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-4 text-gradient-cyber">DES resources</h1>
        <p className="text-muted-foreground mb-10 max-w-2xl">Official historical standards, security context, and background reading for studying DES.</p>
        
        <div className="space-y-8">
          {resources.map((section, idx) => {
            const Icon = section.icon;
            return (
              <Card key={idx} className="bg-card/50 border-primary/20 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className="w-6 h-6 text-primary" />
                    <CardTitle className="font-mono">{section.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {section.items.map((item, itemIdx) => (
                      <a
                        key={itemIdx}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-4 p-4 border border-border hover:border-primary/50 transition-all group"
                      >
                        <span className="text-sm font-mono group-hover:text-primary transition-colors">
                          {item.title}
                        </span>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8 bg-card/80 border-destructive/40">
          <CardHeader>
            <CardTitle className="font-mono">Security note</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">DES has been withdrawn and is not appropriate for protecting data. These links are provided for historical and educational study; choose a current, authenticated standard for real applications.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
