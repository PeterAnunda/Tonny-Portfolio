import { FaCode, FaExternalLinkAlt, FaRocket, FaWhatsapp } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "Paza Companion",
      description: "WhatsApp-first community assistant that lets users browse and join activities, post requests, take surveys and redeem incentives in plain conversation. An LLM tool-calling layer routes free-text messages to the right action. It also defers onboarding until it's needed and replays the user's original request afterwards.",
      tech: ["TypeScript", "Node.js", "Prisma", "Redis", "LLM tool-calling"],
      icon: <FaWhatsapp className="text-teal-500" />,
      link: "https://paza.social/companion"
    },
    {
      title: "Green Sprout",
      description: "Platform that connects children's homes with donors and prospective adoptive parents. Role-based workspaces for home admins, social workers and parents cover funding goals, donations, adoption casework with eligibility checks, encrypted document storage and secure case messaging.",
      tech: ["PHP", "PostgreSQL", "Full-text search", "Docker"],
      icon: <FaRocket className="text-teal-500" />,
      link: "https://green-sprout.onrender.com"
    },
    {
      title: "Shiriki",
      description: "App for lending, borrowing and giving things away between neighbours, on Android and the web. Nearby items are found with geohash range queries, filtered by true distance and sorted closest first, while only an approximate location (about 1 km) is ever stored. CI tests the app and its Firestore security rules on every push.",
      tech: ["Flutter", "Firebase", "Firestore", "Geohashing"],
      icon: <FaCode className="text-teal-500" />,
      link: "https://sharewithus.web.app"
    }
  ];

  return (
    <section className="mb-24 px-4">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Featured Engineering Projects
        </h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-teal-500 to-emerald-500 mt-3 rounded-full"></div>
        <p className="mt-4 text-slate-500 max-w-xl">
          Scalable solutions built with a focus on performance, system architecture, and real-world impact.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="group relative bg-white border border-teal-50 p-1 rounded-[2rem] transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/10"
          >
            {/* Inner Content Card */}
            <div className="bg-white p-8 rounded-[1.8rem] h-full flex flex-col justify-between">
              <div>
                {/* Project Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-teal-50 rounded-2xl group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                    {project.icon}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="text-slate-300 hover:text-teal-500 transition-colors"
                    >
                      <FaExternalLinkAlt size={18} />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl font-black text-slate-800 mb-4 group-hover:text-teal-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed mb-8 font-medium">
                  {project.description}
                </p>
              </div>

              {/* Technology Badges */}
              <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-50">
                {project.tech.map((t) => (
                  <span 
                    key={t} 
                    className="px-4 py-1.5 bg-teal-50/50 text-teal-700 text-[11px] font-bold uppercase tracking-wider rounded-lg border border-teal-100 group-hover:border-teal-300 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;