"use client"
import { ThemeContext } from '@/context/ThemeContext'
import Image from 'next/image'
import React, { useContext } from 'react'

const Themetoggle = () => {

  const {theme} = useContext(ThemeContext)
  console.log("Theme:", theme);
  
  return (
    <div className='toggle flex items-center justify-between relative bg-black p-1 rounded-full cursor-pointer'>
      <Image src="/moon.png" width={20} height={20} alt="Toggle Theme" />
      <div className='ball w-5 h-5 left-1 bg-white rounded-full absolute'></div>
      <Image src="/sun.png" width={20} height={20} alt="Toggle Theme" />
    </div>
  )
}

export default Themetoggle
