import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <div>
      <Navbar/>
    <header className="relative">
      <img
        src="ImageHeader.png"
        alt=""
        className="absolute top-[97px] w-[100%] w-full max-h-[815px] object-cover saturate-[1.2]"
      />
      <div className="absolute top-[53%] left-[30%] translate-x-[-47.5%] translate-y-[100%] z-10 p-[20px] max-w-[800px]">
        <h2 className="text-[3.4rem] font-medium text-white mb-[20px] font-['Jost']">
          Accélérez votre réussite avec une formation intelligente
        </h2>
        <h3 className="text-[1.2rem] text-white mb-[15px] font-['Jost']">
          Inscrivez-vous pour acquérir des compétences prêtes à l'emploi auprès d'institutions de renommée mondiale.
        </h3>
        
        <Link
          to="/GetStarted"
          className="inline-block px-[40px] py-[13px] text-[18px] font-semibold
          text-white font-['Jost'] rounded-[50px]
          bg-[#4026E1] shadow-[0_5px_15px_rgba(0,0,0,0.3)]
          transition-all duration-500
          hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)]
          hover:bg-white hover:text-[#4026E1] w-120"
        >
          Commencer Gratuitement
        </Link>
      </div>

    </header>
    </div>
  );
}