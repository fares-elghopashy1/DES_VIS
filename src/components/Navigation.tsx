import { useState } from 'react';
import { NavLink } from './NavLink';
import { Menu, Terminal, X } from 'lucide-react';
import { Button } from './ui/button';

const links = [
  { to: '/', label: 'Home' },
  { to: '/encrypt', label: 'Encrypt' },
  { to: '/decrypt', label: 'Decrypt' },
  { to: '/cryptanalysis', label: 'Cryptanalysis' },
  { to: '/team', label: 'Team' },
  { to: '/resources', label: 'Resources' },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold font-mono text-gradient-cyber">DES</span>
          </NavLink>
          
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors"
                activeClassName="text-primary"
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="md:hidden absolute top-full left-0 right-0 border-b border-border bg-background shadow-deep">
          <div className="container mx-auto px-6 py-3 grid grid-cols-2 gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="p-3 text-sm font-mono text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                activeClassName="text-primary bg-muted"
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
