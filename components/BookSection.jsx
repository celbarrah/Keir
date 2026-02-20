import Image from 'next/image'
import React from 'react'

const BookSection = ({ title, description, benefits, color, img,size=300 }) => {
  return (
    <nav
      className='h-auto md:h-65 w-full rounded-3xl px-6 grid grid-cols-1 md:grid-cols-2 gap-2 pt-3'
      style={{ backgroundColor: `${color}1A` }} // 10% opacity
    >
      <div className='w-full h-full p-2.5 space-y-2 order-2 md:order-1'>
        
        <h3 className='font-bold text-[30px]' style={{ color }}>
          {title}
        </h3>

        <p style={{ color }}>{description}</p>

        <ul className='list-disc pl-3' style={{ color }}>
          {benefits.map((el, index) => (
            <li key={index}>{el}</li>
          ))}
        </ul>

      </div>

      <div className='w-full h-full flex justify-start md:justify-center items-center relative bottom-2 order-1 md:order-2 scale-100 md:scale-110'>
        <Image src={img} alt={title} width={size} height={220} />
      </div>
    </nav>
  )
}

export default BookSection