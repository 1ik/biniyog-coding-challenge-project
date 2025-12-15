'use client'

import { Box, Heading, Text, Flex } from '@radix-ui/themes'

export default function AboutPage() {
  return (
    <Box className="container mx-auto px-4 py-12">
      <Flex direction="column" gap="6" className="max-w-3xl mx-auto">
        <Heading size="6">About Biniyog</Heading>
        <Text size="4" color="gray">
          This is a coding challenge project demonstrating a modern monorepo
          architecture with best practices.
        </Text>
        <Box className="mt-4">
          <Heading size="4" className="mb-3">
            Technology Stack
          </Heading>
          <Flex direction="column" gap="3">
            <Box>
              <Text size="3" weight="semibold" className="mb-1">
                Frontend Technologies
              </Text>
              <Text size="2" color="gray">
                • Next.js 14 with App Router
                <br />
                • React 18 with TypeScript
                <br />
                • TanStack Query for data fetching
                <br />
                • Radix UI for accessible components
                <br />
                • Tailwind CSS for styling
              </Text>
            </Box>
            <Box>
              <Text size="3" weight="semibold" className="mb-1">
                Backend Technologies
              </Text>
              <Text size="2" color="gray">
                • NestJS framework
                <br />
                • TypeScript
                <br />
                • Class Validator for DTOs
                <br />
                • Modular architecture
                <br />
                • RESTful API design
              </Text>
            </Box>
            <Box>
              <Text size="3" weight="semibold" className="mb-1">
                Development Tools
              </Text>
              <Text size="2" color="gray">
                • pnpm for package management
                <br />
                • Monorepo workspace structure
                <br />
                • TypeScript for type safety
                <br />
                • ESLint for code quality
              </Text>
            </Box>
          </Flex>
        </Box>
        <Box className="mt-6">
          <Heading size="4" className="mb-3">
            Architecture Principles
          </Heading>
          <Text size="3" color="gray">
            This project follows strict architecture guidelines that emphasize:
          </Text>
          <Flex direction="column" gap="2" className="mt-3">
            <Text size="2" color="gray">
              • Separation of concerns between frontend and backend
            </Text>
            <Text size="2" color="gray">
              • Consistent patterns across the codebase
            </Text>
            <Text size="2" color="gray">
              • Type-safe development with TypeScript
            </Text>
            <Text size="2" color="gray">
              • Accessible UI components with Radix UI
            </Text>
            <Text size="2" color="gray">
              • Proper error handling and loading states
            </Text>
          </Flex>
        </Box>
      </Flex>
    </Box>
  )
}

