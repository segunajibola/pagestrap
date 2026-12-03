import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { services } from "@/data/service.jsx";

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  return (
    <section id="services" className="py-16 md:py-24 bg-gray-100 text-center" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          Our Services
        </motion.h2>
        <motion.p
          className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Practical digital solutions designed to help your business grow,
          operate efficiently and stay competitive.
        </motion.p>

        {/* Flex-wrap so the 7th card centres instead of sitting alone on the left */}
        <div className="flex flex-wrap justify-center gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.08, duration: 0.3 }}
            >
              <Card className="p-2 shadow-sm rounded-md h-full flex flex-col text-left">
                <CardHeader className="flex flex-col items-start gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-myColor/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="text-myColor">{service.icon}</div>
                  </div>
                  <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                  <p className="font-medium text-gray-800">{service.tagline}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-12">
          <a href="#contact">
            <Button className="px-6 py-3 text-lg rounded-full bg-myColor hover:bg-[#1f18a4] text-white">
              Discuss Your Project
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
