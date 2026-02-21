import React from 'react'
import { useTranslation } from "react-i18next";
const Contacts = () => {
  const { t } = useTranslation();
  return (
    <div className='contacts'>
      <div className="container contacts__wrap">
        <h1>Contacts</h1>

      </div>
    </div>
  )
}

export default Contacts