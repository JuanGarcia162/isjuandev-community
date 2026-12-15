import { cn } from '@/lib/utils'

interface WordmarkProps {
  size?: 'sm' | 'lg'
  className?: string
}

export function Wordmark({ size = 'sm', className }: WordmarkProps) {
  return (
    <span
      className={cn(
        'font-display font-semibold tracking-[-0.03em] inline-flex items-center text-foreground',
        size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-[1.35rem]',
        className
      )}
    >
      IsJuanDev
    </span>
  )
}
