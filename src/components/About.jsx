import { FaTerminal, FaDatabase, FaCogs, FaShieldAlt } from 'react-icons/fa';

const About = () => {
  const pillars = [
    { icon: <FaTerminal />, label: "Development", value: "Python | Java | Go" },
    { icon: <FaDatabase />, label: "Infrastructure", value: "Linux | Docker" },
    { icon: <FaCogs />, label: "Specialization", value: "AI Integration" },
    { icon: <FaShieldAlt />, label: "Standard", value: "Zero-Defect QA" }
  ];

  return (
    <section className="relative mb-32 max-w-6xl mx-auto px-6">
      {/* Decorative Background Accent */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-teal-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="relative group bg-white rounded-[3.5rem] p-10 md:p-20 shadow-[0_20px_50px_rgba(20,184,166,0.05)] border border-teal-50 hover:border-teal-200 transition-all duration-500">
        
        <div className="relative z-10 grid lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT: Narrative Content */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-12 h-[2px] bg-teal-500"></span>
                <h2 className="text-xs font-black uppercase tracking-[0.4em] text-teal-600">
                  System_Overview
                </h2>
              </div>
              <p className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight">
                Engineering <span className="text-teal-500">Scalable</span> & <br />
                <span className="relative">
                  Resilient Backend.
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-teal-100 -z-10"></span>
                </span>
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-lg md:text-xl leading-relaxed text-slate-600 font-medium">
                I am a performance-driven Software Developer specialized in building 
                robust server-side solutions. By bridging <span className="text-teal-600 font-bold">AI integration</span> with 
                polyglot expertise in <span className="text-teal-600 font-bold">Python, Java, and Go</span>, 
                I transform complex requirements into maintainable software ecosystems.
              </p>

              <div className="pt-6 border-l-4 border-teal-500 pl-8">
                <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-2">Core Philosophy</p>
                <p className="text-slate-700 text-lg italic font-medium">
                  "Driven by Linux stability, Agile velocity, and the pursuit of high-availability code."
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Logic Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {pillars.map((pillar, i) => (
              <div 
                key={i} 
                className="group/item flex items-center gap-6 p-6 rounded-3xl bg-teal-50/30 border border-teal-100/50 transition-all duration-300 hover:bg-white hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1"
              >
                <div className="text-2xl text-teal-500 group-hover/item:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-teal-700/60 mb-1">
                    {pillar.label}
                  </p>
                  <p className="text-sm font-bold text-slate-800 tracking-wide">
                    {pillar.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;