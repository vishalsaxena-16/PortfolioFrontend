export default function Transform() {
  return (
    <section className="relative py-12 sm:py-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/Home/home-8.jpg')",
        }}
      />
      
      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-blue-900/10 via-blue-900/20 to-indigo-900/30"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-60 h-60 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-orb-float-1"></div>
        <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-orb-float-2"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
          
          {/* Left Content - Enhanced */}
          <div className="text-center md:text-left space-y-8">
            {/* Main Heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              <span className="text-white">
                TRANSFORM YOUR BUSINESS
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400">
                TODAY
              </span>
            </h1>

            {/* Description */}
            <p className="text-white text-sm sm:text-base leading-relaxed">
              Ready to take your business to the next level? Find new opportunities with
              the best Flutter app development company in India. Let us help you grow, create,
              and achieve greatness in ways you never thought possible.
            </p>
          </div>

          {/* Right Content - Enhanced CTA */}
          <div className="flex md:justify-end justify-center">
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              
              {/* Main Button */}
              <button className="relative bg-linear-to-r from-cyan-600 to-blue-600 text-white font-semibold py-3 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden text-sm sm:text-base">
                
                {/* Button Content */}
                <div className="relative z-10 flex items-center gap-2">
                  <span>Boost My Business Online</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes orb-float-1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(20px, -15px) scale(1.05); }
        }
        @keyframes orb-float-2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-15px, 10px) scale(1.03); }
        }
        .animate-orb-float-1 { animation: orb-float-1 8s infinite ease-in-out; }
        .animate-orb-float-2 { animation: orb-float-2 10s infinite ease-in-out; }
      `}</style>
    </section>
  );
}