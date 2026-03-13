import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBookOpen, FaClock, FaUsers, FaStar } from "react-icons/fa";
import axios from 'axios';

export default function VoirCours() {
  const [listCours, setListCours] = useState([]);
  const [rech, setRech] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/cours').then((rep) => setListCours(rep.data));
  }, []);

  const coursfiltered = listCours.filter((x) => x.titre?.includes(rech));
  const coursDescribe=listCours.filter((cours=>cours.description?.includes(rech)));

  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0f172a] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between mb-8">
          <input
            type="text"
            placeholder="Rechercher un cours..."
            className="p-1 rounded-[5px] w-[250px] py-3 rounded-xl border font-[Jost] text-sm bg-gray-80 dark:bg-[#0f172a] dark:text-white placeholder-gray-400 outline-none transition-all"
            onChange={(e) => setRech(e.target.value)}
          />
          <div className="flex gap-[35px] font-[Jost]">
            <Link to='/add' className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-[Jost] text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md w-[150px] text-center">Ajouter un cours</Link>
            <Link to='/delete' className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-[Jost] text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md w-[150px] text-center">Supprimer un cours</Link>
            <Link to='/update' className=" flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-[Jost] text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md w-[150px] text-center">Modifier un cours</Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursDescribe.map((course, index) => (
            <div
              key={index}
              onClick={() => navigate(`/cours/${course.id}`)}
              className="cursor-pointer bg-white dark:bg-[#1e293b] shadow-md
                hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="relative">
                <img src={course.image} alt={course.titre} className="w-full h-52 object-cover saturate-150" />
                <div className="absolute top-4 left-4 bg-white dark:bg-[#0f172a] px-3 py-1 rounded-full text-sm flex items-center gap-2 shadow">
                  <FaBookOpen className="text-indigo-500" />
                  {course.lecons} Leçons
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-300 text-sm mb-2 font-[Jost]">
                  <FaClock /> {course.duree} Heures
                </div>
                <h3 className="text-xl font-bold dark:text-white mb-3 font-[Manrope] text-[#002935]">
                  {course.titre}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-[16px] mb-4 font-[Jost]">
                  {course.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 text-sm font-[Jost]">
                    <FaUsers /> {course.participants} Étudiants
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 font-semibold font-[Jost]">
                    <FaStar /> {course.rating}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}