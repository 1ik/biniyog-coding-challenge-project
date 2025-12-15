import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'soft' | 'ghost'
  size?: '1' | '2' | '3' | '4'
  radius?: 'none' | 'small' | 'medium' | 'large' | 'full'
  asChild?: boolean
}

const variantClasses = {
  solid:
    'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed',
  outline:
    'border border-gray-300 bg-transparent hover:bg-gray-50 active:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed',
  soft: 'bg-blue-100 text-blue-900 hover:bg-blue-200 active:bg-blue-300 disabled:opacity-50 disabled:cursor-not-allowed',
  ghost:
    'bg-transparent hover:bg-gray-100 active:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed',
}

const sizeClasses = {
  '1': 'px-2 py-1 text-xs',
  '2': 'px-3 py-1.5 text-sm',
  '3': 'px-4 py-2 text-base',
  '4': 'px-6 py-3 text-lg',
}

const radiusClasses = {
  none: 'rounded-none',
  small: 'rounded-sm',
  medium: 'rounded-md',
  large: 'rounded-lg',
  full: 'rounded-full',
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'solid',
      size = '3',
      radius = 'medium',
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          variantClasses[variant],
          sizeClasses[size],
          radiusClasses[radius],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }

