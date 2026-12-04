import { Link } from "react-router-dom";
import { useLocale } from "../context/LocaleContext.jsx";
import { useTranslation } from "../i18n.js";
import "./InProgress.css";

function InProgress() {
    const { locale, localePath } = useLocale();
    const t = useTranslation(locale);

    return (
        <div className="container in-progress-page">
            <section className="section in-progress">
                {/* Patinoire avec la Zamboni qui refait la glace */}
                <div className="rink" aria-hidden="true">
                    <div className="rink-line goal-line left" />
                    <div className="rink-line blue-line left" />
                    <div className="rink-line red-line" />
                    <div className="rink-line blue-line right" />
                    <div className="rink-line goal-line right" />
                    <div className="center-circle" />
                    <div className="center-dot" />

                    <div className="fresh-ice" />
                    <img className="zamboni" src="/Icons/zamboni.png" alt="" />
                </div>

                <span className="in-progress-tag">{t("ip_tag")}</span>
                <h1 className="in-progress-title">{t("ip_title")}</h1>
                <p className="in-progress-text">{t("ip_text")}</p>

                <Link to={localePath("/")} className="button in-progress-button">
                    <span className="icon">
                        <i className="fas fa-arrow-left" />
                    </span>
                    <span>{t("ip_back")}</span>
                </Link>
            </section>
        </div>
    );
}

export default InProgress;
