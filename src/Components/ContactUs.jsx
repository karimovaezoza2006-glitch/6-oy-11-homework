import { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";

import contactImg from "../img/contact.png";

export default function ContactUs() {
  const { t } = useContext(LanguageContext);
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t.contact.alertMsg + ": " + email);
    setEmail("");
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
      <div data-aos="fade-right" className="flex justify-center">
        <img src={contactImg} alt="Contact"  />
      </div>

      <div data-aos="fade-left">
        <h2 className="text-2xl font-bold mb-4">{t.contact.title}</h2>
        <p className="text-gray-600 mb-6">{t.contact.description}</p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder={t.contact.emailPlaceholder}
            className="border border-gray-300 rounded px-4 py-2 flex-grow"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="bg-black text-white px-6 py-2 rounded">
            {t.contact.btn}
          </button>
        </form>
      </div>
    </section>
  );
}
