import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import Link from "next/link";

const OFFRES = [
  { nom: "Carte 5 séances", prix: "42€", detail: "Valable 6 mois, toutes salles, hors séances spéciales et festivals." },
  { nom: "Carte 10 séances", prix: "78€", detail: "Valable 12 mois, réservation de places en avance selon disponibilité." },
  { nom: "Pass étudiant", prix: "6,50€", detail: "Sur présentation de la carte étudiant, hors séances spéciales et avant-premières." },
];

export default function AbonnementsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <BlurFadeWrapper>
          <h1 className="font-heading text-5xl text-primary text-center mb-2">Abonnements</h1>
          <p className="text-center text-dark/60 mb-4 max-w-2xl mx-auto">
            Des formules pour venir régulièrement au cinéma et soutenir une salle indépendante — tout en
            maîtrisant votre budget.
          </p>
          <p className="text-center text-dark/55 text-sm max-w-2xl mx-auto mb-12">
            Les cartes sont personnelles, non nominatives pour certaines offres groupe : demandez le détail
            en caisse. Réductions cumulables avec les actions ponctuelles (fête du cinéma, partenaires).
          </p>
        </BlurFadeWrapper>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {OFFRES.map((o, i) => (
            <BlurFadeWrapper key={o.nom} delay={i * 0.1}>
              <div className="bg-cream rounded-2xl p-8 border border-white/5 shadow-card text-center h-full flex flex-col">
                <h2 className="font-heading text-2xl text-dark mb-2">{o.nom}</h2>
                <p className="text-3xl font-bold text-primary mb-3">{o.prix}</p>
                <p className="text-sm text-dark/70 flex-1">{o.detail}</p>
              </div>
            </BlurFadeWrapper>
          ))}
        </div>
        <BlurFadeWrapper>
          <div className="text-center">
            <Link
              href="/contact"
              className="inline-block bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-colors"
            >
              Demander une carte ou un devis groupe
            </Link>
          </div>
        </BlurFadeWrapper>
      </div>
    </div>
  );
}
