import React from 'react'
import style from './header.module.css'

const Header = () => {
  return (
    <div className={style.header}>
        <h1 className={style.logo}>Header</h1>
        <div className={style.nav}>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
        </div>
    </div>
  )
}

export default Header