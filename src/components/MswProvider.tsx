'use client'

import { type ReactNode, useEffect, useState } from 'react'

export function MswProvider({ children }: { children: ReactNode }) {
    const [isReady, setIsReady] = useState(false)

    useEffect(() => {
        async function initMsw() {
            if (process.env.NODE_ENV === 'development') {
                const { initMocks } = await import('@/mocks')
                await initMocks()
            }
            setIsReady(true)
        }
        initMsw()
    }, [])

    if (!isReady) {
        return null
    }

    return <>{children}</>
}
