import { useLocale } from "../context/LocaleContext.jsx";
import { useTranslation } from "../i18n.js";
import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
    const { locale, setLocale, localePath } = useLocale();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const t = useTranslation(locale);

    const closeMenu = () => setIsMenuOpen(false);

    const links = [
        { to: "/", label: t("home") },
        { to: "/roster", label: t("team") },
        { to: "/stats", label: t("stats") },
        { to: "/standings", label: t("standings") },
    ];

    return (
        <nav className="navbar" role="navigation" aria-label="main navigation">
            {isMenuOpen && <div className="navbar-overlay" onClick={closeMenu} />}

            <div className="navbar-brand">
                <div className="navbar-item">
                    <img src="/Images/logo.png" alt="Logo" />
                </div>
                <div className="navbar-item">
                    <img src="/Images/text.png" alt="Logo" />
                </div>

                <button
                    className={`navbar-burger ${isMenuOpen ? "is-active" : ""}`}
                    aria-label="menu"
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                </button>
            </div>

            <div className={`navbar-menu ${isMenuOpen ? "is-active" : ""}`}>
                <div className="navbar-start">
                    {links.map(({ to, label }) => (
                        <div className="navbar-item" key={to}>
                            <Link className="nav-text" to={localePath(to)} onClick={closeMenu}>
                                {label}
                            </Link>
                        </div>
                    ))}
                    {/* Horaire : pas encore de route */}
                    <div className="navbar-item">
                        <a className="nav-text">{t("schedule")}</a>
                    </div>
                </div>

                <div className="navbar-end">
                    <div className="navbar-item">
                        <div className="buttons">
                            {["en", "fr"].map((lang) => (
                                <button
                                    key={lang}
                                    className={`button ${locale === lang ? "is-active" : ""}`}
                                    onClick={() => setLocale(lang)}
                                >
                                    {lang.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Boutons sign up / login (désactivés pour l'instant)
                <div className="navbar-end">
                    <div className="navbar-item">
                        <div className="buttons">
                            <a className="button is-primary">
                                <strong>Sign up</strong>
                            </a>
                            <a className="button is-light"> Log in </a>
                        </div>
                    </div>
                </div> */}

            </div>
        </nav>
    );
}

export default Navbar;