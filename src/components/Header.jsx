import React from 'react';
import { useTranslation } from "react-i18next";

const Header = ({ theme, setTheme }) => {
  const { i18n, t } = useTranslation();

  const changeLang = () => {
    const currentLang = i18n.language || "ru";
    const newLang = currentLang.includes("ru") ? "en" : "ru";
    i18n.changeLanguage(newLang);
  };

  return (
    <header className="header">
      <div className="container header__nav">
        <a href="#" className="header__logo">{t("name")}</a>

        <ul className="header__list">
          <li><a href="#" className="header__link">{t("about")}</a></li>
          <li><a href="#" className="header__link">{t("projects")}</a></li>
          <li><a href="#" className="header__link">{t("contacts")}</a></li>
        </ul>

        <div className="header__btns">
          <button onClick={setTheme} className="header__btn">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          
          <button className="header__btn" onClick={changeLang}>
            {/* Проверяем через includes, чтобы не было ошибки undefined */}
            {i18n.language?.includes('en') ? 'EN' : 'RU'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;