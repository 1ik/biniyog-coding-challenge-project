import * as React from 'react'
import { Text, TextProps } from './text'
import { cn } from '@/lib/utils'

export interface HeadingProps extends Omit<TextProps, 'as' | 'size'> {
  size?: '1' | '2' | '3' | '4' | '5' | '6'
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

const sizeMap = {
  '1': '6',
  '2': '5',
  '3': '4',
  '4': '3',
  '5': '2',
  '6': '1',
} as const

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, size = '3', as, weight = 'bold', ...props }, ref) => {
    const headingTag = as || (`h${size}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')
    const textSize = sizeMap[size] as TextProps['size']

    return (
      <Text
        as={headingTag}
        ref={ref}
        size={textSize}
        weight={weight}
        className={cn('', className)}
        {...props}
      />
    )
  }
)
Heading.displayName = 'Heading'

export { Heading }

