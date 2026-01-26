# Claude Coding Rules

## Prohibited

### 1. No Barrel Exports

- Do not use `index.ts` for simple re-exports
- Import directly from source files
- Reason: Hurts Vite tree-shaking and bundling performance

```typescript
// Good
// Import directly from source
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

// Bad
// components/ui/index.ts
export * from './Button'
export * from './Input'
```

Exception: `index.ts` is allowed when it contains actual logic (e.g., combining handlers, initialization)

### 2. Production-Quality Code Only

- No short-term or temporary solutions
- Always suggest better alternatives when available
- Consider scalability and maintainability

### 3. Proactive Suggestions Required

- Suggest libraries if they help achieve the goal
- Request more information from user when needed
- Clarify unclear requirements before proceeding
