import React, { useState } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const MainNav = ({handleDark, setIsDark, isDark}) => {

  return (
    <div>
      <Navbar handleDark={handleDark} isDark={isDark} setIsDark={setIsDark} />
      <Outlet/>
    </div>
  )
}

export default MainNav
