import { FaCalendarAlt, FaUser, FaArrowRight, FaTag } from "react-icons/fa";

const blogPosts = [
  {
    id: 1,
    title: "Les Tendances du Développement Web en 2026",
    excerpt: "Découvrez les dernières technologies et frameworks qui dominent le monde du développement web cette année.",
    image: "apprentissage.jpg",
    category: "Développement Web",
    date: "15 Mars 2026",
    author: "Marie Dupont",
  },
  {
    id: 2,
    title: "Comment Apprendre Python en 3 Mois",
    excerpt: "Un guide complet pour maîtriser Python rapidement avec nos meilleures stratégies d'apprentissage.",
    image: "python.jpg",
    category: "Programmation",
    date: "10 Mars 2026",
    author: "Jean Martin",
  },
  {
    id: 3,
    title: "L'Importance de la Méthologie Agile",
    excerpt: "Pourquoi les entreprises adoptent-elles la méthodologie agile? Découvrez tous ses avantages.",
    image: "methologie.jpg",
    category: "Gestion de Projet",
    date: "5 Mars 2026",
    author: "Sophie Bernard",
  },
  {
    id: 4,
    title: "React vs Vue: Quel Framework Choisir?",
    excerpt: "Une comparaison détaillée entre les deux frameworks les plus populaires pour vous aider à choisir.",
    image: "React.jpg",
    category: "Développement Frontend",
    date: "28 Février 2026",
    author: "Lucas Durand",
  },
  {
    id: 5,
    title: "Introduction à Laravel pour les Débutants",
    excerpt: "Commencez votre journey avec Laravel grâce à ce guide complet destiné aux nouveaux développeurs.",
    image: "Laravel.jpg",
    category: "PHP",
    date: "25 Février 2026",
    author: "Marie Dupont",
  },
  {
    id: 6,
    title: "Les Bases de Git et GitHub",
    excerpt: "Tout ce que vous devez savoir sur le contrôle de version pour collaborer efficacement.",
    image: "git.jpg",
    category: "Outils",
    date: "20 Février 2026",
    author: "Jean Martin",
  },
];

export default function Blog() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0f172a] transition-all duration-300 mt-[60px]">
      <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
          <p className="text-[22px] font-semibold font-[Jost] text-[#4026E1] text-center mb-5 uppercase tracking-widest">
            Actualités & Articles
          </p>
          <h2 className="text-5xl font-bold font-[Jost] text-[#002935] dark:text-white text-center mb-6">
            Notre Blog
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto font-[Jost]">
            Découvrez nos derniers articles, tutoriels etactualités du monde du développement
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white dark:bg-[#1e293b] shadow-md 
              hover:shadow-xl transition-all duration-300 overflow-hidden 
              rounded-lg group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-52 object-cover transform group-hover:scale-110 transition duration-500"
                />
                
                <div className="absolute top-4 left-4 bg-[#4026E1] text-white 
                  px-3 py-1 rounded-full text-sm flex items-center gap-2 shadow">
                  <FaTag className="text-xs" />
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400 text-sm mb-3 font-[Jost]">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-[#4026E1]" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <FaUser className="text-[#4026E1]" />
                    {post.author}
                  </div>
                </div>
                <h3 className="text-xl font-bold dark:text-white mb-3 font-[Manrope] text-[#002935] group-hover:text-[#4026E1] transition duration-300">
                  {post.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-[15px] mb-4 font-[Jost] line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-[#4026E1] font-semibold font-[Jost] group-hover:gap-3 transition-all duration-300">
                  <span>Lire la suite</span>
                  <FaArrowRight />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center items-center mt-12">
          <button className="font-[Jost] bg-[#4026E1] hover:bg-[#462afc] text-white px-8 py-3 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center gap-2">
            Voir tous les articles
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
