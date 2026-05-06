import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary-foreground/40 grid place-items-center font-bold text-primary-foreground">A</span>
            <span className="font-semibold tracking-tight">AYAS Digital</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-md">
            Entreprise digitale spécialisée dans le conseil, le développement et l'innovation
            logicielle. Nous concevons des produits numériques utiles, robustes et élégants.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Navigation</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li><Link to="/innovation" className="hover:text-foreground">Innovation</Link></li>
            <li><Link to="/about" className="hover:text-foreground">À propos</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>contact@ayas.digital</li>
            <li>Disponible à distance</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AYAS Digital. Tous droits réservés.
      </div>
    </footer>
  );
}