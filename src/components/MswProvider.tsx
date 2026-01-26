'use client'

import { type ReactNode, useEffect, useState } from 'react'

interface MswProviderProps {
  children: ReactNode
}

export function MswProvider({ children }: MswProviderProps) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    async function init() {
      if (process.env.NODE_ENV === 'development') {
        const { initMocks } = await import('@/mocks')
        await initMocks()
      }
      setIsReady(true)
    }
    init()
  }, [])

  if (!isReady) {
    return null
  }

  return <>{children}</>
}
