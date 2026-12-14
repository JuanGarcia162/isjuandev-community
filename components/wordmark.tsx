import { cn } from '@/lib/utils'

interface WordmarkProps {
  size?: 'sm' | 'lg'
  className?: string
}

/** Marca: burbuja de chat con la "j" de Juan, seguida del nombre. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('shrink-0', className)}>
      <path
        d="M16 2.5C8.3 2.5 2.5 8 2.5 15c0 3 1.1 5.7 2.9 7.8L4 29.2l6.6-2.4c1.7.7 3.5 1 5.4 1 7.7 0 13.5-5.6 13.5-12.8S23.7 2.5 16 2.5Z"
        fill="hsl(var(--primary))"
      />
      <circle cx="18.6" cy="9.6" r="2" fill="hsl(var(--secondary))" />
      <path
        d="M18.6 13.4v6.4c0 2.4-1.5 3.7-3.7 3.7-1.2 0-2.2-.4-3-1"
        fill="none"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Wordmark({ size = 'sm', className }: WordmarkProps) {
  return (
    <span
      className={cn(
        'font-display font-extrabold tracking-[-0.03em] inline-flex items-center gap-2 text-foreground',
        size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-[1.35rem]',
        className
      )}
    >
      <BrandMark className={size === 'lg' ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-7 w-7'} />
      <span>IsJuanDev</span>
    </span>
  )
}
