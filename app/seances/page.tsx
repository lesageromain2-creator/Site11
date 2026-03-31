import BlurFadeWrapper from "@/components/BlurFadeWrapper";

const SEANCES = [
  { heure: "14h30", titre: "Séance après-midi", salle: "Salle 1" },
  { heure: "17h00", titre: "VOST — version originale sous-titrée", salle: "Salle 2" },
  { heure: "20h15", titre: "Grande salle — coup de cœur", salle: "Salle 1" },
  { heure: "22h30", titre: "Fin de soirée", salle: "Salle 3" },
];

export default function SeancesPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-4">
        <BlurFadeWrapper>
          <h1 className="font-heading text-5xl text-primary text-center mb-2">Séances</h1>
          <p className="text-center text-dark/60 mb-4">
            Horaires indicatifs — le programme définitif (films, salles, langues) est affiché en caisse, sur
            les écrans du hall et sur la billetterie en ligne dès validation des droits et des copies.
          </p>
          <p className="text-center text-dark/55 text-sm max-w-2xl mx-auto mb-12">
            Pensez à arriver quelques minutes avant le début : les bandes-annonces et rappels du règlement
            intérieur précèdent le générique. Places numérotées ou libres selon les salles — renseignez-vous
            en billetterie.
          </p>
        </BlurFadeWrapper>
        <div className="space-y-4">
          {SEANCES.map((s, i) => (
            <BlurFadeWrapper key={s.heure + s.titre} delay={i * 0.08}>
              <div className="flex items-center justify-between gap-4 bg-cream rounded-2xl px-6 py-4 border border-white/5 shadow-card">
                <div>
                  <p className="text-accent font-bold text-lg">{s.heure}</p>
                  <p className="text-dark font-semibold">{s.titre}</p>
                </div>
                <p className="text-sm text-dark/60">{s.salle}</p>
              </div>
            </BlurFadeWrapper>
          ))}
        </div>
      </div>
    </div>
  );
}
