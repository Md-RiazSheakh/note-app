import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = ({handleDark, isDark}) => {
  
  return (
    <div className={isDark? 'flex justify-between bg-blue-950 text-white px-4 h-[70px] items-center':'flex justify-between bg-slate-800 px-4 text-white h-[70px] items-center'}>
      <h1 className='font-bold text-xl'>NoteApp</h1>
      <div className='flex gap-8 justify-around items-center'>
      <div className='flex gap-8'>
        <Link>Home</Link>
        <Link>About</Link>
        <Link>Contact</Link>
        <label  class="inline-flex items-center cursor-pointer">
          <input onClick={handleDark} type="checkbox" value="" class="sr-only peer" />
          <div class="relative w-11 h-6 bg-gray-200  rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
        </label>

      </div>
      <button className='bg-[#2B84FF] px-6 py-1 rounded-md hover:bg-[#1f55a0]'>Login</button>
      </div>
    </div>
  )
}

export default Navbar
