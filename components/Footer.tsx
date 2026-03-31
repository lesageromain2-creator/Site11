import Link from "next/link";
import LsdevFooterCredit from "./LsdevFooterCredit";

const LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Films", href: "/films" },
  { label: "Séances", href: "/seances" },
  { label: "Abonnements", href: "/abonnements" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-4">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10 mb-10">
        <div>
          <h3 className="font-heading text-2xl font-bold mb-3 text-primary">Le Lumière</h3>
          <p className="text-white/70 text-sm leading-relaxed">
            Cinéma indépendant à Lyon — art & essai, grands films et rencontres.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent/90">Navigation</h4>
          <ul className="space-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/70 hover:text-primary text-sm transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent/90">Contact</h4>
          <div className="space-y-2 text-sm text-white/70">
            <p>45 Rue de la République, 69002 Lyon</p>
            <p>Tél : 04 78 42 91 03</p>
            <p>billetterie@cinema-lelumiere.fr</p>
          </div>
        </div>
      </div>
      <LsdevFooterCredit />
    </footer>
  );
}
