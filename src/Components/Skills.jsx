import { useLanguage } from "../context/LanguageContext";
import  speaking from "../img/speaking.png"
import writing from "../img/writing.png"
import reading from "../img/reading.png"
import listening from "../img/listening.png"
export default function Skills() {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold text-center mb-12">
        {t.skillsTitle}
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* BIG CARD */}
        <div className="bg-gray-100 rounded-xl p-6 row-span-2">
          <img
            src={speaking}
            alt=""
            className="mb-6"
          />
          <h3 className="text-xl font-semibold mb-2">
            {t.skills[0].title}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            {t.skills[0].desc1}
          </p>
          <p className="text-sm text-gray-600 mb-6">
            {t.skills[0].desc2}
          </p>
          <button className="bg-gray-800 text-white px-6 py-2 rounded-md">
            {t.skills[0].btn}
          </button>
        </div>

        {/* Writing */}
        <div className="bg-gray-100 rounded-xl p-6">
          <img src={writing} alt="" />
          <h3 className="text-lg font-semibold mt-4">
            {t.skills[1].title}
          </h3>
          <p className="text-sm text-gray-600 my-4">
            {t.skills[1].desc2}
          </p>
          <button className="bg-gray-800 text-white px-4 py-2 rounded-md">
            {t.skills[1].btn}
          </button>
        </div>

        {/* Reading */}
        <div className="bg-gray-100 rounded-xl p-6 ">
          <img src={reading} />
          <h3 className="text-lg font-semibold mt-4 py-5">
            {t.skills[2].title}
          </h3>
          <p className="text-sm text-gray-600 my-4">
            {t.skills[2].desc2}
          </p>
          <button className="bg-gray-800 text-white px-4 py-2 rounded-md">
            {t.skills[2].btn}
          </button>
        </div>

        {/* Listening */}
        <div className="bg-gray-100 rounded-xl p-6 md:col-span-2 flex gap-6 items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">
              {t.skills[3].title}
            </h3>
            <p className="text-sm text-gray-600 mb-4 py-3">
              {t.skills[3].desc1}
            </p>
            <button className="bg-gray-800 text-white px-4 py-2 rounded-md">
              {t.skills[3].btn}
            </button>
          </div>
          <img
            src={listening}
            alt=""
            className="w-88"
          />
        </div>


      </div>
    </section>
  );
}
