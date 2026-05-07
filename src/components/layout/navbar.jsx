import { FiMoon, FiSun } from "react-icons/fi";
import { MdLanguage } from "react-icons/md";
import { useLang } from "../../hooks/useLang";
import { useTheme } from "../../hooks/useTheme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();

  const navLinks = [
    { href: "#hero", label: t.home },
    { href: "#about", label: t.about },
    { href: "#skills", label: t.skills },
    { href: "#projects", label: t.projects },
    { href: "#contact", label: t.contact },
  ];

  return (
    <nav className="site-navbar" aria-label="Main navigation">
      <a className="brand" href="#hero" aria-label={t.home}>
        D7M
      </a>

      <div className="nav-links">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className="nav-link">
            {link.label}
          </a>
        ))}
      </div>

      <div className="nav-actions">
        <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme" type="button">
          {theme === "light" ? <FiMoon /> : <FiSun />}
        </button>
        <button className="language-button" onClick={toggleLang} type="button">
          <MdLanguage />
          <span>{lang === "en" ? "AR" : "EN"}</span>
        </button>
      </div>
    </nav>
  );
}
