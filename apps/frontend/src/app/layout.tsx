import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { QueryProvider } from '@/providers/query-provider'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Flex, Box } from '@/components/ui'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Biniyog - Coding Challenge',
  description: 'A Next.js and NestJS monorepo project',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryProvider>
          <Flex direction="column" className="min-h-screen">
            <Header />
            <Box as="main" className="flex-1">
              {children}
            </Box>
            <Footer />
          </Flex>
        </QueryProvider>
      </body>
    </html>
  )
}

