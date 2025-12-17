import { LanguageProvider } from "./context/LanguageContext";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Skills from "./Components/Skills";
import AboutUs from "./Components/AboutUs";
import Pricing from "./Components/Pricing";
import ContactUs from "./Components/ContactUs";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <LanguageProvider>
      <Header />
      <Hero />
      <Skills />
      <AboutUs/>
      <Pricing/>
      <ContactUs/>
    </LanguageProvider>
  );
}

export default App;
