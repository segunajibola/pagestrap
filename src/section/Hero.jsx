const Hero = () => {
  return (
    <section
      id="home"
      className="
        relative w-full min-h-[75vh] md:min-h-screen bg-cover bg-center bg-no-repeat
        flex flex-col justify-center items-center
        text-center
        px-6 py-20
      "
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex flex-col items-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
          We Build Digital Solutions That{" "}
          <span className="text-blue-300">Move Businesses Forward.</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl max-w-2xl text-gray-100 drop-shadow-md">
          We help ambitious businesses grow through modern websites, intelligent
          digital systems and practical technology solutions.
        </p>

        <p className="mt-4 text-base md:text-lg max-w-2xl text-gray-300 drop-shadow-md">
          From establishing your online presence to improving how your business
          operates, we turn ideas and business challenges into digital solutions
          that deliver value.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="bg-myColor text-gray-100 px-8 py-3 rounded-full
              text-lg font-semibold shadow-lg hover:bg-[#1f18a4]
              transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Start a Project
          </a>
          <a
            href="#portfolio"
            className="border-2 border-white text-white px-8 py-3 rounded-full
              text-lg font-semibold hover:bg-white hover:text-myColor
              transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Explore Our Work
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
