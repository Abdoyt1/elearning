import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const points = [
  {
    title: "Historique",
    description:
      "CodeIlm est né de la volonté de rendre l’apprentissage du code accessible à tous, quel que soit le niveau ou l’origine. Conçu comme une réponse aux défis de l’éducation numérique, le projet a évolué d’une simple idée vers une plateforme complète, intégrant cours interactifs, projets pratiques et ressources adaptées aux besoins des apprenants modernes. Son histoire reflète une passion pour la pédagogie et l’innovation.",
    img: "parcours.jpg",
  },
  {
    title: "Mission",
    description:
      "Notre mission est de démocratiser l’enseignement du développement web et logiciel. CodeIlm s’engage à offrir une expérience d’apprentissage immersive, interactive et motivante. Nous croyons que chaque individu peut devenir créif et autonome grâce au code, et nous mettons tout en œuvre pour fournir des outils pédagogiques clairs, accessibles et inspirants.",
    img: "mission.jpg",
  },
  {
    title: "Équipe",
    description:
      "Derrière CodeIlm se trouve une équipe passionnée de développeurs, designers et pédagogues. Chacun apporte son expertise pour créer une plateforme harmonieuse, alliant rigueur technique et créativité visuelle. L’esprit de collaboration et de partage guide notre travail, afin d’offrir aux apprenants un environnement stimulant et bienveillant.",
    img: "equipe.jpg",
  },
  {
    title: "Méthodologie d’apprentissage",
    description:
      "CodeIlm adopte une approche pratique et progressive a partir des cours interactifs pour comprendre les bases,projets concrets afin de mettre en pratique les compétences acquises,Quiz et évaluations pour mesurer la progression et Ressources complémentaires",
    img: "methologie.jpg",
  },
];

export default function About() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="relative py-32 px-6 md:px-16 mt-8"
    >
      <div className="max-w-5xl mx-auto relative">

        {/* Ligne grise */}
        <div className="absolute left-1/2 -translate-x-1/2 w-1 bg-gray-200 h-full rounded-full" />

        {/* Ligne progression */}
        <motion.div
          style={{ height }}
          className="absolute left-1/2 -translate-x-1/2 w-1 bg-[#4026E1] rounded-full origin-top"
        />

        <div className="flex flex-col gap-40 relative">

          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="relative flex flex-col items-center"
            >
              
              {/* Point central */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#4026E1] rounded-full border-4 border-white shadow-md z-10" />

              {/* Carte centrée */}
              <div className="bg-white shadow-lg hover:shadow-2xl transition-all duration-300 pt-6 pb-1 px-1 w-full md:w-2/3 text-center">
                
                <h3 className="text-2xl font-semibold mb-4 text-[#4026E1] font-[Jost]">
                  {point.title}
                </h3>

                <p className="text-[#002935] leading-loose font-[Jost]">
                  {point.description}
                </p>

                <img
                  src={point.img}
                  className="mt-6 w-full object-cover"
                  alt=""
                />
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}