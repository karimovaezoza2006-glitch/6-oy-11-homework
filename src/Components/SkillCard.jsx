export default function SkillCard({ skill, large }) {
  return (
    <div
      data-aos="zoom-in"
      className={`bg-white rounded-2xl shadow-sm hover:shadow-lg transition p-6 flex flex-col ${
        large ? "justify-between" : ""
      }`}
    >
      {/* Image */}
      {skill.img && (
        <div className="flex justify-center mb-6">
          <img
            src={skill.img}
            alt={skill.title}
            className="object-contain"
          />
        </div>
      )}

      {/* Content */}
      <h3 className="font-semibold text-xl mb-3">{skill.title}</h3>
      <p className="text-gray-600 text-sm mb-6">{skill.desc}</p>

      {/* Button */}
      <button className="mt-auto bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900 transition w-fit px-6">
        Learn more
      </button>
    </div>
  );
}
