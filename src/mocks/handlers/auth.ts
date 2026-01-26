import { HttpResponse, http } from 'msw'

import type { User } from '@/types'

interface LoginRequest {
    email: string
    password: string
}

const mockUser: User = {
    id: '1',
    email: 'test@example.com',
    nickname: '박가든',
    description: '링크 수집가 박가든입니다.',
    tags: ['링크', '생산성', '드럼', '밴드'],
    profileImage: undefined,
}

export const authHandlers = [
    http.post('/api/auth/login', async ({ request }) => {
        const body = (await request.json()) as LoginRequest

        if (body.email === 'test@example.com' && body.password === 'password123') {
            return HttpResponse.json({
                user: mockUser,
                token: 'mock-jwt-token',
            })
        }

        return HttpResponse.json({ message: '이메일 또는 비밀번호가 올바르지 않습니다.' }, { status: 401 })
    }),

    http.post('/api/auth/logout', () => {
        return HttpResponse.json({ success: true })
    }),

    http.get('/api/auth/me', ({ request }) => {
        const authHeader = request.headers.get('Authorization')

        if (authHeader === 'Bearer mock-jwt-token') {
            return HttpResponse.json({ user: mockUser })
        }

        return HttpResponse.json({ message: '인증되지 않은 사용자입니다.' }, { status: 401 })
    }),

    http.put('/api/auth/me', async ({ request }) => {
        const authHeader = request.headers.get('Authorization')

        if (authHeader !== 'Bearer mock-jwt-token') {
            return HttpResponse.json({ message: '인증되지 않은 사용자입니다.' }, { status: 401 })
        }

        const body = (await request.json()) as Partial<User>
        const updatedUser = { ...mockUser, ...body }

        return HttpResponse.json({ user: updatedUser })
    }),
]
