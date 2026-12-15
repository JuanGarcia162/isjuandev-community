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
        size === 'lg' ? 'text-4xl sm:text-5xl' : 'text-[1.35rem]',
        className,
      )}
    >
      isJuanDev
    </span>
  )
}
