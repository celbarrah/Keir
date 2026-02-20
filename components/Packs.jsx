import Image from 'next/image'
import React from 'react'
import Pack from './Pack'

const Packs = () => {
  return (
    <section className='rounded-3xl bg-white px-6 relative flower mt-5 pb-10 '>
        <div className='pt-4 space-y-1.5 pb-5 flex flex-col items-center z-50'>
            <Image src={"/down2.png"} alt='down' width={70} height={70} />
            <h2 className='text-[20px] md:text-[30px] text-center font-bold'>Votre bien-être mérite des réponses simples et efficaces.</h2>
            <p className='text-gray-500 text-center'>Découvrez nos packs conçus pour accompagner vos besoins essentiels.</p>
        </div>
        <nav className='flex flex-col gap-10'>
            <Pack dispo={true} title={"Pack Sommeil Complet"} position={false} sub_tittle={"Somnil Duo : Flash & Gélules"} description={"Une routine complète pour retrouver des nuits profondes et des matins pleins d’énergie."} color={"#0078B1"} price={"389 DH"} bg_class={"pack_sommeil"}/>
            <Pack dispo={true} title={"Pack Suplefer & Suplezinc"} position={true} sub_tittle={"Suplefer + Suplezinc"} description={
            <>
            <div><span className='font-bold'>Soutenez votre vitalité au quotidien.</span><br /> <p>Un duo essentiel pour renforcer l’organisme et lutter contre la fatigue.</p></div>
           </>} color={"#E95435"} price={"379 DH"} bg_class={"pack_Suplefer_Suplezinc"}/>
            <Pack dispo={true} title={"Pack Confort Digestif"} position={false} sub_tittle={"Stomacalm (3 boîtes)"} description={
            <>
            <div><span className='font-bold'>Dites adieu aux ballonnements et inconforts.</span><br /> <p>Une digestion plus légère pour des journées plus sereines.</p></div>
           </>
            } color={"#53B036"} price={"589 DH"} bg_class={"degestif"}/>
            <Pack dispo={false} title={"Pack Omegabiol & Suplezinc"} position={true} sub_tittle={"Suplezinc + Omegabiol"} description={"Peau terne, imperfections ou règles douloureuses ? La solution commence de l’intérieur."} color={"#EA5535"} price={"449 DH"} bg_class={"Pack_Omegabiol_Suplezinc"}/>
            <Pack dispo={false} title={"Pack Minceur Intelligente"} position={false} sub_tittle={"Metaboslim & Omegabiol"} description={"Activez votre perte de poids naturellement tout en préservant l'équilibre et la vitalité de votre corps."} color={"#77B950"} price={"379 DH"} bg_class={"green"}/>
            <Pack dispo={false} title={"PACK Équilibre Santé"} position={true} sub_tittle={"Omegabiol, Suplezinc et Suplefer"} description={"la solution ultime pour couvrir tous les besoins essentiels de votre corps."} color={"#DF7597"} price={"629 DH"} bg_class={"pack_sante"}/>
            <Pack dispo={false} title={"Pack Grossesse"} position={false} sub_tittle={"Suplefer + Omegabiol"} description={
             <>
            <div><span className='font-bold'>Prenez soin de vous et de votre bébé en toute sérénité.</span><br /> <p>Des nutriments essentiels pour accompagner chaque étape de la grossesse.</p></div>
           </>
            } color={"#029C9F"} price={"449 DH"} bg_class={"PackGrossesse"}/>
        </nav>
    </section>      
)
}

export default Packs