import "./App.css";
import { Navbar, About, Hero, Services, Process, Portfolio, WhyUs, Footer } from "./section";
import CTASection from "@/components/CTA";

// The Testimonial section is left out until real, approved client feedback
// replaces the placeholder entries in ./section/Testimonial.jsx.
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Process />
      <Portfolio />
      <WhyUs />
      <CTASection />
      <Footer />
    </>
  );
}

export default App;
