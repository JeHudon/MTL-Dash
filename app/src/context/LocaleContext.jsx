import { createContext, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const LocaleContext = createContext();

export function LocaleProvider({ children }) {
    const { pathname, search, hash } = useLocation();
    const navigate = useNavigate();

    // La langue vient de l'URL, pas d'un useState
    const locale = pathname === "/fr" || pathname.startsWith("/fr/") ? "fr" : "en";

    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    // Change de langue en gardant la même page : /stats/20252026/2 ⇄ /fr/stats/20252026/2
    function setLocale(newLocale) {
        if (newLocale === locale) return;
        const base = locale === "fr" ? pathname.slice(3) || "/" : pathname;
        const newPath = newLocale === "fr" ? (base === "/" ? "/fr" : `/fr${base}`) : base;
        navigate(newPath + search + hash);
    }

    // Ajoute le préfixe de la langue courante à un chemin : "/roster/20252026" → "/fr/roster/20252026"
    function localePath(path) {
        if (locale === "en") return path;
        return path === "/" ? "/fr" : `/fr${path}`;
    }

    return (
        <LocaleContext.Provider value={{ locale, setLocale, localePath }}>
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale() {
    return useContext(LocaleContext);
}