# Cursor AI Instructions

This file provides instructions for AI agents working on this project.

## 📋 Mandatory Guidelines

**ALWAYS** follow the architecture guidelines documented in `/docs`. These are not suggestions - they are required patterns for this project.

## 🔍 Discovery Process

When starting work on this project:

1. **First**: Read `/docs/README.md` to understand the architecture
2. **Then**: Read the relevant section (frontend or backend)
3. **Finally**: Reference specific guides as needed

## 📚 Documentation Structure

- `/docs/README.md` - Main entry point
- `/docs/frontend/` - All frontend patterns
- `/docs/backend/` - All backend patterns

## ⚠️ Critical Rules

### Frontend
- Use TanStack Query for ALL API calls
- Use Radix UI components (never native HTML for styled components)
- Use URL state for bookmarkable state
- Always implement loading/error/empty states

### Backend
- Business logic in services, not controllers
- Always use DTOs with validation
- Follow feature-based module structure
- Keep controllers thin

## 🎯 Code Examples

Reference `/docs/frontend/examples.md` and the backend documentation for complete implementation examples.

## 🔄 Consistency

Maintain consistency with:
- Existing code patterns
- Documentation examples
- Architecture principles

---

**Remember**: When in doubt, check `/docs` first!

