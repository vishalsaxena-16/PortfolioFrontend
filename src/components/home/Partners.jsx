import React from "react";

export default function Partner() {
  const logos = [
    "/website/website-9.png",
    "/website/website-10.png",
    "/website/website-11.png",
    "/website/website-12.png",
    "/website/website-13.png",
    "/website/website-14.png",
    "/website/website-15.png",
    "/website/website-16.png",
    "/website/website-17.png",
    "/website/website-18.png",
  ];

  return (
    <div className="relative py-8 lg:py-10 overflow-hidden bg-linear-to-r from-gray-400 via-blue-200 to-gray-100">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-linear-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-orb-float-1"></div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-linear-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-3xl animate-orb-float-2"></div>
        <div className="absolute top-1/2 left-1/4 w-60 h-60 bg-linear-to-r from-green-400/10 to-emerald-400/10 rounded-full blur-3xl animate-orb-float-3"></div>
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_49%,rgba(120,119,198,0.1)_50%,transparent_51%)] bg-size[50px_50px] animate-grid-move"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-black mb-4">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-slate-800 via-blue-600 to-blue-300">
              Proudly Associated With
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-white max-w-2xl mx-auto leading-relaxed">
            Collaborating with industry leaders and innovative partners to deliver exceptional solutions
          </p>
        </div>
        {/* Enhanced Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 lg:gap-8">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Animated Background Effect */}
              <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl group-hover:scale-105"></div>

              {/* Main Card */}
              <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl p-6 h-32 flex items-center justify-center border border-white/60 shadow-lg shadow-slate-500/10 group-hover:shadow-2xl group-hover:shadow-purple-500/20 transition-all duration-500 group-hover:scale-105 group-hover:border-white/80 overflow-hidden">

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0.5 rounded-2xl bg-white/80 backdrop-blur-xl"></div>
                </div>

                {/* Logo Container */}
                <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-500">
                  <img
                    src={logo}
                    alt={`Partner ${index + 1}`}
                    className="w-40 h-40 object-contain filter group-hover:brightness-110 transition-all duration-300"
                  />
                </div>

                {/* Hover Shine Effect */}
                <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                {/* Floating Particles */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 bg-linear-to-r from-purple-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-float-particle"
                      style={{
                        left: `${20 + i * 30}%`,
                        top: `${20 + i * 20}%`,
                        animationDelay: `${i * 0.3}s`
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Pulse Animation on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-20 group-hover:animate-ping-slow transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8">
          <div className="relative inline-flex items-center gap-3 bg-white/80 backdrop-blur-xl rounded-2xl px-6 py-4 shadow-lg shadow-slate-500/10 border border-white/60 overflow-hidden">

            {/* Moving Gradient Background */}
            <div className="absolute inset-0 bg-linear-to-r from-purple-500/10 via-blue-500/10 to-cyan-500/10 animate-move-gradient rounded-2xl"></div>

            <div className="relative z-10 flex items-center gap-3">
              <div className="w-2 h-2 bg-linear-to-r from-green-500 to-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-slate-700 font-medium">Trusted by 1000+ companies worldwide</span>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes orb-float-1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes orb-float-2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(-25px, 15px) scale(1.05); }
          66% { transform: translate(20px, -15px) scale(0.95); }
        }
        @keyframes orb-float-3 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(15px, 25px) scale(1.1); }
          66% { transform: translate(-15px, -20px) scale(0.9); }
        }
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        @keyframes float-particle {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0; }
          50% { transform: translateY(-15px) rotate(180deg); opacity: 1; }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
        .animate-orb-float-1 { animation: orb-float-1 20s infinite ease-in-out; }
        .animate-orb-float-2 { animation: orb-float-2 25s infinite ease-in-out; }
        .animate-orb-float-3 { animation: orb-float-3 18s infinite ease-in-out; }
        .animate-grid-move { animation: grid-move 25s infinite linear; }
        .animate-float-particle { animation: float-particle 2s infinite ease-in-out; }
        .animate-ping-slow { animation: ping-slow 2s infinite ease-out; }
        
         @keyframes move-gradient {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }

  .animate-move-gradient {
    background: linear-gradient(
      90deg,
      rgba(168, 85, 247, 0.1) 0%,
      rgba(59, 130, 246, 0.1) 25%,
      rgba(6, 182, 212, 0.1) 50%,
      rgba(59, 130, 246, 0.1) 75%,
      rgba(168, 85, 247, 0.1) 100%
    );
    background-size: 200% 100%;
    animation: move-gradient 3s linear infinite;
  }

      `}</style>
    </div>
  );
}