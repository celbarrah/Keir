"use client"
import React, { useState } from 'react'
import Popup from './PopUp'

const Pack = ({title,sub_tittle,description,bg_class,color,price,position,dispo}) => {
 const [Position,SetPosition] = useState(position)
 const [Open,SetOpen] = useState(false)
  return (
   <>
    <div className='h-auto md:h-150 z-20 rounded-[50px] flex justify-center items-center' style={{backgroundColor:`${color}0F`}}>
           <div className={`w-[90%] h-[95%] grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 py-3 md:py-0`}>
              <div className={`flex flex-col justify-center pl-2 md:pl-5 gap-5 w-full h-full ${Position ? "order-1" : "order-2"}`}>
                <h1 className='text-[30px] md:text-[40px]' style={{color}}>{title}</h1>
                <h2 className='font-bold text-2xl md:text-3xl'>{sub_tittle}</h2>
                <p className='text-neutral-500'>{description}</p>
                <p className='w-25 h-10 flex justify-center items-center rounded-3xl  font-extrabold text-[20px]' style={{color: color, backgroundColor : `${color}33`}}>{price}</p>
                {
                  dispo ? 
                  (
                  <button onClick={()=>SetOpen(true)} className='h-14 rounded-4xl cursor-pointer text-white w-60 md:w-75 duration-300 transition-all hover:scale-105' style={{background : color}}>Commander</button>
                  ) : 
                  (
                    <button className='h-14 rounded-4xl cursor-not-allowed text-white w-60 md:w-75 ' style={{background : `${color}1A`}}>Rupture De stock</button>
                  )
                    
                }
              </div>
              <div className={`flex justify-center items-center ${Position ? "order-2" : "order-1"}`}>
                <div className={`w-full h-full ${bg_class}`}></div>
              </div>
           </div>
    </div>
    <Popup show={Open} onClose={()=>SetOpen(false)} children={<>
    <iframe
                src="https://link.clientx.ai/widget/form/ndb5tYlq9a01grHO1qIY"
                className="w-full h-full border-none rounded"
                id="inline-ndb5tYlq9a01grHO1qIY"
                data-layout="INLINE"
                data-trigger-type="alwaysShow"
                data-activation-type="alwaysActivated"
                data-deactivation-type="neverDeactivate"
                data-form-name="Form 0"
                data-height="773"
                data-layout-iframe-id="inline-ndb5tYlq9a01grHO1qIY"
                data-form-id="ndb5tYlq9a01grHO1qIY"
                title="Form 0"
              />
    
    </>}/>
   </>
  )
}

export default Pack