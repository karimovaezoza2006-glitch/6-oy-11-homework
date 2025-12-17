import SkillCard from "./SkillCard";

// IMAGES IMPORT
import speakingImg from "../img/speaking.png";
import writingImg from "../img/writing.png";
import readingImg from "../img/reading.png";
import listeningImg from "../img/listening.png";

const skills = {
  speaking: {
    title: "Speaking",
    desc: "Improve your English skills and confidence. Live classes and interactive lessons online.",
    img: speakingImg,
  },
  writing: {
    title: "Writing",
    desc: "One of the most important and extensive areas of natural science.",
    img: writingImg,
  },
  reading: {
    title: "Reading",
    desc: "Perception and response actions of the user resulting from the use of the product.",
    img: readingImg,
  },
  listening: {
    title: "Listening",
    desc: "Here you can find activities to practise your listening skills.",
    img: listeningImg,
  },
};

export default function Skills() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT BIG CARD */}
        <div className="lg:col-span-1">
          <SkillCard skill={skills.speaking} large />
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkillCard skill={skills.writing} />
          <SkillCard skill={skills.reading} />

          {/* Bottom wide card */}
          <div className="md:col-span-2">
            <SkillCard skill={skills.listening} />
          </div>
        </div>

      </div>
    </section>
  );
}
