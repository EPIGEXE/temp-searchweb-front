'use client'

import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { type LoginFormData, loginSchema } from '@/schemas/auth'
import { useAuthStore } from '@/stores/auth'

export function LoginForm() {
	const { login, isLoading, error, clearError } = useAuthStore()

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
	})

	const onSubmit = async (data: LoginFormData) => {
		clearError()
		await login(data.email, data.password)
	}

	return (
		<div className="w-full max-w-md">
			<div className="rounded-lg border border-neutral-200 bg-white p-8 shadow-sm">
				<h1 className="mb-6 text-2xl font-bold text-neutral-900">로그인</h1>

				<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
					<Input
						id="email"
						type="email"
						label="이메일"
						placeholder="email@example.com"
						error={errors.email?.message}
						{...register('email')}
					/>

					<Input
						id="password"
						type="password"
						label="비밀번호"
						placeholder="비밀번호를 입력하세요"
						error={errors.password?.message}
						{...register('password')}
					/>

					{error && <p className="text-sm text-red-500">{error}</p>}

					<Button type="submit" isLoading={isLoading} className="mt-2">
						로그인
					</Button>
				</form>

				<p className="mt-4 text-center text-sm text-neutral-500">
					테스트 계정: test@example.com / password123
				</p>
			</div>
		</div>
	)
}
