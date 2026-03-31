import Image from "next/image";
import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import BrandLogosCarousel from "@/components/BrandLogosCarousel";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import MapSection from "@/components/MapSection";
import { Film, CalendarClock, Ticket } from "lucide-react";

import brands from "../../content/brands.json";
import reviews from "../../content/reviews.json";
import address from "../../content/address.json";
import imagesMap from "../../content/images-map.json";

const SERVICES = [
  {
    icon: Film,
    title: "Films & sélection",
    desc: "Art et essai, répertoire, documentaires et grands classiques restaurés — une programmation curieuse, avec des avant-premières et des cycles thématiques tout au long de l’année.",
  },
  {
    icon: CalendarClock,
    title: "Séances",
    desc: "Des horaires réguliers, des séances en version originale (VO) et sous-titrée (VOST), des créneaux étudiants en semaine et des séances accessibles.",
  },
  {
    icon: Ticket,
    title: "Abonnements",
    desc: "Cartes multi-séances, tarifs réduits, offres groupe et fidélité : venir souvent au cinéma sans se ruiner.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src={imagesMap.hero}
          alt="Salle de cinéma — Le Lumière Lyon"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/85 via-secondary/55 to-secondary/80" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <BlurFadeWrapper>
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.3em] mb-4">
              Cinéma indépendant · Lyon République
            </p>
          </BlurFadeWrapper>
          <BlurFadeWrapper delay={0.15}>
            <h1 className="font-heading text-5xl md:text-8xl font-bold text-white leading-tight">
              Le Lumière
            </h1>
          </BlurFadeWrapper>
          <BlurFadeWrapper delay={0.3}>
            <p className="mt-6 text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              L’émotion du grand écran : programmation exigeante, son immersif, image soignée et fauteuils
              pensés pour la durée. Ici, chaque séance est une sortie.
            </p>
          </BlurFadeWrapper>
          <BlurFadeWrapper delay={0.45}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/seances"
                className="bg-primary text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 transition-colors shadow-glow"
              >
                Voir les séances
              </Link>
              <Link
                href="/films"
                className="border-2 border-accent text-accent px-8 py-4 rounded-full text-lg font-semibold hover:bg-accent/10 transition-colors"
              >
                À l’affiche
              </Link>
            </div>
          </BlurFadeWrapper>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      <BrandLogosCarousel brands={brands} />

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <BlurFadeWrapper>
            <h2 className="font-heading text-4xl text-dark text-center mb-4">L’expérience cinéma</h2>
            <p className="text-center text-dark/60 max-w-2xl mx-auto mb-14">
              Une salle où l’on regarde vraiment : projection numérique haute définition, son
              multi-canaux, obscurité profonde et lumière tamisée pour que le film reste au centre.
            </p>
          </BlurFadeWrapper>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <BlurFadeWrapper key={s.title} delay={i * 0.1}>
                <div className="group bg-cream rounded-2xl p-6 shadow-card hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-white/5">
                  <s.icon className="w-10 h-10 text-primary mb-4 group-hover:text-accent transition-colors" />
                  <h3 className="font-heading text-xl font-semibold text-dark mb-2">{s.title}</h3>
                  <p className="text-sm text-dark/70 leading-relaxed">{s.desc}</p>
                </div>
              </BlurFadeWrapper>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-cream/50">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <BlurFadeWrapper>
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
              <Image src={imagesMap.about} alt="Espace du cinéma Le Lumière" fill className="object-cover" />
            </div>
          </BlurFadeWrapper>
          <BlurFadeWrapper delay={0.2}>
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-2">Notre maison</p>
              <h2 className="font-heading text-4xl text-dark mb-4">Un cinéma vivant</h2>
              <p className="text-dark/75 leading-relaxed mb-4">
                Le Lumière défend le cinéma comme art partagé : débats après séance, rencontres avec des
                réalisateurs et des équipes, rétrospectives, jeunes talents et films du monde entier. Une
                équipe de projectionnistes et d’accueil passionnée vous accompagne à chaque visite.
              </p>
              <p className="text-dark/75 leading-relaxed mb-6">
                Nous croyons aux salles indépendantes : elles nourrissent la diversité des films, des
                regards et des publics — loin des seuls blockbusters, au plus près du geste des auteurs.
              </p>
              <Link href="/a-propos" className="text-primary font-semibold hover:text-accent transition-colors">
                En savoir plus →
              </Link>
            </div>
          </BlurFadeWrapper>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <BlurFadeWrapper>
            <h2 className="font-heading text-4xl text-dark text-center mb-4">Le Lumière en images</h2>
            <p className="text-center text-dark/60 max-w-2xl mx-auto mb-12">
              Salles, technique, convivialité — et Lyon tout autour : le cinéma s’inscrit dans la ville,
              entre culture, quartier et trajets du quotidien.
            </p>
          </BlurFadeWrapper>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {imagesMap.galerie.map((img, i) => (
              <BlurFadeWrapper key={img.src} delay={i * 0.05}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </BlurFadeWrapper>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-cream/50">
        <div className="max-w-6xl mx-auto">
          <BlurFadeWrapper>
            <h2 className="font-heading text-4xl text-dark text-center mb-4">Ils nous font confiance</h2>
            <p className="text-center text-dark/60 max-w-2xl mx-auto mb-12">
              Des spectateurs fidèles, des écoles, des associations et des festivals partenaires — merci
              de faire vivre la salle.
            </p>
          </BlurFadeWrapper>
          <div className="grid md:grid-cols-3 gap-6">
            {imagesMap.confiance.map((img, i) => (
              <BlurFadeWrapper key={img.src} delay={i * 0.15}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
                  <Image src={img.src} alt={img.alt} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </BlurFadeWrapper>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsCarousel reviews={reviews} />

      <section className="py-20 px-4 bg-cream/50">
        <div className="max-w-6xl mx-auto">
          <BlurFadeWrapper>
            <h2 className="font-heading text-4xl text-dark text-center mb-4">Au cœur de Lyon</h2>
            <p className="text-center text-dark/60 max-w-2xl mx-auto mb-12">
              Le Lumière est implanté près de la République et de la Presqu’île : facile à rejoindre à pied,
              en métro ou en bus après le travail, entre deux courses ou une soirée. Une sortie cinéma qui
              s’inscrit naturellement dans votre journée lyonnaise.
            </p>
          </BlurFadeWrapper>
          <div className="grid md:grid-cols-3 gap-6">
            {imagesMap.ambiances.map((img, i) => (
              <BlurFadeWrapper key={img.src} delay={i * 0.1}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
                  <Image src={img.src} alt={img.alt} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </BlurFadeWrapper>
            ))}
          </div>
        </div>
      </section>

      <MapSection
        data={{
          lat: address.lat,
          lng: address.lng,
          address: address.address,
          name: address.name,
        }}
      />

      <section className="py-20 px-4 bg-secondary text-white text-center">
        <BlurFadeWrapper>
          <h2 className="font-heading text-4xl md:text-5xl mb-4 text-white">Réservez vos places</h2>
          <p className="text-white/85 text-lg max-w-xl mx-auto mb-8">
            Consultez les séances, choisissez votre place et profitez des tarifs abonnés et des cartes
            multi-séances.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/seances"
              className="bg-primary text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 transition-colors"
            >
              Horaires
            </Link>
            <Link
              href="/abonnements"
              className="border-2 border-accent text-accent px-8 py-4 rounded-full text-lg font-semibold hover:bg-accent/10 transition-colors"
            >
              Abonnements
            </Link>
          </div>
        </BlurFadeWrapper>
      </section>
    </>
  );
}
