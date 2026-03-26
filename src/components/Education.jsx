import { FaGraduationCap, FaBookOpen, FaUniversity } from 'react-icons/fa';

const Education = () => {
  const courses = [
    "Database Systems", 
    "Web Development", 
    "Software Engineering", 
    "Data Structures & Algorithms"
  ];

  return (
    <section className="pb-24 max-w-4xl mx-auto px-4">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Academic Foundation
        </h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-teal-500 to-emerald-500 mt-3 rounded-full"></div>
      </div>

      <div className="relative group">
        {/* Decorative Background Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-[2.5rem] blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
        
        <div className="relative bg-white p-10 md:p-12 rounded-[2.5rem] shadow-sm border border-teal-50 flex flex-col items-center text-center">
          {/* Icon Badge */}
          <div className="mb-8 p-4 bg-teal-50 rounded-3xl text-teal-600">
            <FaGraduationCap size={40} />
          </div>

          {/* Degree Info */}
          <div className="space-y-2 mb-8">
            <h3 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
              Bachelor of Science in Computer Science
            </h3>
            <div className="flex items-center justify-center gap-2 text-teal-600 font-bold text-lg">
              <FaUniversity className="text-teal-400" />
              <span>Mount Kenya University</span>
            </div>
            <p className="text-slate-500 font-medium tracking-wide">
              
            </p>
          </div>

          {/* Coursework Section */}
          <div className="w-full max-w-2xl pt-8 border-t border-slate-50">
            <div className="flex items-center justify-center gap-2 mb-6 text-slate-400 uppercase tracking-[0.2em] text-xs font-black">
              <FaBookOpen size={14} />
              <span>Specialized Coursework</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3">
              {courses.map((course, index) => (
                <span 
                  key={index}
                  className="px-5 py-2 bg-teal-50/30 text-teal-700 text-xs font-bold rounded-xl border border-teal-100/50 hover:bg-teal-50 hover:border-teal-300 transition-all cursor-default"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;