import type { PropsWithChildren } from 'react'

type ContainerProps = PropsWithChildren<{
  className?: string
}>

export default function Container({ className, children }: ContainerProps) {
  return (
    <div className={['mx-auto w-full max-w-6xl px-4 md:px-6', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}

