import React from 'react'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className='h-auto md:h-40 bg-white flower3 w-full rounded-t-[60px] mt-10 relative top-6 flex flex-col items-center justify-center gap-4 py-10 md:py-20'>
        <Image src={"/Keir.svg"} alt='keir logo' width={120} height={100}/>
        <div className='flex justify-center md:justify-between gap-2 md:gap-0 flex-wrap items-center w-[95%] md:w-[60%] text-neutral-600 text-[10px] md:text-[15px]'>
            <p>KEIR - 2026 - Tous droits réservés</p>
            <p>Conditions générales de vente</p>
            <p>Politique de confidentialité</p>
        </div>
    </footer>
  )
}

export default Footer