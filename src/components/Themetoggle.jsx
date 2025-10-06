import Image from 'next/image'
import React from 'react'

const Themetoggle = () => {
  return (
    <div>
      <Image src="/moon.png" width={24} height={24} alt="Toggle Theme" />
      <div className='ball'></div>
      <Image src="/sun.png" width={24} height={24} alt="Toggle Theme" />
    </div>
  )
}

export default Themetoggle
