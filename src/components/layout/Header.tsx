import { useState, useEffect } from "react"
import { Menu } from "lucide-react"
import { GenevaButton } from "@/components/ui/geneva-button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { scrollToSection, isDarkSection } from "@/lib/scroll"
import logoAsset from "@/assets/geneva-logo-icon.png.asset.json"

export default function Header() {
  const [isOnDarkSection, setIsOnDarkSection] = useState(true)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsOnDarkSection(isDarkSection())
    }
    
    // Check initial state
    handleScroll()
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    scrollToSection(sectionId)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav 
        className="transition-all duration-300"
        style={{
          backgroundColor: isOnDarkSection ? '#021233' : 'hsl(var(--surface) / 0.95)',
          backdropFilter: isOnDarkSection ? 'none' : 'blur(12px)',
          borderBottom: `1px solid ${isOnDarkSection ? 'rgba(255,255,255,0.1)' : 'hsl(var(--border))'}`
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <img 
                  src={logoAsset.url} 
                  alt="Geneva Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-montserrat">
                <h2 className={`text-xl font-bold uppercase tracking-wide transition-colors ${isOnDarkSection ? 'text-white' : 'text-text-primary'}`}>Geneva</h2>
                <small 
                  className="block text-[8px] font-medium uppercase tracking-[0.22em]"
                  style={{ color: '#E1B972' }}
                >
                  Serviços e Facilities
                </small>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a 
                href="#sobre" 
                onClick={(e) => handleNavClick(e, 'sobre')}
                className={`font-medium transition-colors ${isOnDarkSection ? 'text-white/80 hover:text-white' : 'text-text-secondary hover:text-geneva-accent'}`}
              >
                Sobre
              </a>
              <a 
                href="#servicos" 
                onClick={(e) => handleNavClick(e, 'servicos')}
                className={`font-medium transition-colors ${isOnDarkSection ? 'text-white/80 hover:text-white' : 'text-text-secondary hover:text-geneva-accent'}`}
              >
                Serviços
              </a>
              <a 
                href="#valores" 
                onClick={(e) => handleNavClick(e, 'valores')}
                className={`font-medium transition-colors ${isOnDarkSection ? 'text-white/80 hover:text-white' : 'text-text-secondary hover:text-geneva-accent'}`}
              >
                Valores
              </a>
              <a 
                href="#contato" 
                onClick={(e) => handleNavClick(e, 'contato')}
                className={`font-medium transition-colors ${isOnDarkSection ? 'text-white/80 hover:text-white' : 'text-text-secondary hover:text-geneva-accent'}`}
              >
                Contato
              </a>
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden md:block">
              <GenevaButton 
                variant="primary"
                onClick={() => scrollToSection('contato')}
              >
                Fale Conosco
              </GenevaButton>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button 
                    className={`p-2 rounded-md transition-colors ${isOnDarkSection ? 'text-white hover:bg-white/10' : 'text-text-primary hover:bg-gray-100'}`}
                    aria-label="Abrir menu"
                  >
                    <Menu className="w-6 h-6" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="flex flex-col gap-6 mt-8">
                    <a 
                      href="#sobre" 
                      onClick={(e) => handleNavClick(e, 'sobre')}
                      className="text-lg font-medium text-text-primary hover:text-geneva-accent transition-colors py-2"
                    >
                      Sobre
                    </a>
                    <a 
                      href="#servicos" 
                      onClick={(e) => handleNavClick(e, 'servicos')}
                      className="text-lg font-medium text-text-primary hover:text-geneva-accent transition-colors py-2"
                    >
                      Serviços
                    </a>
                    <a 
                      href="#valores" 
                      onClick={(e) => handleNavClick(e, 'valores')}
                      className="text-lg font-medium text-text-primary hover:text-geneva-accent transition-colors py-2"
                    >
                      Valores
                    </a>
                    <a 
                      href="#contato" 
                      onClick={(e) => handleNavClick(e, 'contato')}
                      className="text-lg font-medium text-text-primary hover:text-geneva-accent transition-colors py-2"
                    >
                      Contato
                    </a>
                    <div className="mt-4">
                      <GenevaButton 
                        variant="primary"
                        size="lg"
                        onClick={() => scrollToSection('contato')}
                        className="w-full"
                      >
                        Fale Conosco
                      </GenevaButton>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}