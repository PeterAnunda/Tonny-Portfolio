import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaCodeBranch, FaShieldAlt } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="relative min-h-screen flex items-center justify-center py-20 bg-[#000505] text-white overflow-hidden font-mono">
      {/* 1. ARCHITECTURAL BACKGROUND: Deep Grid & Radial Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#0a1a1a_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_70%,transparent_100%)] opacity-40"></div>
        <div className="absolute top-0 left-1/4 w-[800px] h-[500px] bg-teal-500/5 rounded-full blur-[160px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* 2. IDENTITY ENGINE: Command Line Style */}
        <div className="lg:col-span-7 space-y-10">
          <img
            src={`${process.env.PUBLIC_URL}/tonny.jpg`}
            alt="Tonny Anunda"
            width="96"
            height="96"
            className="lg:hidden block mx-auto w-24 h-24 rounded-full object-cover ring-2 ring-teal-500/50 ring-offset-4 ring-offset-[#000505]"
          />
          <div className="inline-flex items-center gap-4 px-5 py-2 rounded-lg bg-teal-950/20 border border-teal-500/10 backdrop-blur-xl">
            <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-400/80">Status: System_Online</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.85] text-white">
              TONNY<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-500">
                ANUNDA
              </span>
            </h1>
            <div className="flex items-center gap-4 text-slate-500">
              <FaCodeBranch className="text-teal-500" />
              <p className="min-w-0 text-xl md:text-2xl font-light tracking-wide italic">
                Architecting <span className="text-white font-medium not-italic">Robust Backend Ecosystems</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-4">
            <a 
              href="https://github.com/PeterAnunda" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-teal-500 text-black px-10 py-5 rounded-2xl font-black transition-all hover:bg-teal-400 hover:-translate-y-1 shadow-[0_20px_40px_-15px_rgba(20,184,166,0.4)]"
            >
              <FaGithub size={24} />
              <span className="text-lg tracking-tight">Access_Source</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/tonny-anunda/" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-black transition-all hover:bg-white/10 hover:border-teal-500/30"
            >
              <FaLinkedin size={24} className="text-teal-500" />
              <span className="text-lg tracking-tight">Network_Link</span>
            </a>
          </div>
        </div>

        {/* 3. SYSTEM STATUS CARD: Glassmorphic Sidebar */}
        <div className="lg:col-span-5">
          <div className="relative p-[1px] rounded-[3rem] bg-gradient-to-b from-teal-500/20 to-transparent">
            <div className="bg-[#000a0a]/90 backdrop-blur-3xl rounded-[2.9rem] p-7 md:p-14 shadow-3xl">
              
              <div className="hidden lg:flex items-center gap-6 mb-12">
                <img
                  src={`${process.env.PUBLIC_URL}/tonny.jpg`}
                  alt="Tonny Anunda"
                  width="112"
                  height="112"
                  className="w-28 h-28 rounded-full object-cover ring-2 ring-teal-500/50 ring-offset-4 ring-offset-[#000a0a]"
                />
                <div>
                  <p className="text-xl font-black text-white">Tonny Anunda</p>
                  <p className="text-sm text-teal-400/80">Backend Engineer</p>
                </div>
              </div>

              <div className="flex items-center justify-between mb-12">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-teal-500">Node_Registry</h3>
                <FaShieldAlt className="text-teal-900 text-xl" />
              </div>

              <div className="space-y-10">
                {[
                  { icon: <FaMapMarkerAlt />, label: "Geolocation", value: "Thika, Nairobi" },
                  { icon: <FaPhoneAlt />, label: "PSTN_Gateway", value: "0701268357" },
                  { icon: <FaEnvelope />, label: "SMTP_Relay", value: "tonny.p.anunda@gmail.com", isLink: true }
                ].map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-2">{item.label}</p>
                    <div className="flex items-center gap-5 text-slate-300 group-hover:text-teal-400 transition-all duration-300">
                      <div className="p-3 bg-teal-950/30 rounded-xl border border-teal-500/10 group-hover:border-teal-500/40">
                        {item.icon}
                      </div>
                      {item.isLink ? (
                        <a href={`mailto:${item.value}`} className="min-w-0 text-sm sm:text-lg font-bold break-all">{item.value}</a>
                      ) : (
                        <span className="text-lg font-bold">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-14 pt-8 border-t border-teal-900/20">
                <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 text-[10px] font-black uppercase tracking-widest text-teal-900">
                  <span>Connection: Secure</span>
                  <span>Encryption: AES-256</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;