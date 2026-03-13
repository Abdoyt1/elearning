import React from 'react';

export default function Feature(){
  const cards = [
    {
      title: "Cours en ligne gratuits de l'école à l'éducation",
      desc: "Les meilleurs instructeurs du monde entier enseignent à des millions d'étudiants sur EduMall.",
      buttonText: "Devenir Instructeur",
      link: "#",
      bgImage: "feature1.jpg",
      width: "md:w-[600px]", // Largeur différente
      height: "h-[350px]"    // Hauteur différente
    },
    {
      title: "Rejoignez notre école communautaire pour l'éducation",
      desc: "Les meilleurs instructeurs du monde entier enseignent à des millions d'étudiants sur EduMall.",
      buttonText: "S'inscrire gratuitement",
      link: "#",
      bgImage: "feature2.jpg",
      width: "md:w-[550px]", // Largeur différente
      height: "h-[350px]"    // Hauteur différente
    }
  ];

  return (
    <section className="bg-white py-16 flex flex-wrap justify-center gap-8 px-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.width} ${card.height} w-full relative overflow-hidden group `}
        >
          {/* Image d'arrière-plan couvrant 100% */}
          <div 
            className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
            style={{
              backgroundImage: `url(${card.bgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
          
          {/* Overlay pour la lisibilité (Optionnel mais recommandé) */}
          <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/50 transition-colors" />

          {/* Contenu textuel */}
          <div className="relative h-full z-10 p-10 flex flex-col justify-center items-start">
            <h3 className="text-3xl font-bold text-white mb-4 leading-tight max-w-[80%] font-[Jost]">
              {card.title}
            </h3>
            <p className="text-gray-100 text-sm mb-8 max-w-[70%] leading-relaxed font-[Jost]">
              {card.desc}
            </p>
            <a
              href={card.link}
              className="bg-[#6b56ff] hover:bg-white hover:text-[#6b56ff] text-white font-bold py-3 px-10 font-[Jost] rounded-lg transition-all duration-300 transform active:scale-95"
            >
              {card.buttonText}
            </a>
          </div>
        </div>
      ))}
    </section>
  );
};