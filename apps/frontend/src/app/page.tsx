import { Box, Heading, Text, Flex } from '@/components/ui'

export default function HomePage() {
  return (
    <Box className="container mx-auto px-4 py-12">
      <Flex direction="column" gap="6" align="center" className="max-w-3xl mx-auto">
        <Heading size="6" className="text-center">
          Welcome to Biniyog
        </Heading>
        <Text size="4" color="gray" className="text-center">
          A modern monorepo project built with Next.js and NestJS
        </Text>
        <Box className="mt-8">
          <Flex direction="column" gap="4" className="w-full">
            <Box className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <Heading size="4" className="mb-2">
                Frontend
              </Heading>
              <Text size="3" color="gray">
                Built with Next.js 14, React, TanStack Query, and Radix UI
                components. Follows modern architecture patterns with proper
                state management and component composition.
              </Text>
            </Box>
            <Box className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <Heading size="4" className="mb-2">
                Backend
              </Heading>
              <Text size="3" color="gray">
                Powered by NestJS with a modular architecture, service layer
                pattern, and DTO validation. RESTful API design with proper
                error handling.
              </Text>
            </Box>
            <Box className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <Heading size="4" className="mb-2">
                Architecture
              </Heading>
              <Text size="3" color="gray">
                This project follows strict architecture guidelines documented
                in the /docs directory. All code follows established patterns
                for maintainability and scalability.
              </Text>
            </Box>
          </Flex>
        </Box>
      </Flex>
    </Box>
  )
}

