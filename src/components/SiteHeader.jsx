import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../config/profile.js";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["GitHub", "#github"],
  ["Contact", "#contact"],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell mx-auto flex w-full max-w-7xl" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          onClick={() => setMenuOpen(false)}
          aria-label={`${profile.name}, home`}
        >
          <span className="brand-mark">M<span>.</span></span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-links${menuOpen ? " nav-links--open" : ""}`}>
          {links.map(([label, href]) => (
            <a
              href={href}
              key={label}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="nav-github"
            href={profile.githubUrl}
            rel="noreferrer"
            target="_blank"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
