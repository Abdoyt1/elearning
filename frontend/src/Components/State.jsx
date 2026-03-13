import { useEffect, useState, useRef } from "react";
import { FaBook, FaUser, FaTrophy, FaStar } from "react-icons/fa";

export default function StatsSection() {
  const stats = [
    {
      icon: <FaBook className="text-purple-500 text-4xl " />,
      value: 40,
      description: "Cours disponibles",
      s:{
        background:"#ede9fe",
        padding:'15px',
        borderRadius:'10px'      
      },
    },
    {
      icon: <FaUser className="text-green-500 text-4xl" />,
      value: 1500,
      description: "Étudiants actifs",
      s:{
        background:"#d1fae5",
        padding:'15px',
        borderRadius:'10px'      
      }
    },
    {
      icon: <FaTrophy className="text-yellow-500 text-4xl" />,
      value: 3,
      description: "Quiz interactifs",
      s:{
        background:"#fef3c7",
        padding:'15px',
        borderRadius:'10px'      
      }
    },
    {
      icon: <FaStar className="text-pink-500 text-4xl" />,
      value: 98,
      description: "Satisfaction",
      s:{
        background:"#fce7f3",
        padding:'15px',
        borderRadius:'10px'      
      }
    },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const intervals = stats.map((stat, index) => {
      let start = 0;
      const end = stat.value;
      const increment = end < 100 ? 1 : Math.ceil(end / 100);

      return setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(intervals[index]);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = start;
          return updated;
        });
      }, 20);
    });

    return () => intervals.forEach(clearInterval);
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      className="bg py-12"
      style={{ transform: "translateY(915px)" }}
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center rounded-xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <div style={item.s}>{item.icon}</div>
            <h2 className="mt-4 text-3xl font-bold text-gray-800 font-[Manrope]">
              {counts[index]}
              {item.description === "Cours disponibles" && "+"}
              {item.description === "Étudiants actifs" && "+"}
              {item.description === "Quiz interactifs" && "+"}
              {item.description === "Satisfaction" && "%"}
            </h2>
            <p className="mt-2 text-[#65758B] text-[17px] font-[Jost]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}