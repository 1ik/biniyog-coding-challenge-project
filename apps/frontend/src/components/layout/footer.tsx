import { Box, Flex, Text } from '@/components/ui'

export function Footer() {
  return (
    <Box as="footer" className="border-t border-gray-200 bg-gray-50 mt-auto">
      <Box className="container mx-auto px-4 py-6">
        <Flex direction="column" gap="2" align="center">
          <Text size="2" color="gray">
            © {new Date().getFullYear()} Biniyog. All rights reserved.
          </Text>
          <Text size="1" color="gray">
            Built with Next.js, NestJS, and Radix UI
          </Text>
        </Flex>
      </Box>
    </Box>
  )
}

