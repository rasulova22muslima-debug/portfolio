import React from 'react'
import { useTranslation } from "react-i18next";
const skills = ['HTML', 'CSS', 'SCSS', 'JavaScript', 'TypeScript', 'React', 'Vite', 'API'];
const About = () => {
  const { t } = useTranslation();
  return (
    <div className="about">
      <div className="container about__wrap">
        <h1 className='about__title'>{t("about")}</h1>
        {/* <img src="" alt="" /> */}
        <p className='about__p'>{t("discription")}</p>
        <div className="about__skills">
          <h2 className='about__title2'>{t("skills")}</h2>
          <ul className='about__list'>
            {skills.map(skill => (
              <li key={skill} className="about__list-item">{skill}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  )
}

export default About