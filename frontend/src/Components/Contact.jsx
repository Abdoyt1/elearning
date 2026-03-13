import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",

  });

  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Vérifier que tous les champs sont remplis
    if (
      formData.nom &&
      formData.email &&
      formData.telephone &&
      formData.sujet
    ) {
      setShowModal(true);
      setFormData({
        nom: "",
        email: "",
        telephone: "",
        sujet: "",
      });
    } else {
      alert("Veuillez remplir tous les champs.");
    }
  };

  return (
    <section>
      <img src="ImageContact.jpg" className="saturate-[1.1]" alt="" />
      <div className="bg-white p-8 shadow-lg w-[450px] relative top-[-580px] left-[850px]">
        <h2 className="text-3xl font-bold mb-6 text-center font-[Jost]">
          Contactez-nous
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-[Jost]">
          <input
            type="text"
            name="nom"
            placeholder="Nom complet"
            value={formData.nom}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="tel"
            name="telephone"
            placeholder="Téléphone"
            value={formData.telephone}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <select
            name="sujet"
            value={formData.sujet}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Choisir un sujet</option>
            <option value="Support technique">Support technique</option>
            <option value="Information">Information</option>
            <option value="Inscription">Inscription</option>
            <option value="Autre">Autre</option>
          </select>
          <textarea name="" id="" placeholder="Ecrire votre sujet" className="border p-3 rounded-lg"></textarea>
          <button
            type="submit"
            className="bg-[#4026E1] text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Envoyer
          </button>
        </form>

        {/* Modal */}
        {showModal && (
          <div className="absolute inset-0 bg-white flex flex-col items-center justify-center rounded-2xl shadow-lg p-6 text-center">
            
            {/* Croix X */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl"
            >
              ✖
            </button>

            {/* Icône ✔ */}
            <div className="text-green-500 text-5xl mb-4">✔</div>

            <h3 className="text-2xl font-bold mb-2">Merci</h3>

            <p className="text-gray-600 mb-6">
              Nous allons vous contacter très prochainement.
            </p>

            <button
              onClick={() => setShowModal(false)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              OK
            </button>
          </div>
        )}
      </div>
    </section>
  );
}