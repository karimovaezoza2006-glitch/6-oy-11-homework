import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

import aboutImg from "../img/about.png";

export default function AboutUs() {
  const { t } = useContext(LanguageContext);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
      <div data-aos="fade-right">
        <h2 className="font-semibold text-5xl leading-[1.66667] text-black">{t.about.title}</h2>
        <p className="text-gray-600 mb-6">{t.about.description}</p>

        <div className="flex gap-10">
          <div>
            <h3 className="text-3xl font-bold">{t.about.stats.pupils}</h3>
            <p className="text-gray-500">{t.about.stats.pupilsText}</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">{t.about.stats.teachers}</h3>
            <p className="text-gray-500">{t.about.stats.teachersText}</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">{t.about.stats.languages}</h3>
            <p className="text-gray-500">{t.about.stats.languagesText}</p>
          </div>
        </div>
      </div>

      <div data-aos="fade-left">
        <img src={aboutImg} alt="About us" className="w-full" />
      </div>
    </section>
  );
}
