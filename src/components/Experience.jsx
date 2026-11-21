const Experience = () => {
  const experiences = [
    {
      company: "Paza Social",
      role: "Backend Developer",
      period: "Aug 2026 to Present",
      points: [
        "Built the backend for Paza Companion, a WhatsApp community bot, from scratch in Node.js, TypeScript, Express, Prisma, PostgreSQL and Redis, and deployed it on Render.",
        "Designed an LLM conversation engine with intent registration and tool-calling across 11 actions. If the model can't handle a message, it falls back step by step to a general answer, then a fallback reply.",
        "Serialized message processing per user with a keyed queue, so fast replies can't corrupt a conversation session.",
        "Built a multi-tenant business API with three authentication layers (API key, tenant and admin) and Redis-backed rate limiting. It powers the paza.social/companion dashboard."
      ]
    },
    {
      company: "OneDev",
      role: "AI Research & Development Intern",
      period: "Jan 2024 — June 2024",
      points: [
        "Developed and optimized Python and Java-based AI services, focusing on backend interface efficiency.",
        "Designed scalable backend systems to handle complex data processing tasks, ensuring high reliability in production environments.",
        "Implemented software testing using Python and Java testing libraries to validate system stability and model outputs."
      ]
    },
    {
      company: "Codevida",
      role: "Software Developer Intern",
      period: "July 2023 — Dec 2023",
      points: [
        "Implemented and optimized services and interfaces for IAM solutions primarily using Python and C++ on Linux systems.",
        "Created and operated containerized applications with Docker to ensure seamless deployment across environments.",
        "Managed PostgreSQL databases, ensuring data integrity and efficient query performance for large-scale applications.",
        "Maintained adequate test coverage using Pytest to ensure backend solutions remained robust and reliable."
      ]
    }
  ];

  return (
    <section className="mb-24 relative">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Professional Experience
        </h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-teal-500 to-emerald-500 mt-3 rounded-full"></div>
      </div>

      {/* Experience Timeline/Cards */}
      <div className="max-w-4xl mx-auto space-y-10 relative px-4">
        {/* Decorative Vertical Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500/50 via-teal-200/20 to-transparent hidden md:block"></div>

        {experiences.map((exp, index) => (
          <div key={index} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute left-[-5px] md:left-1/2 md:ml-[-6px] top-8 w-3 h-3 rounded-full bg-teal-500 border-4 border-white shadow-[0_0_10px_rgba(20,184,166,0.5)] z-10 hidden md:block"></div>
            
            <div className={`relative bg-white p-8 rounded-3xl border border-teal-50 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/5 hover:border-teal-200 ${index % 2 === 0 ? 'md:mr-[50%] md:pr-12' : 'md:ml-[50%] md:pl-12'}`}>
              <div className="flex flex-col mb-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600 mb-1">
                  {exp.period}
                </span>
                <h3 className="text-2xl font-black text-slate-800 leading-tight">
                  {exp.role}
                </h3>
                <span className="text-lg font-semibold text-teal-500 mt-1">
                  @{exp.company}
                </span>
              </div>

              <ul className="space-y-4">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 leading-relaxed group/item">
                    <div className="mt-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-400 group-hover/item:scale-150 transition-transform duration-300"></div>
                    </div>
                    <span className="text-[15px] font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;