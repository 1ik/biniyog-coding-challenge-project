import * as React from 'react'
import { Box, BoxProps } from './box'
import { cn } from '@/lib/utils'

export interface FlexProps extends BoxProps {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  align?: 'start' | 'end' | 'center' | 'stretch' | 'baseline'
  justify?: 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly'
  gap?: string | number
  wrap?: 'wrap' | 'nowrap' | 'wrap-reverse'
}

const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  (
    {
      className,
      direction = 'row',
      align,
      justify,
      gap,
      wrap,
      style,
      ...props
    },
    ref
  ) => {
    const alignItemsMap: Record<NonNullable<FlexProps['align']>, React.CSSProperties['alignItems']> =
      {
        start: 'flex-start',
        end: 'flex-end',
        center: 'center',
        stretch: 'stretch',
        baseline: 'baseline',
      }

    const justifyContentMap: Record<
      NonNullable<FlexProps['justify']>,
      React.CSSProperties['justifyContent']
    > = {
      start: 'flex-start',
      end: 'flex-end',
      center: 'center',
      between: 'space-between',
      around: 'space-around',
      evenly: 'space-evenly',
    }

    const flexStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: direction,
      alignItems: align ? alignItemsMap[align] : undefined,
      justifyContent: justify ? justifyContentMap[justify] : undefined,
      gap: typeof gap === 'number' ? `${gap * 0.25}rem` : gap,
      flexWrap: wrap,
      ...style,
    }

    return (
      <Box
        ref={ref}
        className={cn('', className)}
        style={flexStyle}
        {...props}
      />
    )
  }
)
Flex.displayName = 'Flex'

export { Flex }

