import Image from "next/image";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import imagesMap from "../../../content/images-map.json";

const FILMS = [
  {
    title: "Programme de la semaine",
    desc:
      "Films français, européens et cinéma du monde : nouveautés, coups de cœur de la rédaction et séances spéciales. Les affiches complètes sont en caisse, sur nos écrans d’accueil et bientôt sur la billetterie en ligne.",
    img: imagesMap.films.programme,
  },
  {
    title: "Coup de projecteur",
    desc:
      "Chaque mois, un film fort mis en avant : rétrospective, cycle réalisateur, thématique ou avant-première avec équipe. Conférences, débats et rencontres prolongent parfois la séance.",
    img: imagesMap.films.spotlight,
  },
  {
    title: "Jeune public",
    desc:
      "Séances adaptées, courts-métrages, animations et événements scolaires sur réservation. Des programmes éducatifs pour découvrir le cinéma autrement, en groupe et en sécurité.",
    img: imagesMap.films.jeune,
  },
];

export default function FilmsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <BlurFadeWrapper>
          <h1 className="font-heading text-5xl text-primary text-center mb-2">Films</h1>
          <p className="text-center text-dark/60 mb-4 max-w-2xl mx-auto">
            À l’affiche, temps forts et axes de programmation : art et essai, grands classiques et
            documentaires — pour tous les publics.
          </p>
          <p className="text-center text-dark/55 text-sm max-w-3xl mx-auto mb-12">
            Les horaires précis et les salles sont affichés en temps réel à la billetterie et dans le hall.
            Pensez à réserver pour les avant-premières et les séances en forte affluence.
          </p>
        </BlurFadeWrapper>
        <div className="grid md:grid-cols-3 gap-6">
          {FILMS.map((f, i) => (
            <BlurFadeWrapper key={f.title} delay={i * 0.1}>
              <div className="bg-cream rounded-2xl overflow-hidden shadow-card border border-white/5">
                <div className="relative aspect-[4/3]">
                  <Image src={f.img} alt={f.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-2xl text-dark mb-2">{f.title}</h2>
                  <p className="text-sm text-dark/70 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </BlurFadeWrapper>
          ))}
        </div>
      </div>
    </div>
  );
}
