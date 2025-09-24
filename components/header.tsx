'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Home, User, Mail } from 'lucide-react'

export function Header() {
  const [isDark, setIsDark] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const html = document.documentElement
      if (isDark) {
        html.classList.add('dark')
      } else {
        html.classList.remove('dark')
      }
    }
  }, [isDark])

  function toggleDark() {
    setIsDark(prev => !prev)
  }

  return (
    <header className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo + dark toggle */}
        <div className="flex items-center space-x-4">
          <Link
            href="/"
            className="text-xl font-bold text-blue-700 dark:text-white transition-colors duration-300"
          >
            Rafael & Layza
          </Link>
          <button
            onClick={toggleDark}
            aria-label="Alternar modo escuro"
            className="px-2 py-1 rounded-lg border border-gray-400 dark:border-yellow-600 text-gray-700 dark:text-yellow-400 hover:bg-gray-100 dark:hover:bg-yellow-900 transition-colors duration-300 focus:outline-none focus:ring-1.2 focus:ring-yellow-100"
          >
            {isDark ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="inline"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="inline"
              >
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>
        </div>

        {/* Menu desktop */}
        <nav className="hidden md:flex space-x-6 font-medium transition duration-300">
  <Link
    href="/"
    className="text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded
               hover:scale-105 transform transition duration-300"
  >
    Home
  </Link>
  <Link
    href="/sobre"
    className="text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded
               hover:scale-105 transform transition duration-300"
  >
    Sobre
  </Link>
  <Link
    href="/contato"
    className="text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded
               hover:scale-105 transform transition duration-300"
  >
    Contato
  </Link>
</nav>


        {/* Menu mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="md:hidden p-2"
              aria-label="Abrir menu"
            >
              {/* Ícone hamburguer */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-blue-700 dark:text-yellow-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="bg-white dark:bg-black">
  <div className="py-6 px-6 space-y-6">
    {/* Título do menu */}
    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Menu</h2>

    {/* Links do menu */}
    <div className="grid gap-4">
      <Link
        href="/"
        className="flex items-center gap-2 text-base font-medium text-black dark:text-white hover:opacity-90 transition"
      >
        <Home className="w-4 h-4" />
        Home
      </Link>

      <Link
        href="/sobre"
        className="flex items-center gap-2 text-base font-medium text-black dark:text-white hover:opacity-90 transition"
      >
        <User className="w-4 h-4" />
        Sobre
      </Link>

      <Link
        href="/contato"
        className="flex items-center gap-2 text-base font-medium text-black dark:text-white hover:opacity-90 transition"
      >
        <Mail className="w-4 h-4" />
        Contato
      </Link>
    </div>
  </div>
</SheetContent>



        </Sheet>
      </div>
    </header>
  )
}
