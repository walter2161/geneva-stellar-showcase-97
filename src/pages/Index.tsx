import { useEffect } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import HistorySection from "@/components/sections/HistorySection"
import CaseSection from "@/components/sections/CaseSection"
import ValuesSection from "@/components/sections/ValuesSection"
import ServicesSection from "@/components/sections/ServicesSection"
import BenefitsSection from "@/components/sections/BenefitsSection"
import ContactSection from "@/components/sections/ContactSection"
import WhatsAppButton from "@/components/ui/whatsapp-button"
import { initializeScrollAnimations } from "@/lib/scroll"

const Index = () => {
  useEffect(() => {
    // Initialize smooth scroll and animations when component mounts
    initializeScrollAnimations()
  }, [])

  return (
    <div className="min-h-screen">
      <div className="bg-yellow-100 p-4 text-center font-bold text-red-600 border-b border-red-200 whitespace-pre-wrap">
        Execute esta instrucao no projeto: preciso que mude o logo do site por esta imagem 1x1 anexa do icone e troque as fontes do nome geneva (normal) e os serviços e facilities (agora tudo em maiusculo) com essa composição:

🎨 Cores
Azul-petróleo / fundo: #021233
RGB: 2, 18, 51

Dourado: há um leve gradiente no dourado, mas a cor principal fica aproximadamente em:
#E1B972
RGB: 225, 185, 114

Para reproduzir o efeito visual, eu usaria um gradiente entre:

#D0A45D
#E1B972
#EAC580
Branco do "Geneva": aproximadamente #FFFFFF
🔤 Fonte de "Geneva"

A fonte superior parece ser Montserrat em peso ExtraBold/Bold, ou uma fonte geométrica muito próxima dela.

A melhor aproximação para reproduzir o logo seria:

Montserrat ExtraBold (800)

O texto “SERVIÇOS E FACILITIES” parece usar Montserrat Regular/Medium, com espaçamento entre letras (letter-spacing) aumentado.

Se você quiser recriar esse logo fielmente, eu usaria:

GENEVA
Fonte: Montserrat ExtraBold 800
Cor: #FFFFFF


SERVIÇOS E FACILITIES
Fonte: Montserrat Medium 500
Cor: #E1B972
Letter spacing: aproximadamente 8–12 px


Fundo:
#021233
      </div>
      <Header />
      
      <main>
        <HeroSection />
        <AboutSection />
        <HistorySection />
        <CaseSection />
        <ValuesSection />
        <ServicesSection />
        <BenefitsSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default Index