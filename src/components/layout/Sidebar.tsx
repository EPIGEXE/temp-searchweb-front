'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Bookmark, Compass, Settings } from 'lucide-react'

import { Button } from '@/components/ui/button'

const menuItems = [
    { icon: Bookmark, label: 'My Links', href: '/', description: '내가 모은 링크' },
    { icon: Compass, label: 'Webs', href: '/webs', description: '추천 사이트' },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <aside className="bg-muted/30 fixed top-14 left-0 flex h-[calc(100vh-56px)] w-[220px] flex-col border-r">
            <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-1">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link key={item.href} href={item.href}>
                                <Button
                                    variant={isActive ? 'secondary' : 'ghost'}
                                    className="w-full justify-start gap-3 px-3"
                                >
                                    <item.icon className="h-4 w-4" />
                                    <span className="flex-1 text-left">{item.label}</span>
                                </Button>
                            </Link>
                        )
                    })}
                </div>
            </div>

            <div className="border-t p-4">
                <Button variant="ghost" className="text-muted-foreground w-full justify-start gap-2">
                    <Settings className="h-4 w-4" />
                    설정
                </Button>
            </div>
        </aside>
    )
}
