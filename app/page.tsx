'use client'

import { useEffect } from 'react'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/stores/auth'

export default function HomePage() {
    const router = useRouter()
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

    useEffect(() => {
        if (isAuthenticated) {
            router.push('/my-links')
        }
    }, [isAuthenticated, router])

    if (isAuthenticated) {
        return null
    }

    return (
        <div className="flex min-h-[calc(100vh-57px)] flex-col items-center justify-center">
            <div className="text-center">
                <h1 className="mb-4 text-4xl font-bold">Landing Page</h1>
                <p className="mb-8 text-neutral-600">searchweb 시작하기</p>

                <div className="flex flex-col gap-3">
                    <Link href="/login">
                        <Button className="w-48">searchweb 시작하기</Button>
                    </Link>
                    <Link href="/login">
                        <Button variant="outline" className="w-48">
                            로그인
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
