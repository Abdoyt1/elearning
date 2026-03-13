import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaBookOpen, FaClock, FaUsers, FaStar, FaPlay, FaYoutube } from "react-icons/fa";
import axios from "axios";

//  Map des playlists YouTube par titre (à adapter selon vos cours)
// Remplacez les IDs par vos vraies playlists YouTube
const PLAYLISTS = {
  "Développement Laravel Complet": { playlistId: "", videos: [
    { id: "bXjRQM_VK_I", title: "Introduction and what you need to Learn", duration: "10:00" },
    { id: "ZOQ_gX7iigU", title: "Learn how to Learn", duration: "13:22" },
    { id: "wbGVi3fnbiQ", title: "Requirement and issues", duration: "16:40" },
    { id: "Ib3e7HFZ3ko", title: "Composer and Packages", duration: "14:15" },
    { id: "Fbodm18s-qA", title: "Virtual Host", duration: "12:50" },
    { id: "u1zH4PbiIds", title: "Create Project and choose Version", duration: "12:50" },
    { id: "a0PvWcnxjrQ", title: "Text editor,IDE's and extensions", duration: "12:50" },
    { id: "0dKQdgzcUL0", title: "What is MVC", duration: "12:50" },
    { id: "lyVzDn30hQc", title: "Laravel Project & Structure Explain", duration: "12:50" },
    { id: "928i14UBzus", title: "Template Engine In Depth", duration: "12:50" },
    { id: "UEoR7f1_Vuw", title: "Blade Template Engine", duration: "12:50" },
    { id: "0_PsyrrX1qI", title: "Routes Intro", duration: "12:50" },
    { id: "-0wGHG4wE54", title: "Routes Passing Data to view", duration: "12:50" },
    { id: "xxkirNyFN70", title: "Routes wild Cards", duration: "12:50" },
    { id: "13_SPfYwSNA", title: "Creating the master Layout", duration: "12:50" },
    { id: "lx9yUWaj-Ls", title: "Show and Parent Directives", duration: "12:50" },
    { id: "_Tz4cHW500s", title: "SideBar and Navbar", duration: "12:50" },
    { id: "kf7xdp0Hg6I", title: "Created Named Routes", duration: "12:50" },
    { id: "BjddO2pqqs0", title: "Important dissussion with non Full Stack", duration: "12:50" },
    { id: "lCr2p0jyKR0", title: "Compiling SAAS Files", duration: "12:50" },
    { id: "1zuIIoLzVMg", title: "Watch and Import Files with All methodes", duration: "12:50" },
  ]},
  "Programmation Python": { playlistId: "", videos: [
    { id: "dQw4w9WgXcQ", title: "Introduction à Python", duration: "10:00" },
    { id: "dQw4w9WgXcQ", title: "Variables & Types", duration: "13:22" },
    { id: "dQw4w9WgXcQ", title: "Conditions & Boucles", duration: "16:40" },
    { id: "dQw4w9WgXcQ", title: "Fonctions", duration: "14:15" },
    { id: "dQw4w9WgXcQ", title: "Listes & Dictionnaires", duration: "12:50" },
  ]},
  "Programmation PHP":  { playlistId: "PLqDySLfPKRn5d7WbN9R0yJA9IRgx9XrlR", videos: [
    { id: "https://youtu.be/bXjRQM_VK_I?si=rBtMkxnXNwjFBYts", title: "Introduction à Laravel", duration: "12:34" },
    { id: "dQw4w9WgXcQ", title: "Installation & Configuration", duration: "08:20" },
    { id: "dQw4w9WgXcQ", title: "Routes & Contrôleurs", duration: "15:10" },
    { id: "dQw4w9WgXcQ", title: "Blade Templates", duration: "11:45" },
    { id: "dQw4w9WgXcQ", title: "Eloquent ORM", duration: "18:30" },
    { id: "dQw4w9WgXcQ", title: "Migrations & Seeders", duration: "09:55" },
  ]},
};

const DEFAULT_VIDEOS = [
  { id: "dQw4w9WgXcQ", title: "Introduction au cours", duration: "10:00" },
  { id: "dQw4w9WgXcQ", title: "Concepts fondamentaux", duration: "14:30" },
  { id: "dQw4w9WgXcQ", title: "Pratique et exercices", duration: "18:00" },
  { id: "dQw4w9WgXcQ", title: "Projet guidé - Partie 1", duration: "22:10" },
  { id: "dQw4w9WgXcQ", title: "Projet guidé - Partie 2", duration: "19:45" },
  { id: "dQw4w9WgXcQ", title: "Conclusion & Ressources", duration: "08:20" },
];

export default function DetailCours() {
  const { id } = useParams();
  const [cours, setCours] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState(0);
  const [completed, setCompleted] = useState(new Set());

  useEffect(() => {
    axios.get("http://localhost:5000/cours")
      .then((res) => {
        const found = res.data.find((c) => String(c.id) === String(id));
        setCours(found || null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0f172a]">
      <div className="flex flex-col items-center gap-3">
        <svg className="animate-spin h-8 w-8 text-indigo-500" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
        <p className="text-gray-500 font-[Jost] text-sm">Chargement...</p>
      </div>
    </section>
  );

  if (!cours) return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0f172a]">
      <div className="text-center">
        <p className="text-gray-500 font-[Jost] text-lg mb-4">Cours introuvable.</p>
        <Link to="/" className="text-indigo-500 hover:underline font-[Jost]">← Retour aux cours</Link>
      </div>
    </section>
  );

  const playlist = PLAYLISTS[cours.titre] || { videos: DEFAULT_VIDEOS };
  const videos = playlist.videos;
  const currentVideo = videos[activeVideo];

  const toggleCompleted = (index) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  };

  const progress = Math.round((completed.size / videos.length) * 100);

  return (
    <section className="min-h-screen bg-gray-50 dark:bg-[#0f172a] transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-white dark:bg-[#1e293b] border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/VoirCours" className="flex items-center gap-2 text-indigo-500 hover:text-indigo-700 font-[Jost] text-sm transition-colors">
            <FaArrowLeft /> Retour aux cours
          </Link>
          <div className="flex items-center gap-3">
            <FaYoutube className="text-red-500 text-xl" />
            <span className="font-[Manrope] font-bold text-gray-800 dark:text-white text-sm hidden sm:block">
              {cours.titre}
            </span>
          </div>
          {/* Progress */}
          <div className="flex items-center gap-3">
            <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-[Jost] text-gray-500 dark:text-gray-400">{progress}% complété</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ===== LEFT : Video Player ===== */}
          <div className="flex-1 min-w-0">
            {/* Video Embed */}
            <div className="bg-black rounded-2xl overflow-hidden shadow-2xl aspect-video">
              <iframe
                key={currentVideo.id + activeVideo}
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=0&rel=0`}
                title={currentVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Info */}
            <div className="mt-5 bg-white dark:bg-[#1e293b] rounded-2xl p-6 shadow-md">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 text-indigo-500 text-sm font-[Jost] mb-1">
                    <FaPlay className="text-xs" />
                    Leçon {activeVideo + 1} sur {videos.length}
                  </div>
                  <h2 className="text-xl font-bold font-[Manrope] dark:text-white text-gray-800">
                    {currentVideo.title}
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-[Jost] mt-1">
                    Durée : {currentVideo.duration}
                  </p>
                </div>
                <button
                  onClick={() => toggleCompleted(activeVideo)}
                  className={`px-4 py-2 rounded-xl text-sm font-[Jost] font-semibold transition-all border
                    ${completed.has(activeVideo)
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white dark:bg-[#0f172a] text-gray-600 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-indigo-400"
                    }`}
                >
                  {completed.has(activeVideo) ? "✓ Complétée" : "Marquer complétée"}
                </button>
              </div>

              {/* Navigation buttons */}
              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => setActiveVideo((v) => Math.max(0, v - 1))}
                  disabled={activeVideo === 0}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-[Jost] text-sm font-semibold hover:bg-gray-50 dark:hover:bg-[#0f172a] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  ← Leçon précédente
                </button>
                <button
                  onClick={() => {
                    toggleCompleted(activeVideo);
                    setActiveVideo((v) => Math.min(videos.length - 1, v + 1));
                  }}
                  disabled={activeVideo === videos.length - 1}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-[Jost] text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md"
                >
                  Leçon suivante →
                </button>
              </div>
            </div>

            {/* Course Stats */}
            <div className="mt-4 grid grid-cols-3 gap-4">
              {[
                { icon: <FaBookOpen className="text-indigo-500" />, value: `${cours.lecons} Leçons`, label: "Total" },
                { icon: <FaClock className="text-indigo-500" />, value: `${cours.duree}h`, label: "Durée" },
                { icon: <FaUsers className="text-indigo-500" />, value: cours.participants, label: "Étudiants" },
              ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-[#1e293b] rounded-xl p-4 shadow-sm flex items-center gap-3">
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 p-2 rounded-lg">{stat.icon}</div>
                  <div>
                    <p className="font-bold font-[Manrope] text-gray-800 dark:text-white text-sm">{stat.value}</p>
                    <p className="text-xs text-gray-500 font-[Jost]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== RIGHT : Playlist ===== */}
          <div className="w-full lg:w-[360px] shrink-0">
            <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-md overflow-hidden">
              {/* Playlist Header */}
              <div className="bg-gradient-to-r from-indigo-600 to-indigo-400 px-5 py-4 flex items-center gap-3">
                <FaYoutube className="text-white text-2xl" />
                <div>
                  <h3 className="text-white font-bold font-[Manrope] text-sm">Playlist du cours</h3>
                  <p className="text-indigo-100 text-xs font-[Jost]">{videos.length} vidéos · {completed.size} complétées</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1 bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full bg-indigo-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Video List */}
              <div className="overflow-y-auto max-h-[600px]">
                {videos.map((video, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveVideo(index)}
                    className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer transition-all border-b border-gray-100 dark:border-gray-700/50
                      ${activeVideo === index
                        ? "bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-l-indigo-500"
                        : "hover:bg-gray-50 dark:hover:bg-[#0f172a]"
                      }`}
                  >
                    {/* Numéro / Check */}
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 font-[Jost]
                      ${completed.has(index)
                        ? "bg-indigo-600 text-white"
                        : activeVideo === index
                          ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
                      }`}>
                      {completed.has(index) ? "✓" : index + 1}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-[Jost] truncate font-medium
                        ${activeVideo === index
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-gray-700 dark:text-gray-200"
                        }`}>
                        {video.title}
                      </p>
                      <p className="text-xs text-gray-400 font-[Jost] mt-0.5">{video.duration}</p>
                    </div>

                    {/* Play icon si actif */}
                    {activeVideo === index && (
                      <FaPlay className="text-indigo-500 text-xs shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Rating Card */}
            <div className="mt-4 bg-white dark:bg-[#1e293b] rounded-2xl p-4 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-2 font-[Jost] text-sm text-gray-600 dark:text-gray-300">
                <FaStar className="text-yellow-400" />
                <span className="font-bold text-gray-800 dark:text-white">{cours.rating}</span>
                <span>/ 5 · Note globale</span>
              </div>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map((s) => (
                  <FaStar key={s} className={`text-xs ${s <= Math.round(cours.rating) ? "text-yellow-400" : "text-gray-300"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}