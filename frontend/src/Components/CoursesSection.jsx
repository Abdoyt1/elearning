import { FaStar, FaUsers, FaBookOpen, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import Particles from 'react-tsparticles';
export default function CoursesSection() {
  const courses = [
    {
      image: "Laravel.jpg",
      lessons: 24,
      hours: 12,
      title: "Développement Laravel Complet",
      description:
        "Maitrizez Laravel pour devenir développeur web professionnel.",
      participants: 850,
      rating: 4.8,
      link:'/toLaravel'
    },
    {
      image: "python.jpg",
      lessons: 18,
      hours: 10,
      title: "Programmation Python",
      description:
        "Maîtrisez Python depuis les bases jusqu’aux projets avancés et l’automatisation.",
      participants: 620,
      rating: 4.7,
      link:'/toPython'
    },
    {
      image: "React.jpg",
      lessons: 30,
      hours: 15,
      title: "React & Frontend Moderne",
      description:
        "Construisez des applications dynamiques avec React, Tailwind et bonnes pratiques.",
      participants: 540,
      rating: 4.9,
      link:'/toReact'
    },
    {
      image: "php.jpg",
      lessons: 30,
      hours: 15,
      title: "Developpement en PHP",
      description:
        "Construisez des applications dynamiques avec React, Tailwind et bonnes pratiques.",
      participants: 540,
      rating: 4.9,
    },
    {
      image: "nextJs.jpg",
      lessons: 30,
      hours: 15,
      title: "Developpement en NextJs",
      description:
        "Construisez des applications dynamiques avec React, Tailwind et bonnes pratiques.",
      participants: 540,
      rating: 4.9,
    },
    {
      image: "git.jpg",
      lessons: 30,
      hours: 15,
      title: "Git & GitHub Server",
      description:
        "Construisez des applications dynamiques avec React, Tailwind et bonnes pratiques.",
      participants: 540,
      rating: 4.9,
    },
  ]
  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0f172a] mt-[950px] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[22px] font-semibold font-[Jost] text-[#4026E1] text-center mb-5 uppercase tracking-widest">Nos Cours</p>
        <h2 className="text-5xl font-bold font-[Jost] text-[#002935] text-center mb-16">
          Découvrez nos Cours
        </h2>
        </div>
       <Link>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {courses.map((course, index) => (
    <Link key={index} to={course.link}>
      <div
        className="bg-white dark:bg-[#1e293b] shadow-md 
        hover:shadow-xl transition-all duration-300 overflow-hidden 
        cursor-pointer"
      >
        <div className="relative">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-52 object-cover saturate-150"
          />
          <div className="absolute top-4 left-4 bg-white dark:bg-[#0f172a] 
            px-3 py-1 rounded-full text-sm flex items-center gap-2 shadow">
            <FaBookOpen className="text-indigo-500" />
            {course.lessons} Leçons
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-300 text-sm mb-2 font-[Jost]">
            <FaClock />
            {course.hours} Heures
          </div>

          <h3 className="text-xl font-bold dark:text-white mb-3 font-[Manrope] text-[#002935]">
            {course.title}
          </h3>

          <p className="text-gray-600 dark:text-gray-300 text-[16px] mb-4 font-[Jost]">
            {course.description}
          </p>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 text-sm font-[Jost]">
              <FaUsers />
              {course.participants} Étudiants
            </div>

            <div className="flex items-center gap-1 text-yellow-500 font-semibold font-[Jost]">
              <FaStar />
              {course.rating}
            </div>
          </div>
        </div>
      </div>
    </Link>
  ))}
</div>
       </Link>
       <div className="flex justify-center items-center mt-8">
        <Link to='/VoirCours' className="font-[Jost] bg-[#4026E1] text-white px-6 py-2 rounded-lg transition duration-300 shadow-md hover:shadow-lg">Voir toutes les cours</Link>
       </div>
      </div>
    </section>
  );
}