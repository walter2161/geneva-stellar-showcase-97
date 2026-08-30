import { useState } from "react"
import { Instagram } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"


export default function Footer() {
  return (
    <footer className="text-white py-12" style={{ backgroundColor: '#021233' }}>
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Brand */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-lg overflow-hidden">
            <img 
              src="/geneva-logo-icon.png" 
              alt="Geneva Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="font-montserrat">
            <h2 className="text-xl font-bold uppercase tracking-wide">Geneva</h2>
            <small 
              className="block text-[8px] font-medium uppercase tracking-[0.22em]"
              style={{ color: '#E1B972' }}
            >
              Serviços e Facilities
            </small>
          </div>
        </div>

        {/* Social Links and Legal */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <a href="#" className="text-white/70 hover:text-white transition-colors">
            <Instagram size={20} />
          </a>
          
          <Dialog>
            <DialogTrigger asChild>
              <button className="text-white/70 hover:text-white transition-colors text-sm">
                Política de Privacidade
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Política de Privacidade</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <p>Esta Política de Privacidade descreve como coletamos, usamos e protegemos suas informações pessoais.</p>
                <h3 className="font-semibold">Coleta de Dados</h3>
                <p>Coletamos informações que você nos fornece diretamente, como nome, e-mail e telefone quando você entra em contato conosco.</p>
                <h3 className="font-semibold">Uso dos Dados</h3>
                <p>Utilizamos suas informações para responder às suas solicitações e melhorar nossos serviços.</p>
                <h3 className="font-semibold">Proteção</h3>
                <p>Implementamos medidas de segurança adequadas para proteger suas informações pessoais.</p>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <button className="text-white/70 hover:text-white transition-colors text-sm">
                LGPD
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Lei Geral de Proteção de Dados</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <p>A Geneva está em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).</p>
                <h3 className="font-semibold">Seus Direitos</h3>
                <p>Você tem o direito de acessar, corrigir, excluir ou portar seus dados pessoais a qualquer momento.</p>
                <h3 className="font-semibold">Base Legal</h3>
                <p>O tratamento de seus dados é baseado no seu consentimento e no interesse legítimo para prestação de nossos serviços.</p>
                <h3 className="font-semibold">Contato</h3>
                <p>Para exercer seus direitos ou esclarecer dúvidas sobre o tratamento de dados, entre em contato conosco.</p>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-4">
          <p className="text-white/70">
            © 2026 Geneva Serviços e Facilities. Todos os direitos reservados.
          </p>
          
          {/* Attribution */}
          <div className="flex items-center justify-center gap-2.5 text-sm text-white/70">
            <span className="text-xs uppercase tracking-[0.18em]">by:</span>

            <a
              href="https://ledmarketing.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              aria-label="LEDM"
            >
              <img
                src="/lovable-uploads/assinatura-ledm.png"
                alt="LEDM"
                className="h-7 w-auto"
              />
            </a>

            <span className="text-white/60 text-base font-light">/</span>

            <a
              href="https://mrsites.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              aria-label="Mr.Sites"
            >
              <img
                src="/lovable-uploads/mr-sites-logo.png"
                alt="Mr.Sites"
                className="h-7 w-auto"
              />
              <span className="font-montserrat text-[14px] font-semibold tracking-[0.08em] text-white">
                Mr.Sites
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}