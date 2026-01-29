import type { Metadata } from 'next'

import { MswProvider } from '@/components/MswProvider'

import './globals.css'

export const metadata: Metadata = {
    title: 'SearchWeb',
    description: '링크를 큐레이션하는 새로운 방식',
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
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;500&display=swap"
                />
            </head>
            <body>
                <MswProvider>{children}</MswProvider>
            </body>
        </html>
    )
}
