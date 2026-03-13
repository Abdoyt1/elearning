import { useDispatch, useSelector } from "react-redux";
import { setSearch, setCategory, setLevel } from "../Slice/coursSlice";
import coursesSlice from "../Slice/coursSlice";
import { Link } from "react-router-dom";
export default function VoirCours() {
  const dispatch = useDispatch();
  const { courses, search, category, level } = useSelector(
    (state) => state.courses
  );

  const filteredCourses = courses.filter((course) => {
    return (
      course.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "Tous" || course.category === category) &&
      (level === "Tous" || course.level === level)
    );
  });

  return (
    <section className="bg-gray-50 py-16 px-6 md:px-16 mt-[95px]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">
          Explorez nos Cours
        </h2>
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <input
            type="text"
            placeholder="Rechercher des cours..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />

          <select
            className="px-4 py-3 rounded-xl border border-gray-300"
            onChange={(e) => dispatch(setCategory(e.target.value))}
          >
            <option value="Tous">Toutes les catégories</option>
  <option value="Python">Python</option>
  <option value="JavaScript">JavaScript</option>
  <option value="React">React</option>
  <option value="Frontend">Frontend</option>
  <option value="Database">Database</option>
  <option value="Mobile">Mobile</option>
  <option value="Computer Science">Computer Science</option>
  <option value="Outils">Outils</option>
          </select>

          <select
            className="px-4 py-3 rounded-xl border border-gray-300"
            onChange={(e) => dispatch(setLevel(e.target.value))}
          >
            <option>Tous</option>
            <option>Débutant</option>
            <option>Intermédiaire</option>
            <option>Avancé</option>
          </select>
        </div>
       <Link>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-56 w-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-green-500 text-white text-sm px-3 py-1 rounded-full">
                  {course.level}
                </span>
                <span className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow text-sm font-semibold">
                  {course.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center text-gray-500 text-sm mb-3 gap-4">
                  <span>⏱ {course.duration}</span>
                  <span>📘 {course.lessons}</span>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {course.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4">
                  {course.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-yellow-500 font-semibold">
                    ⭐ {course.rating}
                    <span className="text-gray-500 text-sm">
                      ({course.students})
                    </span>
                  </div>

                  <button className="bg-purple-600 text-white px-5 py-2 rounded-full hover:bg-purple-700 transition">
                    S'inscrire
                  </button>
                </div>

                <hr className="my-3" />

                <p className="text-sm">
                  Instructeur:{" "}
                  <span className="font-medium">
                    {course.instructor}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
       </Link>
      </div>
    </section>
  );
}