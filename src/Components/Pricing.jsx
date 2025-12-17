import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

import selfStudyImg from "../img/self-study.png";
import liveClassesImg from "../img/live-classes.png";
import personalTuitionImg from "../img/personal-tuition.png";

export default function Pricing() {
  const { t } = useContext(LanguageContext);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 text-center">
      <h2 className="text-3xl font-bold mb-10" data-aos="fade-up">{t.pricing.title}</h2>

      <div className="grid sm:grid-cols-3 gap-8">
        {/* Self-study */}
        <div data-aos="fade-up" className="flex flex-col items-center gap-4 p-6 bg-gray-100 rounded-lg">
          <img src={selfStudyImg} alt="Self study"  />
          <h3 className="font-semibold text-xl">{t.pricing.plans.selfStudy.title}</h3>
          <p className="text-gray-600 text-sm">{t.pricing.plans.selfStudy.desc}</p>
          <p className="mt-4 text-gray-500 text-xs">
            <span className="bg-gray-300 px-2 py-1 rounded">{t.pricing.plans.selfStudy.price}</span> {t.pricing.plans.selfStudy.period}
          </p>
        </div>

        {/* Live classes */}
        <div data-aos="fade-up" data-aos-delay="100" className="flex flex-col items-center gap-4 p-6 bg-gray-100 rounded-lg">
          <img src={liveClassesImg} alt="Live classes"  className="pb-16"/>
          <h3 className="font-semibold text-xl">{t.pricing.plans.liveClasses.title}</h3>
          <p className="text-gray-600 text-sm">{t.pricing.plans.liveClasses.desc}</p>
          <p className="mt-4 text-gray-500 text-xs">
            <span className="bg-gray-300 px-2 py-1 rounded">{t.pricing.plans.liveClasses.price}</span> {t.pricing.plans.liveClasses.period}
          </p>
        </div>

        {/* Personal tuition */}
        <div data-aos="fade-up" data-aos-delay="200" className="flex flex-col items-center gap-4 p-6 bg-gray-100 rounded-lg">
          <img src={personalTuitionImg} alt="Personal tuition"  />
          <h3 className="font-semibold text-xl">{t.pricing.plans.personalTuition.title}</h3>
          <p className="text-gray-600 text-sm">{t.pricing.plans.personalTuition.desc}</p>
          <p className="mt-4 text-gray-500 text-xs">
            <span className="bg-gray-300 px-2 py-1 rounded">{t.pricing.plans.personalTuition.price}</span> {t.pricing.plans.personalTuition.period}
          </p>
        </div>
      </div>
    </section>
  );
}
