import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils'

export interface BoxProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean
  as?: React.ElementType
}

const Box = React.forwardRef<HTMLElement, BoxProps>(
  ({ className, asChild = false, as: Component = 'div', ...props }, ref) => {
    const Comp = asChild ? Slot : Component
    return <Comp ref={ref} className={cn('', className)} {...props} />
  }
)
Box.displayName = 'Box'

export { Box }

