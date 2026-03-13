import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaBookOpen, FaClock, FaUsers, FaStar, FaArrowLeft, FaEdit } from "react-icons/fa";
import axios from "axios";

export default function ModifierCours() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    titre: "", 
    description: "", 
    lecons: "",
    duree: "",
     rating: "",
      participants: "", image: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/cours")
      .then((res) => {
        const cours = res.data.find((c) => String(c.id) === String(id));
        if (cours) {
          setForm({
            titre: cours.titre || "",
            description: cours.description || "",
            lecons: cours.lecons ?? "",
            duree: cours.duree ?? "",
            rating: cours.rating ?? "",
            participants: cours.participants ?? "",
            image: cours.image || "",
          });
        } else {
          setErrors({ global: "Cours introuvable." });
        }
      })
      .catch(() => setErrors({ global: "Impossible de charger le cours." }))
      .finally(() => setFetching(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.titre.trim()) e.titre = "Le titre est requis";
    if (!form.description.trim()) e.description = "La description est requise";
    if (!form.lecons || isNaN(form.lecons) || Number(form.lecons) <= 0) e.lecons = "Nombre invalide";
    if (!form.duree || isNaN(form.duree) || Number(form.duree) <= 0) e.duree = "Durée invalide";
    if (!form.rating || isNaN(form.rating) || Number(form.rating) < 0 || Number(form.rating) > 5)
      e.rating = "Rating entre 0 et 5";
    if (!form.participants || isNaN(form.participants) || Number(form.participants) < 0)
      e.participants = "Nombre invalide";
    return e;
  };

  const handleSubmit = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setLoading(true);
    try {
      await axios.put(`http://localhost:5000/cours/${id}`, {
        ...form,
        lecons: Number(form.lecons), duree: Number(form.duree),
        rating: Number(form.rating), participants: Number(form.participants),
      });
      setSuccess(true);
      setTimeout(() => navigate("/VoirCours"), 1800);
    } catch {
      setErrors({ global: "Erreur lors de la modification. Vérifiez le serveur." });
      setLoading(false);
    }
  };

  const fields = [
    { name: "titre", label: "Titre du cours", type: "text", placeholder: "Ex: Développement React Complet", icon: <FaBookOpen className="text-[rgb(239,182,48)]" /> },
    { name: "description", label: "Description", type: "textarea", placeholder: "Décrivez le contenu et les objectifs..." },
    { name: "lecons", label: "Nombre de leçons", type: "number", placeholder: "Ex: 24", icon: <FaBookOpen className="text-[rgb(239,182,48)]"/>},
    { name: "duree", label: "Durée (heures)", type: "number", placeholder: "Ex: 12", icon: <FaClock className="text-[rgb(239,182,48)]"/>},
    { name: "rating", label: "Rating (0 – 5)", type: "number", placeholder: "Ex: 4.9", icon: <FaStar className="text-[rgb(239,182,48)]"/>, step: "0.1"},
    { name: "participants", label: "Nombre de participants", type: "number", placeholder: "Ex: 850", icon: <FaUsers className="text-[rgb(239,182,48)]" /> },
    { name: "image", label: "Nom de l'image (optionnel)", type: "text", placeholder: "Ex: react.jpg" },
  ];

  const inputClass = (name) =>
    `w-full py-3 rounded-xl border font-[Jost] text-sm bg-gray-50 dark:bg-[#0f172a] dark:text-white placeholder-gray-400 outline-none transition-all ${
      errors[name]
        ? "border-red-400 focus:ring-2 focus:ring-red-100"
        : "border-gray-200 dark:border-gray-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900"
    }`;

  if (fetching) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0f172a]">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-emerald-500" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
          <p className="text-gray-500 dark:text-gray-400 font-[Jost] text-sm">Chargement du cours...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-16 bg-gray-50 dark:bg-[#0f172a] transition-all duration-300">
      <div className="max-w-2xl mx-auto px-6">
        <Link to="/VoirCours" className="inline-flex items-center gap-2 text-[rgb(239,182,48)] hover:text-emerald-700 font-[Jost] text-sm mb-10 transition-colors">
          <FaArrowLeft /> Retour aux cours
        </Link>

        <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-[rgb(239,182,48)] to-emerald-400 px-8 py-6 flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <FaEdit className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white font-[Manrope]">Modifier le cours</h1>
              <p className="text-gray-100 text-sm font-[Jost]">Modifiez les informations du cours sélectionné</p>
            </div>
          </div>

          {/* Body */}
          <div className="px-8 py-8 space-y-5">
            {errors.global && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-600 dark:text-red-400 rounded-lg px-4 py-3 text-sm font-[Jost]">
                {errors.global}
              </div>
            )}
            {success && (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 text-green-600 rounded-lg px-4 py-3 text-sm font-[Jost]">
                ✓ Cours modifié avec succès ! Redirection...
              </div>
            )}

            {fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5 font-[Jost]">
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name} value={form[field.name]} onChange={handleChange}
                    placeholder={field.placeholder} rows={3}
                    className={`${inputClass(field.name)} px-4 resize-none`}
                  />
                ) : (
                  <div className="relative">
                    {field.icon && (
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm pointer-events-none">
                        {field.icon}
                      </span>
                    )}
                    <input
                      type={field.type} name={field.name} value={form[field.name]}
                      onChange={handleChange} placeholder={field.placeholder}
                      step={field.step} min={field.type === "number" ? "0" : undefined}
                      className={`${inputClass(field.name)} ${field.icon ? "pl-10 pr-4" : "px-4"}`}
                    />
                  </div>
                )}
                {errors[field.name] && (
                  <p className="mt-1 text-xs text-red-500 font-[Jost]">{errors[field.name]}</p>
                )}
              </div>
            ))}

            <div className="flex gap-3 pt-2">
              <Link to="/" className="flex-1 text-center py-3 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-[Jost] text-sm font-semibold hover:bg-gray-100 dark:hover:bg-[#0f172a] transition-all">
                Annuler
              </Link>
              <button
                onClick={handleSubmit} disabled={loading || success}
                className="flex-1 py-3 rounded-xl bg-[rgb(239,182,48)] hover:bg-[rgb(254,186,25)] disabled:opacity-60 disabled:cursor-not-allowed text-white font-[Jost] text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-md"
              >
                {loading ? (
                  <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg> Modification...</>
                ) : (
                  <><FaEdit /> Enregistrer les modifications</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}