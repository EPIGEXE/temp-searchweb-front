'use client'

import { useEffect, useRef, useState } from 'react'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

import { cn } from '@/lib/cn'
import { useAuthStore } from '@/stores/auth'

export function Header() {
    const pathname = usePathname()
    const router = useRouter()
    const { isAuthenticated, user, logout } = useAuthStore()
    const [isMyPageOpen, setIsMyPageOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    const navItems = [
        { href: '/my-links', label: 'My links', requiresAuth: true },
        { href: '/webs', label: 'Webs', requiresAuth: false },
    ]

    // 외부 클릭시 드롭다운 닫기
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsMyPageOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleLogout = async () => {
        await logout()
        setIsMyPageOpen(false)
        router.push('/')
    }

    return (
        <header className="border-b border-neutral-200 bg-white">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-xl font-bold">
                        Searchweb
                    </Link>

                    <nav className="flex gap-6">
                        {navItems.map((item) => {
                            if (item.requiresAuth && !isAuthenticated) {
                                return (
                                    <Link
                                        key={item.href}
                                        href={`/login?redirect=${item.href}`}
                                        className="text-sm text-neutral-600 hover:text-neutral-900"
                                    >
                                        {item.label}
                                    </Link>
                                )
                            }
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        'text-sm hover:text-neutral-900',
                                        pathname === item.href ? 'font-medium text-neutral-900' : 'text-neutral-600'
                                    )}
                                >
                                    {item.label}
                                </Link>
                            )
                        })}
                    </nav>
                </div>

                <div className="relative" ref={dropdownRef}>
                    {isAuthenticated ? (
                        <>
                            <button
                                onClick={() => setIsMyPageOpen(!isMyPageOpen)}
                                className="rounded border border-neutral-300 px-4 py-1.5 text-sm hover:bg-neutral-50"
                            >
                                My page
                            </button>

                            {isMyPageOpen && (
                                <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-lg border border-neutral-200 bg-white p-4 shadow-lg">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 text-sm font-medium">
                                            {user?.nickname?.charAt(0) || '?'}
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <p className="truncate text-sm font-medium">{user?.nickname}</p>
                                            <p className="truncate text-xs text-neutral-500">{user?.email}</p>
                                        </div>
                                    </div>

                                    {user?.description && <p className="mb-2 text-xs text-neutral-600">{user.description}</p>}

                                    {user?.tags && user.tags.length > 0 && (
                                        <p className="mb-3 text-xs text-neutral-500">{user.tags.map((tag) => `#${tag}`).join(' ')}</p>
                                    )}

                                    <div className="flex flex-col gap-2">
                                        <Link
                                            href="/my-page"
                                            onClick={() => setIsMyPageOpen(false)}
                                            className="block rounded bg-neutral-100 px-3 py-2 text-center text-sm hover:bg-neutral-200"
                                        >
                                            계정관리
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="rounded border border-neutral-300 px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-50"
                                        >
                                            로그아웃
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <Link href="/login" className="rounded border border-neutral-300 px-4 py-1.5 text-sm hover:bg-neutral-50">
                            로그인
                        </Link>
                    )}
                </div>
            </div>
        </header>
    )
}
