import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import hero from "../img/hero.png"
export default function Hero() {
  const { t } = useContext(LanguageContext);

  return (
    <section className="container grid md:grid-cols-2 gap-8 px-6 py-12 items-center">
      <div data-aos="fade-right">
        <h2 className="text-4xl font-bold mb-4 w-[70%]">{t.hero.title}</h2>
        <p className="text-gray-600 mb-6 py-5 w-[70%] ">{t.hero.desc}</p>
        <button className="bg-black text-white  w-[208px] h-[78px] rounded-[15px]">
          {t.hero.start}
        </button>
      </div>

      <div data-aos="fade-left">
        <img src={hero} alt="hero" className="w-[500px]" />
      </div>
    </section>
  );
}
