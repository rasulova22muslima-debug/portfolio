import React from 'react'
import { useTranslation } from "react-i18next";
const Projects = ({ projects }) => {
  const { t } = useTranslation();
  return (
    <section className='project'>
      <div className="container project__wrap">
        <h1 className='project__title'>{t("myProjects")}</h1>

        <div className="project__cards">
          {projects.map((item) => (
            <div className="project__card" key={item.id}>
              <div className="project__card-img">
                <img src={item.img} alt={item.title} className='img'/>
              </div>
              <div className="project__card-info">
                <h2 className="project__card-title">{item.title}</h2>
                <p className='project__card-text'>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects