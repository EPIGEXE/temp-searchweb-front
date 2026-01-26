'use client'

import { useEffect, useState } from 'react'

import * as Dialog from '@radix-ui/react-dialog'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useFoldersStore } from '@/stores/folders'

interface AddLinkModalProps {
    isOpen: boolean
    onClose: () => void
    defaultFolderId?: string
}

export function AddLinkModal({ isOpen, onClose, defaultFolderId }: AddLinkModalProps) {
    const { folders, addLink } = useFoldersStore()

    const [name, setName] = useState('')
    const [url, setUrl] = useState('')
    const [folderId, setFolderId] = useState(defaultFolderId || '')
    const [description, setDescription] = useState('')
    const [keywords, setKeywords] = useState('')

    useEffect(() => {
        if (isOpen && defaultFolderId) {
            setFolderId(defaultFolderId)
        }
    }, [isOpen, defaultFolderId])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!name || !url) return

        await addLink({
            name,
            url,
            folderId: folderId || folders[0]?.id || '',
            description,
            keywords: keywords
                .split(',')
                .map((k) => k.trim())
                .filter(Boolean),
        })

        setName('')
        setUrl('')
        setFolderId('')
        setDescription('')
        setKeywords('')
        onClose()
    }

    const handleAutoFill = () => {
        // 자동 채우기 로직 (실제로는 URL 메타데이터 파싱)
        if (url) {
            setDescription('자동 생성된 설명')
            setKeywords('자동, 키워드')
        }
    }

    return (
        <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl">
                    <Dialog.Title className="mb-4 text-lg font-bold">링크 추가</Dialog.Title>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <Input
                            label="링크 이름*"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="링크 이름을 입력하세요"
                        />

                        <Input label="URL*" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" />

                        <Button type="button" variant="outline" onClick={handleAutoFill} className="self-start">
                            자동 채우기
                        </Button>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-neutral-700">폴더</label>
                            <select
                                value={folderId}
                                onChange={(e) => setFolderId(e.target.value)}
                                className="h-10 rounded-md border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                            >
                                <option value="">Select</option>
                                {folders.map((folder) => (
                                    <option key={folder.id} value={folder.id}>
                                        {folder.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Input label="설명" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="설명을 입력하세요" />

                        <Input
                            label="키워드"
                            value={keywords}
                            onChange={(e) => setKeywords(e.target.value)}
                            placeholder="쉼표로 구분 (예: 디자인, UI)"
                        />

                        <div className="mt-2 flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={onClose}>
                                취소
                            </Button>
                            <Button type="submit">저장</Button>
                        </div>
                    </form>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
