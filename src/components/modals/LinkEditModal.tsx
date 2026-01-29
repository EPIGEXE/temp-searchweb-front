'use client'

import { useEffect, useState } from 'react'

import { Link2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

interface Link {
    id: string
    title: string
    url: string
    description: string
}

interface LinkEditModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    link: Link | null
    onSubmit: (id: string, data: { title: string; url: string; description: string }) => void
}

export function LinkEditModal({ open, onOpenChange, link, onSubmit }: LinkEditModalProps) {
    const [title, setTitle] = useState('')
    const [url, setUrl] = useState('')
    const [description, setDescription] = useState('')

    useEffect(() => {
        if (link) {
            setTitle(link.title)
            setUrl(link.url)
            setDescription(link.description)
        }
    }, [link])

    const handleSubmit = () => {
        if (link && title.trim() && url.trim()) {
            onSubmit(link.id, {
                title: title.trim(),
                url: url.trim(),
                description: description.trim(),
            })
            onOpenChange(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-lg">
                            <Link2 className="text-primary h-5 w-5" />
                        </div>
                        <div>
                            <DialogTitle>링크 편집</DialogTitle>
                            <DialogDescription>링크 정보를 수정합니다</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">제목</label>
                        <Input
                            placeholder="링크 제목"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">URL</label>
                        <Input placeholder="https://example.com" value={url} onChange={(e) => setUrl(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">설명 (선택)</label>
                        <Input
                            placeholder="링크에 대한 간단한 설명"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        취소
                    </Button>
                    <Button onClick={handleSubmit} disabled={!title.trim() || !url.trim()}>
                        저장
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
