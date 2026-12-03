import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaBriefcase, FaPuzzlePiece, FaLightbulb, FaHandshake } from "react-icons/fa";

const reasons = [
  {
    icon: <FaBriefcase size={28} />,
    title: "Business-first thinking",
    text: "We don't start with technology. We start by understanding what your business needs to achieve.",
  },
  {
    icon: <FaPuzzlePiece size={28} />,
    title: "Solutions built around you",
    text: "Every business is different. We develop solutions based on your objectives, customers and operational requirements.",
  },
  {
    icon: <FaLightbulb size={28} />,
    title: "Practical innovation",
    text: "We embrace modern technologies and creative thinking to solve real business challenges.",
  },
  {
    icon: <FaHandshake size={28} />,
    title: "Long-term partnership",
    text: "We want to be more than a one-time service provider. We aim to become a reliable technology partner as your business evolves.",
  },
];

export default function WhyUs() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });
  return (
    <section id="why-pagestrap" className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          Why Pagestrap?
        </motion.h2>
        <div className="grid sm:grid-cols-2 gap-10">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <div className="shrink-0 w-14 h-14 rounded-full bg-myColor/10 text-myColor flex items-center justify-center">
                {reason.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{reason.title}</h3>
                <p className="mt-2 text-gray-600 leading-relaxed">{reason.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
