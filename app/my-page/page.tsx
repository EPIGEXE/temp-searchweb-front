'use client'

import { useEffect, useState } from 'react'

import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuthStore } from '@/stores/auth'

export default function MyPagePage() {
    const router = useRouter()
    const { isAuthenticated, user, logout } = useAuthStore()

    const [nickname, setNickname] = useState('')
    const [description, setDescription] = useState('')
    const [tags, setTags] = useState('')

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login')
            return
        }
        if (user) {
            setNickname(user.nickname || '')
            setDescription(user.description || '')
            setTags(user.tags?.join(', ') || '')
        }
    }, [isAuthenticated, user, router])

    if (!isAuthenticated || !user) {
        return null
    }

    const handleSave = async () => {
        // TODO: API 연동
        alert('저장되었습니다 (모킹)')
    }

    const handleWithdraw = async () => {
        if (confirm('정말 탈퇴하시겠습니까?')) {
            await logout()
            router.push('/')
        }
    }

    return (
        <div className="mx-auto max-w-2xl p-4">
            <h1 className="mb-6 text-2xl font-bold">계정관리</h1>

            <div className="rounded-lg border border-neutral-200 p-6">
                {/* Profile Image */}
                <div className="mb-6 flex justify-center">
                    <div className="relative">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-neutral-200 text-2xl">
                            {user.nickname?.charAt(0) || '?'}
                        </div>
                        <button className="absolute bottom-0 right-0 rounded-full border border-neutral-300 bg-white p-1.5 text-sm">
                            📷
                        </button>
                    </div>
                </div>

                {/* Form Fields */}
                <div className="flex flex-col gap-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-neutral-700">ID (연동 계정)</label>
                        <p className="text-sm text-neutral-600">{user.email}</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex-1">
                            <Input label="닉네임" value={nickname} onChange={(e) => setNickname(e.target.value)} />
                        </div>
                        <button className="mt-6 text-neutral-400 hover:text-neutral-600">✎</button>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex-1">
                            <Input label="설명" value={description} onChange={(e) => setDescription(e.target.value)} />
                        </div>
                        <button className="mt-6 text-neutral-400 hover:text-neutral-600">✎</button>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex-1">
                            <Input label="TAGs" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="쉼표로 구분" />
                        </div>
                        <button className="mt-6 text-neutral-400 hover:text-neutral-600">✎</button>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex justify-between">
                    <Button variant="outline" onClick={handleWithdraw}>
                        회원 탈퇴
                    </Button>
                    <Button onClick={handleSave}>저장</Button>
                </div>
            </div>
        </div>
    )
}
