import { FaLinkedin, FaYoutube, FaGithub, FaEnvelope } from "react-icons/fa";

const teamMembers = [
  {
    id: 1,
    name: "Marie Dupont",
    role: "Developpeur BackEnd",
    experience: "12 ans d'expérience",
    image: "membre1.jpeg",
    linkedin: "#",
    youtube: "#",
    github: "#",
    email: "mailto:marie@email.com",
  },
  {
    id: 2,
    name: "Jean Martin",
    role: "Cloud & DevOps",
    experience: "10 ans d'expérience",
    image: "membre2.jpeg",
    linkedin: "#",
    youtube: "#",
    github: "#",
    email: "mailto:jean@email.com",
  },
  {
    id: 2,
    name: "Jean Martin",
    role: "Ai & Machine Learning",
    experience: "10 ans d'expérience",
    image: "membre3.jpeg",
    linkedin: "#",
    youtube: "#",
    github: "#",
    email: "mailto:jean@email.com",
  },
  {
    id: 2,
    name: "Jean Martin",
    role: "Développeuse Fullstack",
    experience: "9 ans d'expérience",
    image: "membre4.jpeg",
    linkedin: "#",
    youtube: "#",
    github: "#",
    email: "mailto:jean@email.com",
  },
];

export default function Equipe() {
  return (
    <section className="bg-[#F9F8FF] py-20 px-6 md:px-16 mt-[80px]">
      <div className="max-w-7xl mx-auto">
        <p className="text-[20px] font-semibold font-[Jost] text-[#4026E1] text-center mb-5 uppercase tracking-widest">Consultez votre expert préféré</p>
        <h2 className="text-5xl font-bold font-[Jost] text-[#002935] text-center mb-16">
          Formation personnalisée
        </h2>

        <div className="flex items-center justify-between  gap-2">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="relative group w-[350px] h-[450px] overflow-hidden shadow-lg"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-[380px] object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div
                className="
                  absolute inset-0 bg-black/80
                  flex flex-col justify-end
                  translate-y-full
                  group-hover:translate-y-0
                  transition-transform duration-500
                  p-6
                "
              >
                <h3 className="text-white text-xl font-semibold">
                  {member.name}
                </h3>

                <p className="text-purple-400 mb-1">
                  {member.role}
                </p>

                <p className="text-gray-300 text-sm mb-4">
                  {member.experience}
                </p>
                <div className="flex gap-5 text-white text-xl mb-4">
                  <a
                    href={member.linkedin}
                    className="hover:text-blue-500 transition"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href={member.youtube}
                    className="hover:text-red-500 transition"
                  >
                    <FaYoutube />
                  </a>
                  <a
                    href={member.github}
                    className="hover:text-gray-400 transition"
                  >
                    <FaGithub />
                  </a>
                </div>

                <a
                  href={member.email}
                  className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-[#4026E1] text-white py-2 rounded-xl transition duration-300"
                >
                  <FaEnvelope />
                  Contacter
                </a>
              </div>

              <div className="absolute bottom-0 left-0 right-0 bg-white p-4 text-center group-hover:opacity-0 transition duration-300">
                <h3 className="font-semibold text-lg">
                  {member.name}
                </h3>
                <p className="text-gray-500 text-sm">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}