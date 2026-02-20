import Image from 'next/image'
import React from 'react'
import BookSection from './BookSection'
import Metabolisme from "@/public/Metabolisme.png"
import suplefe from "@/public/suplefe.png"
import gelules from "@/public/gelules.png"
import flash from "@/public/flash.png"
import omegabiol from "@/public/omegabiol.png"
import stomacalm from "@/public/stomacalm.png"
import suplezing from "@/public/suplezing.png"

const OurProducts = () => {
  return (
    <section className='rounded-3xl bg-white px-2 md:px-10 relative flower2 mt-5 pb-10'>
      <div className='pt-20 space-y-1.5 pb-5 text-center md:text-start'>
        <h2 className='text-[45px]'>Nos produits</h2>
        <p className='text-gray-500'><span className='font-bold'>Des formules ciblées pour répondre aux besoins réels de votre quotidien</span> <br/> Chaque complément a été sélectionné pour son efficacité, sa sécurité et sa qualité.</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20 mt-6 mb-6 z-10'>
            <BookSection title={"Metaboslim"} description={"Étui de 90 gélules végétale"} benefits={["Efficacité prouvée","Contrôle du cholestérol","Contrôle de la glycémie","Perte de poids"]} img={Metabolisme} color="#5FB03A" />
            <BookSection title={"Suplefer"} description={"Étui de 30 gélules végétales"} benefits={["Aide à réduire la fatigue","Assimilation et tolérance digestive optimales","Fer non constipant","Bisglycinate de Fer & Vitamines du groupe B"]} img={suplefe} color="#E17C9C" size={270} />
            <BookSection title={"Somnil gélules"} description={"Étui de 30 gélules végétales"} benefits={["Facilite la relaxation et l’endormissement","Améliore la qualité du sommeil","Sans accoutumance","Mélatonine & Plantes & Tryptophane & B6"]} img={gelules} color={"#057BB4"} size={200} />
            <BookSection title={"Somnil flash"} description={"Spray sublingual 20 ml"} benefits={["Favorise l’endormissement","Action rapide","Format pratique : spray sublingual","Mélatonine & Mélisse et Fleurs d'oranger"]} img={flash} color={"#057BB4"} />
            <BookSection title={"Omegabiol"} description={"Étui de 60 capsules"} benefits={["Riche en Oméga 3 (EPA&DHA) concentré et purifié","Qualité certifiée Epax","Très bonne tolérance digestive"]} img={omegabiol} color={"#02A5A7"} size={250}/>
            <BookSection title={"Stomacalm"} description={"Étui de 20 comprimés à croquer"} benefits={["Apaise et protège la muqueuse gastrique","Régule l'acidité gastrique","Convient aux femmes enceintes"]} img={stomacalm} color={"#3DAB34"} size={180}/>
            <BookSection title={"Suplezinc"} description={"Etui de 60 gélules végétales "} benefits={["Défenses immunitaires et antioxydants","Bisglycinates de Zinc et Cuivre","Assimilation et tolérance digestive optimales"]} img={suplezing} color={"#ED5536"} size={200} />
        </div>
    </section>
  )
}

export default OurProducts