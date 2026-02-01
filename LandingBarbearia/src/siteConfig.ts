/** Label do plano selecionado (ex.: "Corte Elite Cabelo - Bronze") — usado no agendamento/WhatsApp */
export type SelectedPlanLabel = string

export const SITE = {
  brand: {
    name: 'Felix Barbershop',
    tagline: 'A Sua Última Barbearia',
  },

  
  whatsapp: {
    phoneE164Digits: '5511979993142',
    defaultMessage: 'Olá! Gostaria de agendar um horário na Felix Barbershop.',
  },

  
  hero: {
    videoUrl: '/videos/Felix.mp4' as string,
  },

  
  highlights: {
    backgroundImageUrl: '/assets/BackgroundHigh.png' as string,
  },

  tour360: {
    embedUrl: 'https://www.google.com/maps/embed?pb=!4v1769891596719!6m8!1m7!1sCAoSHENJQUJJaEMzR3FkVnBRRGJjbkpxZkxIaE80dW8.!2m2!1d-23.72772917461592!2d-46.56519938361364!3f297.46566090859585!4f-8.590384279688138!5f0.7820865974627469' as string,
  },

  social: {
    instagramUrl: '' as string,
  },

  footer: {
    address: 'Endereço',
    whatsappLabel: 'WhatsApp',
    instagramLabel: 'Instagram',
    hours: 'Horários',
  },

  
  trabalheConosco: {
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScbw7YduHMbwkp2wsl4gATiIbCNkE7Pdl4g16JHUXw_iO1p7g/viewform' as string,
  },

  /** Seção Quem somos — imagem e texto. Coloque a foto em public/assets/ e use ex: '/assets/foto4.png'. */
  quemSomos: {
    imageUrl: '/assets/foto4.png' as string,
    quote: 'Mais do que um corte, um ritual de estilo e presença.',
    story:
      'A Felix Barbershop nasceu da vontade de oferecer uma experiência completa: ambiente pensado, equipe qualificada e um padrão de atendimento que transforma a ida à barbearia em um momento único. Acreditamos que cada cliente merece sair não só com o visual em dia, mas com a confiança de quem cuida de si.',
    valores: ['Técnica e tradição', 'Atendimento humanizado', 'Ambiente premium', 'Compromisso com resultado'] as const,
  },
} as const

export function buildWhatsAppLink(message: string) {
  const phone = SITE.whatsapp.phoneE164Digits
  const text = encodeURIComponent(message)
  return `https://wa.me/${phone}?text=${text}`
}

