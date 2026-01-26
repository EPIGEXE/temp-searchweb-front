'use client'

import { useEffect, useState } from 'react'

import * as Dialog from '@radix-ui/react-dialog'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useFoldersStore } from '@/stores/folders'
import type { Link } from '@/types'

interface EditLinkModalProps {
    isOpen: boolean
    onClose: () => void
    link: Link | null
}

export function EditLinkModal({ isOpen, onClose, link }: EditLinkModalProps) {
    const { folders, updateLink } = useFoldersStore()

    const [name, setName] = useState('')
    const [url, setUrl] = useState('')
    const [folderId, setFolderId] = useState('')
    const [description, setDescription] = useState('')
    const [keywords, setKeywords] = useState('')

    useEffect(() => {
        if (link) {
            setName(link.name)
            setUrl(link.url)
            setFolderId(link.folderId)
            setDescription(link.description)
            setKeywords(link.keywords.join(', '))
        }
    }, [link])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!link || !name || !url) return

        await updateLink(link.id, {
            name,
            url,
            folderId,
            description,
            keywords: keywords
                .split(',')
                .map((k) => k.trim())
                .filter(Boolean),
        })

        onClose()
    }

    return (
        <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl">
                    <Dialog.Title className="mb-4 text-lg font-bold">링크 수정</Dialog.Title>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <Input
                            label="링크 이름*"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="링크 이름을 입력하세요"
                        />

                        <Input label="URL*" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" />

                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-neutral-700">폴더</label>
                            <select
                                value={folderId}
                                onChange={(e) => setFolderId(e.target.value)}
                                className="h-10 rounded-md border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                            >
                                {folders.map((folder) => (
                                    <option key={folder.id} value={folder.id}>
                                        {folder.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Input
                            label="설명"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="설명을 입력하세요"
                        />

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
