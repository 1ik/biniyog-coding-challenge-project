'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Box, Flex, Button, Heading } from '@/components/ui'

export function Header() {
  const pathname = usePathname()

  return (
    <Box as="header" className="border-b border-gray-200 bg-white">
      <Flex
        className="container mx-auto px-4 py-4"
        justify="between"
        align="center"
      >
        <Heading size="4" as="h1">
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Biniyog
          </Link>
        </Heading>
        <Flex gap="4" align="center">
          <Link href="/">
            <Button
              variant={pathname === '/' ? 'soft' : 'ghost'}
              size="2"
            >
              Home
            </Button>
          </Link>
          <Link href="/about">
            <Button
              variant={pathname === '/about' ? 'soft' : 'ghost'}
              size="2"
            >
              About
            </Button>
          </Link>
        </Flex>
      </Flex>
    </Box>
  )
}

