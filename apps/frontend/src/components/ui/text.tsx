import * as React from 'react'
import { Box, BoxProps } from './box'
import { cn } from '@/lib/utils'

export interface TextProps extends BoxProps {
  size?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
  weight?: 'normal' | 'medium' | 'semibold' | 'bold'
  color?: 'default' | 'gray' | 'red' | 'green' | 'blue'
  as?: 'p' | 'span' | 'div' | 'label'
}

const sizeClasses = {
  '1': 'text-xs',
  '2': 'text-sm',
  '3': 'text-base',
  '4': 'text-lg',
  '5': 'text-xl',
  '6': 'text-2xl',
  '7': 'text-3xl',
  '8': 'text-4xl',
  '9': 'text-5xl',
}

const weightClasses = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
}

const colorClasses = {
  default: 'text-gray-900 dark:text-gray-100',
  gray: 'text-gray-600 dark:text-gray-400',
  red: 'text-red-600 dark:text-red-400',
  green: 'text-green-600 dark:text-green-400',
  blue: 'text-blue-600 dark:text-blue-400',
}

const Text = React.forwardRef<HTMLElement, TextProps>(
  (
    {
      className,
      size = '3',
      weight = 'normal',
      color = 'default',
      as = 'p',
      ...props
    },
    ref
  ) => {
    return (
      <Box
        as={as}
        ref={ref}
        className={cn(
          sizeClasses[size],
          weightClasses[weight],
          colorClasses[color],
          className
        )}
        {...props}
      />
    )
  }
)
Text.displayName = 'Text'

export { Text }

