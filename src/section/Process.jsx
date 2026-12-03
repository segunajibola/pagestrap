import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const steps = [
  {
    title: "Discover",
    text: "We learn about your business, understand your challenges and identify opportunities where technology can make a difference.",
  },
  {
    title: "Strategise",
    text: "We develop a practical approach, define the project scope and determine the right solution for your objectives.",
  },
  {
    title: "Build",
    text: "We design, develop and implement your solution with attention to quality, usability and performance.",
  },
  {
    title: "Improve",
    text: "Our relationship doesn't have to end at delivery. We provide ongoing support and identify opportunities to improve your digital systems.",
  },
];

export default function Process() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });
  return (
    <section id="process" className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          How We Work
        </motion.h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg text-center">
          A good solution starts with understanding the problem.
        </p>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              className="border-t-4 border-myColor pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.12, duration: 0.4 }}
            >
              <span className="text-4xl font-bold text-myColor/30">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-gray-800">{step.title}</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
