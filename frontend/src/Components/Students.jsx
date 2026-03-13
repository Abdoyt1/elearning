export default function Students() {
  const students = [
    {
      name: "Ahmed B.",
      role: "Développeur Frontend",
      message:
        "Grâce à CodeIlm, j’ai appris React et décroché mon premier stage en développement web. Les cours sont clairs et très pratiques.",
      image: "membre1.jpeg",
    },
    {
      name: "Khalid M.",
      role: "Étudiante en Informatique",
      message:
        "La plateforme est intuitive et les exercices interactifs m'ont vraiment aidée à progresser rapidement.",
      image: "/membre2.jpeg",
    },
    {
      name: "Youssef K.",
      role: "Full Stack Developer",
      message:
        "Les projets pratiques et la pédagogie sont excellents. Je recommande CodeIlm à tous ceux qui veulent apprendre à coder.",
      image: "/membre3.jpeg",
    },
  ];

  return (
    <section className="bg-gray-50 py-20 mt-[-547px]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        {/* Titre */}
        <h2 className="text-5xl font-bold text-gray-800 mb-4 font-[Jost]">
          Ce que disent nos étudiants
        </h2>
        <p className="text-gray-500 mb-12 font-[Jost]">
          Découvrez les témoignages de ceux qui ont appris avec nous.
        </p>

        {/* Cartes */}
        <div className="grid md:grid-cols-3 gap-8">
          {students.map((student, index) => (
            <div
              key={index}
              className="bg-white pb-3 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
            >
              <div className="flex justify-center mb-4">
                <img
                  src={student.image}
                  alt={student.name}
                  className="w-[100%] h-[350px] object-cover"
                />
              </div>

              <p className="text-gray-600 italic mb-6">
                “{student.message}”
              </p>

              <h3 className="font-semibold text-lg text-gray-800">
                {student.name}
              </h3>
              <span className="text-blue-600 text-sm">
                {student.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}