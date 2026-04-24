import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import OurProducts from "@/components/OurProducts";
import Packs from "@/components/Packs";
import Script from "next/script";

export default function Home() {
  return (
   <>
    <Script
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id="69eb5099bd8fe85dc6496e6a"
      strategy="afterInteractive"
    />
    <Header />
    <Hero />
     <Packs />
    <OurProducts />
    <Footer />
   
   </>
  );
}
