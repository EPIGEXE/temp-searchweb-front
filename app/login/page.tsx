'use client'

import { useEffect } from 'react'

import { useRouter, useSearchParams } from 'next/navigation'

import { LoginForm } from '@/components/auth/LoginForm'
import { useAuthStore } from '@/stores/auth'

export default function LoginPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

    useEffect(() => {
        if (isAuthenticated) {
            const redirect = searchParams.get('redirect') || '/'
            router.push(redirect)
        }
    }, [isAuthenticated, router, searchParams])

    return (
        <main className="flex min-h-screen items-center justify-center bg-neutral-50 p-4">
            <LoginForm />
        </main>
    )
}
