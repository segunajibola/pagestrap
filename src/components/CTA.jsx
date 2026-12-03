import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function CTASection() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-myColor text-white text-center" ref={ref}>
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          Let&apos;s Build Something That Moves Your Business Forward.
        </motion.h2>
        <motion.div
          className="space-y-4 mb-8 text-lg text-gray-200"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <p>
            Whether you&apos;re starting something new, improving an existing
            business or looking for smarter ways to operate, Pagestrap is ready
            to help.
          </p>
          <p>
            Tell us what you&apos;re trying to achieve. Let&apos;s explore how
            technology can help you get there.
          </p>
        </motion.div>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <a href="#contact">
            <Button className="bg-white text-myColor hover:bg-gray-200 px-6 py-3 rounded-full font-semibold w-full sm:w-auto">
              Start a Conversation
            </Button>
          </a>
          <a href="#contact">
            <Button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-myColor px-6 py-3 rounded-full font-semibold w-full sm:w-auto">
              Get a Project Quote
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
