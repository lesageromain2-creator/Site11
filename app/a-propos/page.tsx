import Image from "next/image";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import imagesMap from "../../../content/images-map.json";

export default function AProposPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <BlurFadeWrapper>
          <h1 className="font-heading text-5xl text-primary text-center mb-4">À propos</h1>
          <p className="text-center text-dark/65 max-w-2xl mx-auto mb-6">
            Le Lumière est une salle indépendante au service du cinéma d’auteur, du répertoire et des
            films qu’on ne voit pas partout — avec une exigence technique et humaine.
          </p>
          <div className="w-20 h-0.5 bg-accent mx-auto mb-16" />
        </BlurFadeWrapper>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <BlurFadeWrapper>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
              <Image src={imagesMap.about} alt="Salle Le Lumière" fill className="object-cover" />
            </div>
          </BlurFadeWrapper>
          <BlurFadeWrapper delay={0.2}>
            <div>
              <h2 className="font-heading text-3xl text-dark mb-4">Le Lumière</h2>
              <p className="text-dark/75 leading-relaxed mb-4">
                Installée près de la République, notre équipe programme des films d’auteur, des
                classiques restaurés, des documentaires et des œuvres du monde entier — avec une attention
                constante à la qualité d’image, de son et d’accueil.
              </p>
              <p className="text-dark/75 leading-relaxed mb-4">
                Nous faisons vivre la salle comme un lieu de rencontre : débats, masterclasses, cycles et
                partenariats avec des festivals et des écoles. Le cinéma, ici, ne se résume pas à une
                séance : c’est une conversation qui continue dans le hall.
              </p>
              <p className="text-dark/75 leading-relaxed">
                Notre équipe accueille cinéphiles, familles, étudiants et curieux du premier film : tout le
                monde trouve un conseil, une place, et souvent un titre qu’on n’aurait pas choisi seul.
              </p>
            </div>
          </BlurFadeWrapper>
        </div>

        <BlurFadeWrapper delay={0.3}>
          <div className="bg-cream rounded-2xl p-10 shadow-card border border-white/5">
            <h2 className="font-heading text-3xl text-dark mb-6 text-center">En chiffres</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="font-heading text-3xl text-primary font-bold">3</p>
                <p className="text-sm text-dark/60">salles</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl text-primary font-bold">250</p>
                <p className="text-sm text-dark/60">places au total</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl text-primary font-bold">40+</p>
                <p className="text-sm text-dark/60">événements / an</p>
              </div>
            </div>
          </div>
        </BlurFadeWrapper>
      </div>
    </div>
  );
}
