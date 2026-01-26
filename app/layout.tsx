import type { Metadata } from 'next'

import { Header } from '@/components/layout/Header'
import { MswProvider } from '@/components/MswProvider'

import './globals.css'

export const metadata: Metadata = {
	title: 'SearchWeb - 자주 쓰는 링크 관리',
	description: '자주 사용하는 링크를 쉽게 관리하세요',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="ko">
			<head>
				<link
					rel="stylesheet"
					as="style"
					crossOrigin="anonymous"
					href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
				/>
			</head>
			<body className="antialiased">
				<MswProvider>
					<Header />
					<main>{children}</main>
				</MswProvider>
			</body>
		</html>
	)
}
