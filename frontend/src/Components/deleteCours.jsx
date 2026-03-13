import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaTrashAlt, FaExclamationTriangle, FaSearch } from "react-icons/fa";
import axios from "axios";

export default function SupprimerCours() {
  const [listCours, setListCours] = useState([]);
  const [titreCherche, setTitreCherche] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [coursSelectionne, setCoursSelectionne] = useState(null);
  const [message, setMessage] = useState(null); 
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5000/cours").then((rep) => setListCours(rep.data));
  }, []);

  // Chercher le cours correspondant au titre saisi
  const coursTrouve = listCours.find(
    (c) => c.titre?.toLowerCase() === titreCherche.toLowerCase()
  );

  const handleSelectCours = (cours) => {
    setCoursSelectionne(cours);
    setTitreCherche(cours.titre);
    setConfirmation("");
    setMessage(null);
  };

  const handleSupprimer = async () => {
    if (!coursSelectionne) return;
    if (confirmation !== coursSelectionne.titre) {
      setMessage({ type: "error", text: "La confirmation ne correspond pas au titre du cours." });
      return;
    }
    setLoading(true);
    try {
      await axios.delete(`http://localhost:5000/cours/${coursSelectionne.id}`);
      setListCours((prev) => prev.filter((c) => c.id !== coursSelectionne.id));
      setMessage({ type: "success", text: `"${coursSelectionne.titre}" a été supprimé avec succès.` });
      setCoursSelectionne(null);
      setTitreCherche("");
      setConfirmation("");
    } catch {
      setMessage({ type: "error", text: "Erreur lors de la suppression. Veuillez réessayer." });
    } finally {
      setLoading(false);
    }
  };
  const suggestions =
    titreCherche.length > 1
      ? listCours.filter((c) =>
          c.titre?.toLowerCase().includes(titreCherche.toLowerCase()) &&
          c.titre !== coursSelectionne?.titre
        )
      : [];

  return (
    <section className="min-h-screen py-20 bg-gray-50 dark:bg-[#0f172a] transition-all duration-300 flex items-start justify-center">
      <div className="w-full max-w-xl mx-auto px-6 ">
        {/* Header */}
        <Link
            to="/VoirCours"
            className="text-[rgb(254,37,51)] hover:text-[rgb(255,22,38)] text-sm font-[Jost] flex items-center gap-1 mb-4"
          >
            ← Retour aux cours
          </Link>
        <div className="mb-8 bg-[rgb(254,37,51)] py-5 px-2 transform  translate-y-9">
          <h1 className="text-3xl font-bold font-[Jost] text-white flex items-center gap-3">
            <FaTrashAlt className="text-white" />
            Supprimer un cours
          </h1>
          <p className="text-white font-[Jost] mt-2">
            Recherchez le cours à supprimer, puis confirmez en retapant son titre.
          </p>
        </div>
        {message && (
          <div
            className={`mb-6 px-4 py-3 rounded-lg font-[Jost] text-sm ${
              message.type === "success"
                ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
            }`}
          >
            {message.text}
          </div>
        )}
        <div className="bg-white dark:bg-[#1e293b] shadow-md p-8 flex flex-col gap-6">
          <div className="relative">
            <label className="block text-sm font-semibold font-[Jost] dark:text-gray-300 text-gray-600 mb-2">
              Titre du cours à supprimer
            </label>
            <div className="relative flex items-center">
              <FaSearch className="absolute left-3 text-gray-400" />
              <input
                type="text"
                value={titreCherche}
                onChange={(e) => {
                  setTitreCherche(e.target.value);
                  setCoursSelectionne(null);
                  setConfirmation("");
                  setMessage(null);
                }}
                placeholder="Ex : Programmation Python"
                className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 
                  bg-gray-50 dark:bg-[#0f172a] dark:text-white font-[Jost] text-sm
                  focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>
            {suggestions.length > 0 && (
              <ul className="absolute z-10 mt-1 w-full bg-white dark:bg-[#1e293b] border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg overflow-hidden">
                {suggestions.map((c, i) => (
                  <li
                    key={i}
                    onClick={() => handleSelectCours(c)}
                    className="px-4 py-3 text-sm font-[Jost] dark:text-gray-200 text-gray-700 
                      hover:bg-red-50 dark:hover:bg-[#0f172a] cursor-pointer flex items-center gap-2"
                  >
                    <FaTrashAlt className="text-red-400 text-xs" />
                    {c.titre}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {(coursSelectionne || coursTrouve) && (
            <div className="border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 rounded-lg p-4 flex gap-4 items-center">
              <img
                src={(coursSelectionne || coursTrouve).image}
                alt=""
                className="w-16 h-16 object-cover rounded-md flex-shrink-0"
              />
              <div>
                <p className="font-bold font-[Manrope] dark:text-white text-[#002935] text-sm">
                  {(coursSelectionne || coursTrouve).titre}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-[Jost] mt-1 line-clamp-2">
                  {(coursSelectionne || coursTrouve).description}
                </p>
              </div>
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold font-[Jost] dark:text-gray-300 text-gray-600 mb-2">
              Confirmation — retapez exactement le titre
            </label>
            <input
              type="text"
              value={confirmation}
              onChange={(e) => {
                setConfirmation(e.target.value);
                setMessage(null);
              }}
              placeholder="Retapez le titre pour confirmer..."
              className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 
                bg-gray-50 dark:bg-[#0f172a] dark:text-white font-[Jost] text-sm
                focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
          <div className="flex items-start gap-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
            <FaExclamationTriangle className="text-yellow-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-yellow-700 dark:text-yellow-300 font-[Jost]">
              Cette action est irréversible. Le cours sera définitivement supprimé de la base de données.
            </p>
          </div>
          <button
            onClick={handleSupprimer}
            disabled={
              loading ||
              !coursSelectionne ||
              confirmation !== coursSelectionne?.titre
            }
            className="w-full py-3 rounded-lg bg-red-500 hover:bg-red-600 disabled:opacity-40 
              disabled:cursor-not-allowed text-white font-bold font-[Manrope] transition-all 
              duration-200 flex items-center justify-center gap-2"
          >
            <FaTrashAlt />
            {loading ? "Suppression en cours..." : "Supprimer le cours"}
          </button>
        </div>
      </div>
    </section>
  );
}