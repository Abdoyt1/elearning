import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#4026E1] text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4 font-[Jost]">
            CodeIlm
          </h2>
          <p className="text-sm leading-6 font-[Jost]">
            Plateforme e-learning dédiée à l’apprentissage de la programmation.
            Apprenez à coder facilement avec des cours interactifs et modernes.
          </p>
        </div>

        {/* Liens rapides */}
        <div>
          <h3 className="text-white font-semibold mb-4 font-[Jost]">
            Liens rapides
          </h3>
          <ul className="space-y-2 text-sm font-[Jost]">
            <li><a href="#" className="hover:text-white transition">Accueil</a></li>
            <li><a href="#" className="hover:text-white transition">Cours</a></li>
            <li><a href="#" className="hover:text-white transition">À propos</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Informations */}
        <div>
          <h3 className="text-white font-semibold mb-4 font-[Jost]">
            Informations
          </h3>
          <ul className="space-y-2 text-sm font-[Jost]">
            <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition">Politique de confidentialité</a></li>
            <li><a href="#" className="hover:text-white transition">Conditions d’utilisation</a></li>
            <li><a href="#" className="hover:text-white transition">Support</a></li>
          </ul>
        </div>

        {/* Réseaux sociaux */}
        <div>
          <h3 className="text-white font-semibold mb-4 font-[Jost]">
            Suivez-nous
          </h3>
          <div className="flex gap-4 text-xl font-[Jost]">
            <Link><i class="fa-brands fa-youtube border p-2 rounded-[50%]"></i></Link>
            <Link><i class="fa-brands fa-facebook border p-2 rounded-[50%]"></i></Link> 
            <Link><i class="fa-brands fa-linkedin border p-2 rounded-[50%]"></i></Link>
            <Link><i class="fa-brands fa-github border p-2 rounded-[50%]"></i></Link>
            <Link><i class="fa-brands fa-instagram border p-2 rounded-[50%]"></i></Link> 
          </div>

          <p className="mt-6 text-sm font-[Jost]">
            Email : contact@codeilm.com  
            <br />
            Téléphone : +212 6 00 00 00 00
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white mt-12 pt-6 text-center text-sm text-white font-[Jost]">
        © {new Date().getFullYear()} CodeIlm. Tous droits réservés.
      </div>
    </footer>
  );
}