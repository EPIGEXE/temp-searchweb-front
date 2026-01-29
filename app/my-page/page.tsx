'use client'

import { useState } from 'react'

import { Key, LogOut, Mail, Trash2, User } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'

export default function MyPage() {
    const [user, setUser] = useState({
        name: '김개발',
        email: 'dev@example.com',
        tag: 'Pro Member',
    })

    return (
        <div className="bg-background min-h-screen">
            <Header />

            <div className="flex pt-14">
                <Sidebar />

                <main className="ml-[220px] flex-1 p-6">
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold tracking-tight">계정 관리</h1>
                        <p className="text-muted-foreground mt-1 text-sm">프로필 및 계정 설정을 관리합니다</p>
                    </div>

                    <div className="max-w-2xl space-y-6">
                        {/* 프로필 */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">프로필</CardTitle>
                                <CardDescription>프로필 정보를 수정합니다</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 flex h-16 w-16 items-center justify-center rounded-full">
                                        <User className="text-primary h-8 w-8" />
                                    </div>
                                    <div>
                                        <Button variant="outline" size="sm">
                                            이미지 변경
                                        </Button>
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">이름</label>
                                        <Input
                                            value={user.name}
                                            onChange={(e) => setUser({ ...user, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">이메일</label>
                                        <div className="flex items-center gap-2">
                                            <Mail className="text-muted-foreground h-4 w-4" />
                                            <span className="text-muted-foreground text-sm">{user.email}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">멤버십</label>
                                        <div>
                                            <span className="bg-primary/10 text-primary inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium">
                                                {user.tag}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Button>저장</Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 보안 */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">보안</CardTitle>
                                <CardDescription>비밀번호 및 보안 설정</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Key className="text-muted-foreground h-5 w-5" />
                                        <div>
                                            <p className="text-sm font-medium">비밀번호</p>
                                            <p className="text-muted-foreground text-xs">마지막 변경: 30일 전</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        변경
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 위험 영역 */}
                        <Card className="border-destructive/50">
                            <CardHeader>
                                <CardTitle className="text-destructive text-lg">위험 영역</CardTitle>
                                <CardDescription>계정 삭제 및 로그아웃</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <LogOut className="text-muted-foreground h-5 w-5" />
                                        <div>
                                            <p className="text-sm font-medium">로그아웃</p>
                                            <p className="text-muted-foreground text-xs">
                                                현재 세션에서 로그아웃합니다
                                            </p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        로그아웃
                                    </Button>
                                </div>

                                <Separator />

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Trash2 className="text-destructive h-5 w-5" />
                                        <div>
                                            <p className="text-destructive text-sm font-medium">계정 삭제</p>
                                            <p className="text-muted-foreground text-xs">
                                                모든 데이터가 영구적으로 삭제됩니다
                                            </p>
                                        </div>
                                    </div>
                                    <Button variant="destructive" size="sm">
                                        삭제
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </main>
            </div>
        </div>
    )
}
