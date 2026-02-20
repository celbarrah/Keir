import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
    <header className='w-full flex justify-center items-center'>
        <div className='h-24 radius bg-white w-full flex justify-center items-center'>
            <Image src={"/Keir.svg"} alt='keir logo' width={170} height={120}/>
        </div>
    </header>
  )
}

export default Header