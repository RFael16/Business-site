import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'

export const metadata: Metadata = {
  title: 'Rafael & Layza | Sites e Tráfego que Convertem',
  description: 'Criação de páginas que vendem + tráfego pago estratégico.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body
        className="
          bg-gradient-to-b from-white to-gray-50
          dark:from-black dark:via-gray-900 dark:to-black
          text-gray-800 dark:text-yellow-400
          min-h-screen flex flex-col transition-colors duration-300
        "
      >
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
