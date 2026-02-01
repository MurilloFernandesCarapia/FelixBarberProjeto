import { useEffect, useMemo, useState } from 'react'
import Container from './primitives/Container'
import Button from './primitives/Button'

type Choice = 'accepted' | 'rejected'

const STORAGE_KEY = 'lb_cookie_consent_v1'

export default function CookieBanner() {
  const [open, setOpen] = useState(false)

  const saved = useMemo(() => {
    try {
      return (localStorage.getItem(STORAGE_KEY) as Choice | null) ?? null
    } catch {
      return null
    }
  }, [])

  useEffect(() => {
    if (!saved) setOpen(true)
  }, [saved])

  const choose = (choice: Choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice)
    } catch {
      // ignore
    }
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] pb-3">
      <Container>
        <div className="rounded-2xl border border-white/10 bg-black/70 p-4 backdrop-blur-xl md:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl text-sm leading-relaxed text-white/75">
              Este site pode usar cookies e coletar dados para melhorar sua experiência e permitir o
              envio de mensagens. Você pode aceitar ou recusar. Leia nossa{' '}
              <a href="#privacidade" className="text-white underline underline-offset-4">
                Política de Privacidade
              </a>
              .
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Button variant="secondary" onClick={() => choose('rejected')}>
                Recusar
              </Button>
              <Button onClick={() => choose('accepted')}>Aceitar</Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

