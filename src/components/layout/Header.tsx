'use client'

import { useEffect, useRef, useState } from 'react'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { ChevronDown, Settings, User } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)
    const router = useRouter()

    const user = {
        name: '김개발',
        email: 'dev@example.com',
        avatar: null,
        tag: 'Pro Member',
    }

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 fixed top-0 right-0 left-0 z-50 h-14 border-b backdrop-blur">
            <div className="flex h-full items-center justify-between px-6">
                <Link href="/" className="flex items-center gap-3">
                    <div className="bg-primary flex h-8 w-8 items-center justify-center rounded-lg">
                        <span className="text-primary-foreground text-sm font-bold">S</span>
                    </div>
                    <span className="text-lg font-semibold tracking-tight">SearchWeb</span>
                </Link>

                <div className="relative" ref={dropdownRef}>
                    <Button variant="ghost" size="sm" className="gap-2" onClick={() => setIsOpen(!isOpen)}>
                        <div className="bg-primary/10 flex h-7 w-7 items-center justify-center rounded-full">
                            <User className="text-primary h-4 w-4" />
                        </div>
                        <span className="hidden sm:inline">My Page</span>
                        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </Button>

                    {isOpen && (
                        <div className="bg-card absolute top-full right-0 mt-2 w-72 rounded-lg border p-4 shadow-lg">
                            <div className="flex items-center gap-3">
                                <div className="bg-primary/10 flex h-12 w-12 items-center justify-center rounded-full">
                                    <User className="text-primary h-6 w-6" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-medium">{user.name}</p>
                                    <p className="text-muted-foreground truncate text-sm">{user.email}</p>
                                </div>
                            </div>

                            <div className="mt-3">
                                <span className="bg-primary/10 text-primary inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium">
                                    {user.tag}
                                </span>
                            </div>

                            <div className="mt-4 border-t pt-4">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full gap-2"
                                    onClick={() => {
                                        setIsOpen(false)
                                        router.push('/my-page')
                                    }}
                                >
                                    <Settings className="h-4 w-4" />
                                    계정 관리
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}
