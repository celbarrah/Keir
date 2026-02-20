import Image from 'next/image'
import React from 'react'
import Pack from './Pack'

const Packs = () => {
  return (
    <section className='rounded-3xl bg-white px-6 relative flower mt-5 pb-10'>
        <div className='pt-4 space-y-1.5 pb-5 flex flex-col items-center'>
            <Image src={"/down2.png"} alt='down' width={70} height={70} />
            <h2 className='text-[40px]'>Nos Packs</h2>
            <p className='text-gray-500 text-center'>Trouvez le pack idéal pour transformer votre quotidien.</p>
        </div>
        <nav className='flex flex-col gap-10'>
            <Pack dispo={true} title={"Pack Sommeil Complet"} position={false} sub_tittle={"Somnil Duo : Flash & Gélules"} description={"L'alliance de deux formats pour un endormissement ultra-rapide et un sommeil profond, naturel et durable."} color={"#0078B1"} price={"389 DH"} bg_class={"pack_sommeil"}/>
            <Pack dispo={true} title={"Pack Suplefer & Suplezinc"} position={true} sub_tittle={"Suplefer + Suplezinc"} description={"Immunité renforcée et chute de cheveux réduite,grâce au trio fer, zinc et cuivre."} color={"#E95435"} price={"379 DH"} bg_class={"pack_Suplefer_Suplezinc"}/>
            <Pack dispo={true} title={"Pack Confort Digestif"} position={false} sub_tittle={"Stomacalm (3 boîtes)"} description={"Apaisez votre système digestif, réduisez les inconforts et retrouvez une digestion légère et sereine au quotidien."} color={"#53B036"} price={"589 DH"} bg_class={"degestif"}/>
            <Pack dispo={false} title={"Pack Omegabiol & Suplezinc"} position={true} sub_tittle={"Suplezinc + Omegabiol"} description={"Peau terne, imperfections ou règles douloureuses ? La solution commence de l’intérieur."} color={"#EA5535"} price={"449 DH"} bg_class={"Pack_Omegabiol_Suplezinc"}/>
            <Pack dispo={false} title={"Pack Minceur Intelligente"} position={false} sub_tittle={"Metaboslim & Omegabiol"} description={"Activez votre perte de poids naturellement tout en préservant l'équilibre et la vitalité de votre corps."} color={"#77B950"} price={"379 DH"} bg_class={"green"}/>
            <Pack dispo={false} title={"PACK Équilibre Santé"} position={true} sub_tittle={"Omegabiol, Suplezinc et Suplefer"} description={"la solution ultime pour couvrir tous les besoins essentiels de votre corps."} color={"#DF7597"} price={"629 DH"} bg_class={"pack_sante"}/>
            <Pack dispo={false} title={"Pack Grossesse"} position={false} sub_tittle={"Suplefer + Omegabiol"} description={
            <>
                Pour le bien-être de bébé et maman, dès le début.<br />
                <span className='font-extrabold'>Fer + Oméga-3</span>: le duo clé dès la grossesse.
            </>
            } color={"#029C9F"} price={"449 DH"} bg_class={"PackGrossesse"}/>
        </nav>
    </section>      
)
}

export default Packs