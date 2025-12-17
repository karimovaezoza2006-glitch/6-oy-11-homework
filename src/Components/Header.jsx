import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import logo from "../img/logo.svg"
export default function Header() {
  const { t, lang, setLang } = useContext(LanguageContext);

  return (
    <header className="container flex items-center justify-between px-6 py-4 sticky top-0 bg-white z-50">
      <img src={logo} />

      <nav className="hidden md:flex gap-6">
        {t.nav.map((item, i) => (
          <a key={i} href="#" className="text-gray-600 hover:text-black">
            {item}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="uz">UZ</option>
          <option value="ru">RU</option>
          <option value="en">EN</option>
        </select>

        <button className="border px-4 py-2 rounded hidden sm:block ">
          {t.btn}
        </button>
      </div>
    </header>
  );
}
