const Hero = ({ heroImg }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-pink-100/50 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-50/50 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-10 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 bg-pink-50 px-4 py-2 rounded-full mb-8 transform hover:scale-105 transition-transform cursor-default">


          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-['Outfit'] font-black text-gray-900 leading-tight mb-8">
            Baking <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-pink-400">Dreams</span> <br />
            Into Reality
          </h1>

          <p className="text-xl text-gray-500 leading-relaxed mb-12 max-w-xl mx-auto lg:mx-0">
            Every cake tells a story. We use only the finest organic ingredients and decades of artisanal expertise to make your celebrations unforgettable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
            <button className="group relative bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold text-lg overflow-hidden transition-all hover:shadow-2xl hover:shadow-gray-200">
              <span className="relative z-10">Start Your Order</span>
              <div className="absolute inset-0 bg-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
            </button>
            <button className="flex items-center space-x-3 text-gray-900 font-bold text-lg hover:text-pink-600 transition-colors group">
              <div className="w-12 h-12 rounded-full border-2 border-gray-100 flex items-center justify-center group-hover:border-pink-200 transition-colors">
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              <span>View Gallery</span>
            </button>
          </div>

          <div className="mt-16 flex items-center justify-center lg:justify-start space-x-8 border-t border-gray-100 pt-10">
            <div>
              <p className="text-3xl font-black text-gray-900">15k+</p>
              <p className="text-sm text-gray-400 font-medium">Happy Clients</p>
            </div>
            <div className="h-8 w-px bg-gray-100"></div>
            <div>
              <p className="text-3xl font-black text-gray-900">120+</p>
              <p className="text-sm text-gray-400 font-medium">Cake Flavors</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-pink-100/30 rounded-[4rem] blur-2xl transform rotate-6 animate-pulse"></div>
          <div className="relative group">
            <div className="absolute -top-10 -right-10 bg-white p-6 rounded-3xl shadow-2xl z-20 transform hover:-translate-y-2 transition-transform duration-500 hidden md:block">

            </div>

            <img
              src={heroImg}
              alt="Premium Cake"
              className="relative z-10 w-full h-auto rounded-[3rem] shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            />


          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
