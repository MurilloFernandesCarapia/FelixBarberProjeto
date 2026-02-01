import { buildWhatsAppLink} from '../../siteConfig'

export default function WhatsAppFloat(){
    const whatsappHref = buildWhatsAppLink(
        'Olá! Vim pelo site da Felix Barbershop e gostaria de mais informações.'
    )
    
    return (
        <a 
        href = {whatsappHref}
        target="_blank"
        rel = "noreferrer"
        aria-label= "Falar no Whatsapp"
        className= "fixed bottom-6 right-6 z-50 animate-pulse"
        ><img src = "/assets/Whatsapp.png" alt = "WhatsApp" className = "h-14 w-14 md:h-16 md:w-16 drop-shadow-lg" /></a>
    )
}