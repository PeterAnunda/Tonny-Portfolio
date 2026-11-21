import { FaTerminal, FaServer, FaTools, FaMicrochip } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <FaTerminal />,
      items: ["Python (Advanced)", "TypeScript", "Java", "Go (Golang)", "SQL", "C++", "JavaScript"]
    },
    {
      title: "Backend & DevOps",
      icon: <FaServer />,
      items: ["Node.js / Express", "Docker", "Linux (Debian/Ubuntu)", "PostgreSQL", "Redis", "Prisma ORM", "LDAP / Samba", "Cloud Integration"]
    },
    {
      title: "Frameworks & Testing",
      icon: <FaTools />,
      items: ["FastAPI", "Spring Boot", "Pytest", "Playwright", "Flutter", "Firebase"]
    },
    {
      title: "Core Architecture",
      icon: <FaMicrochip />,
      items: ["Hexagonal / CQRS", "Agile Methodology", "RESTful APIs", "LLM integration (OpenRouter)", "Advanced DSA"]
    }
  ];

  return (
    <section className="mb-32 px-6">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-teal-600 mb-3">
          Expertise_Inventory
        </h2>
        <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
          Technical <span className="text-teal-500">Arsenal.</span>
        </h3>
        <div className="h-1.5 w-20 bg-teal-100 mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {skillCategories.map((category, index) => (
          <div 
            key={index} 
            className="group relative bg-white p-8 rounded-[2.5rem] border border-teal-50 shadow-[0_10px_30px_rgba(20,184,166,0.03)] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-500/10 hover:border-teal-200"
          >
            {/* Icon Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-teal-50 text-teal-600 rounded-2xl group-hover:bg-teal-500 group-hover:text-white transition-all duration-300 shadow-sm">
                <span className="text-xl">{category.icon}</span>
              </div>
              <h3 className="font-black text-slate-800 tracking-tight text-lg leading-tight">
                {category.title}
              </h3>
            </div>

            {/* Skills Tags - Premium Clean Style */}
            <div className="flex flex-wrap gap-2">
              {category.items.map((item, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1.5 bg-white text-slate-600 text-[12px] font-bold rounded-xl border border-teal-50 group-hover:border-teal-100 group-hover:text-teal-700 group-hover:bg-teal-50/30 transition-all cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Subtle Decorative Accent */}
            <div className="absolute top-6 right-8 w-1 h-1 bg-teal-200 rounded-full group-hover:scale-[3] group-hover:bg-teal-500 transition-all duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;