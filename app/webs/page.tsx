'use client'

import { useEffect } from 'react'

import { cn } from '@/lib/cn'
import { useWebsStore } from '@/stores/webs'

export default function WebsPage() {
    const { categories, links, selectedCategoryId, fetchCategories, fetchLinks, selectCategory } = useWebsStore()

    useEffect(() => {
        fetchCategories()
        fetchLinks()
    }, [fetchCategories, fetchLinks])

    return (
        <div className="mx-auto max-w-6xl p-4">
            <h1 className="mb-6 text-2xl font-bold">Webs</h1>

            {/* Category Tabs */}
            <div className="mb-6 flex flex-wrap gap-2">
                {categories.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => selectCategory(category.id)}
                        className={cn(
                            'rounded-full border px-4 py-1.5 text-sm transition-colors',
                            selectedCategoryId === category.id
                                ? 'border-neutral-900 bg-neutral-900 text-white'
                                : 'border-neutral-300 hover:border-neutral-400'
                        )}
                    >
                        {category.name}
                    </button>
                ))}
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-3 gap-4">
                {links.map((link) => (
                    <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-neutral-200 p-4 hover:border-neutral-400"
                    >
                        <h3 className="mb-1 font-medium">{link.name}</h3>
                        <p className="text-sm text-neutral-600">{link.description}</p>
                    </a>
                ))}
            </div>

            {links.length === 0 && <p className="py-8 text-center text-neutral-500">링크가 없습니다</p>}
        </div>
    )
}
