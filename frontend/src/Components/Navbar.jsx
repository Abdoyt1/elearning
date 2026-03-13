import { Link } from "react-router-dom"
export default function Navbar(){
    return (
        <div>
      <nav className="fixed top-0 left-0 w-full 
        bg-white dark:bg-[#121212]
        flex justify-center items-center gap-[70px] 
        px-[30px] shadow-[5px_0_10px_rgba(0,0,0,0.1)] 
        z-[1000] transition-all duration-300 py-1">

        {/* LOGO */}
        <div className="flex items-center">
          <h2 className="text-[#1a1a1a] dark:text-white text-[1.5rem] font-bold pt-[3px] font-['Josefin_Sans']">
            Code<span className="text-[#4026E1] font-bold">IlM</span>
          </h2>
        </div>
        <ul className="flex gap-[40px] my-[35px] mx-[5px]">
          {[
            { name: "Acceuil", path: "/" },
            { name: "À propos", path: "/About" },
            { name: "Cours +", path: "/VoirCours" },
            { name: "Equipe", path: "/Equipe" },
            { name: "Blog +", path: "/Blog" },
            { name: "PDF", path: "/" },
            { name: "Quiz", path: "/" },
            { name: "Contact", path: "/" },
          ].map((item, index) => (
            <li key={index} className="list-none">
              <Link
                to={item.path}
                className="relative text-[#1a1a1a] dark:text-white text-[16px] font-medium font-['Jost'] 
                transition-all duration-300 hover:text-[#4026E1] 
                after:content-[''] after:absolute after:left-1/2 
                after:-translate-x-1/2 after:-bottom-2
                after:w-2 after:h-2 after:bg-[#4026E1] 
                after:rounded-full after:scale-0 
                after:transition-transform after:duration-300
                hover:after:scale-100"
              >
                {item.name}
              </Link>
            </li>
          ))}

          <li className="flex gap-[25px] items-center list-none">
            <Link to="">
              <i className="fas fa-shopping-cart"></i>
            </Link>
            <Link to="">
              <i className="fas fa-search"></i>
            </Link>
            <Link to="">
              <i className="fas fa-user"></i>
            </Link>
          </li>
        </ul>
       <div className="flex items-center gap-7">
         <Link to='/connect' className="text-[#1a1a1a] font-[Jost] text-[16.5px] dark:text-white font-medium">Connexion</Link>
        <Link
  to="/reset"
  className="
  relative
  w-[130px]
  px-[8px]
  py-[8px]
  text-[17px]
  text-center
  font-medium
  text-white
  font-['Jost']
  rounded-[50px]
  overflow-hidden
  bg-[#4026E1]
  shadow-[0_5px_15px_rgba(0,0,0,0.2)]
  transition-all
  duration-400
  hover:bg-[#462afc]
  before:content-['']
  before:absolute
  before:top-0
  before:left-[-75%]
  before:w-[50%]
  before:h-full
  before:bg-white/30
  before:skew-x-[-25deg]
  before:transition-all
  before:duration-700
  after:content-['']
  after:absolute
  after:inset-0
  after:rounded-[50px]
  after:blur-[20px]
  after:opacity-0
  after:transition-all
  after:duration-400
  after:-z-10
  hover:shadow-[0_10px_25px_rgba(0,0,0,0.3)]
  hover:before:left-[125%]
  hover:after:opacity-60
  "
>
  <span className="relative z-10">
    S'inscrire
  </span>
</Link>
       </div>

      </nav>
        </div>
    )
}