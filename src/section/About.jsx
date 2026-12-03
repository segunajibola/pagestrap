import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });
  const fade = (delay) => ({
    initial: { opacity: 0 },
    animate: inView ? { opacity: 1 } : { opacity: 0 },
    transition: { delay, duration: 0.5 },
  });

  return (
    <section
      id="about"
      className="w-full px-6 md:px-12 py-16 md:py-24 bg-myColor text-gray-200"
      ref={ref}
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-8 text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          More Than Websites. We Build Solutions for Business Growth.
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-center leading-relaxed"
          {...fade(0.3)}
        >
          Every business has opportunities to grow and challenges that need
          better solutions. At Pagestrap, we combine technology, creativity and
          business thinking to help businesses navigate both.
        </motion.p>

        <motion.p className="mt-6 text-lg leading-relaxed" {...fade(0.5)}>
          Whether you need a professional website, a better way to manage
          customer enquiries or an automated business process, we help you find
          the right solution and bring it to life.
        </motion.p>

        <motion.p className="mt-6 text-lg leading-relaxed" {...fade(0.6)}>
          Our approach goes beyond delivering a project. We focus on
          understanding your business, identifying opportunities and building
          digital solutions around your goals.
        </motion.p>

        <motion.p
          className="mt-8 text-xl md:text-2xl font-semibold text-center"
          {...fade(0.8)}
        >
          <span className="bg-gray-100 text-myColor px-2 py-1 box-decoration-clone leading-loose">
            We don&apos;t just build digital products. We solve business
            problems with technology.
          </span>
        </motion.p>
      </div>
    </section>
  );
};

export default About;
