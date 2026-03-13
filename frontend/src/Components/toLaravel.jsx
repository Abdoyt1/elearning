import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { FaClock, FaStar, FaUsers } from "react-icons/fa";
export default function ToLaravel(){
    return (
        <div>
            <Navbar/>
            <div className="mt-[150px] px-[55px] py-[30px]">
                <Link to='/VoirCours' className="font-[Jost] text-[18px]">Retour au cours</Link>
                <div className="flex gap-3 mt-5">
                    <button className="border p-2 rounded-full text-[#4026E1] bg-[#ede9fe] w-[140px] text-center">Programmation</button>
                    <button className="border p-2 rounded-full text-[#1a1a1a] bg-[rgb(235,233,233)] w-[140px] text-center">21 lecons</button>
                </div>
                <h1 className="mt-8 font-[Jost] text-4xl font-semibold">Développement Laravel Complet</h1>
                <p className="font-[Jost] text-[2xl] mt-4 text-[rgb(71 85 105 / var(--tw-text-opacity, 1))]">Maitrizez Laravel pour devenir développeur web professionnel.</p>
                <div className="mt-5 font-[Jost] ml-[10px]">
                    <div className="flex items-center gap-3">
                        <div className="w-[50px] h-[47px] saturate-[1.4] border rounded-[50%]"><img src="prof1.png" className="w-[100%] h-[100%] rounded-[50%]" alt="" /></div>
                        <div className="flex flex-col justify-center">
                            <h3 className="text-[16px]">Mohamed D.</h3>
                            <h4 className="text-[14px]">Instructeur</h4>
                        </div>
                        <div className="flex px-8 gap-2 items-center">
                            <FaStar className="text-yellow-500"/>
                            <h4 className="font-[Jost] mt-1">4.9</h4>
                        </div>
                        <div className="flex px-8 gap-2 items-center">
                            <FaUsers className="text-[rgb(40,40,40)]"/>
                            <h4 className="font-[Jost] mt-1">810 Etudiants</h4>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-[rgb(245,240,240)] p-[50px]">
                <div>
                    <div className="ml-[5%]">
                        <iframe width="800" height="450" src="https://www.youtube.com/embed/bXjRQM_VK_I?si=uNbvzsHREt87-n4b" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen ></iframe>
                        <div className="relative bg-white w-[800px]  py-8 px-3">
                            <h1 className="text-2xl font-[Jost] font-semibold">Introduction And What You Need To Learn</h1>
                            <div className="flex items-center gap-2 mt-5">
                                <FaClock />
                                <h3 className="font-[Jost] font-semibold">11:53</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}