export default function Quality() {
  const qualités = [
    {   
      id: 1,
      icon: 'apprentissage.jpg',
      title: 'Apprentissage 100% pratique',
      fonction: [
        'Exercices interactifs intégrés',
        'Projets réels à construire',
        'Défis de programmation',
        'Mini-projets après les modules',
      ]
    },
    {   
      id: 2,
      icon: 'parcours.jpg',
      title: 'Parcours personnalisés',
      fonction: [
        'Test de niveau au début',
        'Recommandations intelligentes',
        'Progression adaptée au rythme',
        'Suivi détaillé des compétences',
      ]
    },
    {   
      id: 3,
      icon: 'explication.jpg',
      title: 'Explications structurées',
      fonction: [
        'Concepts expliqués en détaille',
        'Vidéos courtes et claires',
        'Illustrations visuelles',
        'Résumés et fiches pratiques',
      ]
    },
    {   
      id: 4,
      icon: 'gamification.jpg',
      title: 'Gamification motivante',
      fonction: [
        'Défis hebdomadaires',
        'Tableau de progression',
        'Points d’expérience (XP)',
        'Badges de réussite'
      ]
    }
  ];

  return (
    <section className="  px-5 md:px-20">      
      <div className="flex justify-center gap-4 flex-wrap">
  {qualités.map((qualité) => (
    <div
      key={qualité.id}
      className="w-1/4 max-w-[315px] bg-white shadow-lg h-[400px] hover:shadow-2xl transition-shadow duration-300"
    >
      <img
        src={qualité.icon}
        alt={qualité.title}
        className="w-[100%] h-50 mx-auto mb-4 saturate-150"
      />
      <h2 className="text-[#4026E1] text-[1.1rem] px-3 font-semibold font-[Jost] mb-4">
        {qualité.title}
      </h2>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        {qualité.fonction.map((fnt, index) => (
          <li key={index} className="font-[Jost] text-[#002935] list-none px-3">{fnt}</li>
        ))}
      </ul>
    </div>
  ))}
</div>
    </section>
  );
}