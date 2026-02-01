import Button from './primitives/Button'
import { buildWhatsAppLink } from '../siteConfig'

export default function FloatingBookButton() {
  const whatsappHref = buildWhatsAppLink('Olá! Gostaria de agendar um serviço na Felix Barbershop.')

  return (
    <div className="fixed right-4 z-[95] bottom-24 sm:bottom-6">
      <a href={whatsappHref} target="_blank" rel="noreferrer noopener" className="inline-flex">
        <Button className="shadow-[0_24px_90px_rgba(76,166,118,0.35)]">AGENDAR</Button>
      </a>
    </div>
  )
}

