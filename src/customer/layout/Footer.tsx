import { Link } from 'react-router-dom';

export default function Footer() {
  const navLinks1 = [
    { name: 'About Us', href: '#about' },
    { name: 'Authenticity Guarantee', href: '#authenticity' },
    { name: 'Nos Ateliers', href: '#ateliers' },
    { name: 'Éditions Limitées', href: '#editions' },
  ];

  const navLinks2 = [
    { name: 'Shipping & Delivery', href: '#shipping' },
    { name: 'Returns & Exchanges', href: '#returns' },
    { name: 'Suivi de commande', href: '#tracking' },
    { name: 'Contact Support 7j/7', href: '#support' },
  ];

  const navLinks3 = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Mentions Légales', href: '#mentions' },
    { name: 'Gestion des Cookies', href: '#cookies' },
  ];

  return (
    <footer className="bg-surface-default border-t border-border-default mt-10">
      <div className="max-w-[1320px] mx-auto px-6 py-16 flex flex-col gap-12">
        {/* Top Grid: Brand & Navigation Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Narrative Column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <span className="text-headline-sm font-headline-sm tracking-wider uppercase font-bold text-primary">
              BOMBAA
            </span>
            <p className="text-body-md font-body-md text-text-secondary max-w-sm leading-relaxed">
              Plateforme e-commerce contemporaine dédiée aux créations
              minimalistes, conçues avec rigueur et authenticité certifiée.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-label-sm font-label-sm text-text-secondary">
                Paiement certifié :
              </span>
              <span className="text-label-sm font-label-sm font-semibold text-text-primary px-2 py-1 bg-surface-subtle border border-border-default rounded">
                PayDunya
              </span>
              <span className="text-label-sm font-label-sm font-semibold text-text-primary px-2 py-1 bg-surface-subtle border border-border-default rounded">
                CB / Visa
              </span>
              <span className="text-label-sm font-label-sm font-semibold text-text-primary px-2 py-1 bg-surface-subtle border border-border-default rounded">
                Wave
              </span>
            </div>
          </div>

          {/* Links Column 1: Maison */}
          <div className="flex flex-col gap-3">
            <h4 className="text-headline-xs font-headline-xs text-text-primary mb-1">
              Maison
            </h4>
            {navLinks1.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-body-md font-body-md text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Links Column 2: Assistance */}
          <div className="flex flex-col gap-3">
            <h4 className="text-headline-xs font-headline-xs text-text-primary mb-1">
              Assistance
            </h4>
            {navLinks2.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-body-md font-body-md text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Links Column 3: Légal */}
          <div className="flex flex-col gap-3">
            <h4 className="text-headline-xs font-headline-xs text-text-primary mb-1">
              Légal
            </h4>
            {navLinks3.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-body-md font-body-md text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Exact Copyright & Disclaimer */}
        <div className="pt-8 border-t border-border-default flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-label-sm font-label-sm text-text-secondary text-center sm:text-left">
            © 2025 BOMBAA. All rights reserved. Precision minimalism and
            authentic modern commerce.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-label-sm font-label-sm text-text-secondary">
              Dakar — Abidjan — Paris
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-state-success" title="Système Opérationnel"></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
