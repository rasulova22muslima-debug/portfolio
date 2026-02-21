import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Contacts from './components/Contacts'
// Твои импорты картинок
import goTrip from './assets/img/goTrip.jpg'
import tnw from './assets/img/TNW.jpg'
import foot from './assets/img/foot.jpg'
import Silver from './assets/img/Silver.jpg'
import iPhone from './assets/img/iPhone.jpg'
import totembo from './assets/img/totembo.jpg'

const App = () => {
  const [theme, setTheme] = useState('light')

  // Создаем массив проектов
  const myProjects = [
    { id: 1, title: 'GoTrip', img: goTrip, desc: 'Магазин для любителей активного отдыха.' },
    { id: 2, title: 'TNW', img: tnw, desc: 'Новостная сеть.' },
    { id: 3, title: 'FOOD 100', img: foot, desc: 'Сайт для заказа бургеров.' },
    { id: 4, title: 'Silver house', img: Silver, desc: 'Проект по продаже новостроек.' },
    { id: 5, title: 'iPhone', img: iPhone, desc: 'Проект по продаже техники Apple.' },
    { id: 6, title: 'Totembo', img: totembo, desc: 'Проект по продаже техники Totembo.' },
  ]

  useEffect(() => {
    document.body.className = theme
  }, [theme])

  return (
    <>
      <Header setTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} theme={theme} />
      <About />
      <Projects projects={myProjects} />
      <Contacts />
    </>
  )
}

export default App

