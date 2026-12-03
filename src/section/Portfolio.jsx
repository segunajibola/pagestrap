import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Project categories. Swap these for real case studies (e.g. Raiz Apartments,
// Connect Laundry House, All Smiles Dental Clinic) once each client has
// approved being showcased.
const categories = [
  {
    title: "Business & Corporate Websites",
    description:
      "Professional websites that present a business clearly, build trust and make it easy for customers to get in touch.",
    gradient: "from-blue-500 to-cyan-600",
    icon: "🏢",
  },
  {
    title: "E-Commerce Platforms",
    description:
      "Online stores built around how customers discover products, pay and come back again.",
    gradient: "from-purple-500 to-indigo-600",
    icon: "🛒",
  },
  {
    title: "Landing Pages",
    description:
      "Focused pages designed to turn visitors from a campaign or search into enquiries.",
    gradient: "from-emerald-500 to-teal-600",
    icon: "🚀",
  },
  {
    title: "Custom Digital Solutions",
    description:
      "Tools and systems shaped around a specific customer need or business process.",
    gradient: "from-orange-500 to-pink-600",
    icon: "⚙️",
  },
];

export default function Portfolio() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });
  return (
    <section id="portfolio" className="py-16 md:py-24 bg-gray-100 text-center" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          Our Portfolio
        </motion.h2>
        <p className="text-xl font-medium text-myColor mb-4">
          Ideas turned into practical digital experiences.
        </p>
        <motion.p
          className="text-gray-600 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Explore some of the projects we&apos;ve worked on, from business
          websites and digital platforms to solutions designed around specific
          customer needs.
        </motion.p>
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card className="shadow-lg rounded-2xl overflow-hidden h-full">
                <div
                  className={`w-full h-40 bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
                >
                  <span className="text-6xl">{item.icon}</span>
                </div>
                <CardHeader className="mt-2">
                  <CardTitle className="text-xl font-semibold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-12">
          <p className="text-lg text-gray-800 font-semibold mb-4">Have a Project in Mind?</p>
          <a href="#contact">
            <Button className="bg-myColor hover:bg-[#1f18a4] text-white rounded-full px-6 py-3 text-lg">
              Let&apos;s Talk
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
