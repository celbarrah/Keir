"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import Popup from './PopUp'


const Hero = () => {
     const [Open,SetOpen] = useState(false)
  return (
    <>
     <section className='mt-10'>
        <div className='w-full h-150 bg-red-500 rounded-[50px] hero_img px-6 grid grid-cols-1 md:grid-cols-2 justify-center py-4'>
            <div className='flex flex-col gap-4 justify-center pl-4 order-2 md:order-1'>
                <h1 className='text-white text-[40px] md:text-[50px]'>Sommeil,<br/>Énergie, Minceur</h1>
                <p className='text-white text-[30px] font-extralight'>Des solutions naturelles pensées pour vous aider à vous sentir bien dans votre corps.</p>
                <button className='h-14 rounded-4xl text-[#0490AE] bg-white cursor-pointer w-75 mt-3 font-bold' onClick={()=>window.scrollTo({top:900,behavior:"smooth"})}>Commander</button>
            </div>
            <div className='flex justify-start md:justify-center items-center order-1 md:order-2'>
                <Image src={"/video_icon.png"} className='cursor-pointer animate-bounce' alt='down' width={120} height={120} onClick={()=>SetOpen(true)}/>
            </div>
        </div>
    </section>
    <Popup show={Open} onClose={() => SetOpen(false)}>
 <div className="relative flex-1 w-full rounded-xl overflow-hidden bg-black">
  <video
    className="w-full h-full object-contain"
    controls
    playsInline
    preload="metadata"
  >
    <source src="https://res.cloudinary.com/drn1zdkwa/video/upload/v1771581748/wkeir_kqw4cg.mov" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
</div>
</Popup>
    </>
  )
}

export default Hero