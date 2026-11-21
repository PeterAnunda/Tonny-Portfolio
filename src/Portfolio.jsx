import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';

const Portfolio = () => {
  return (
    /* 1. bg-slate-50: A very clean, professional off-white.
      2. selection:bg-teal-500: Changes the text highlight color to match your brand.
    */
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 font-sans selection:bg-teal-500 selection:text-white">
      
      {/* Header handles its own dark teal background */}
      <Header />
      
      <main className="max-w-7xl mx-auto py-20 px-6 space-y-24">
        {/* Each section is now wrapped in a container to ensure 
          consistent vertical rhythm and spacing.
        */}
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
      </main>

      {/* Footer updated to a softer Slate to keep the focus on the content */}
      <footer className="bg-white border-t border-teal-50 py-12 text-center">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-4">
          <div className="h-px w-12 bg-teal-200"></div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.3em]">
            &copy;  Tonny Anunda
          </p>
          <p className="text-slate-300 text-[10px] font-medium">
            Backend Engineer | Open Source Contributor | Tech Enthusiast  
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;