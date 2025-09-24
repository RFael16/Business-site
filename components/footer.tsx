'use client'

import { GithubLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-12 px-4 md:px-0">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-lg font-semibold">Business Site</h2>
          <p className="text-sm mt-1 max-w-xs md:max-w-md">
            Rafael (dev fullstack) e Layza (tráfego pago) criam soluções digitais
            sob medida para acelerar o crescimento de negócios como o seu.
          </p>
        </div>
        <div className="flex space-x-4">
          <a
            href="https://github.com/seu-usuario"
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none focus:ring-2 focus:ring-white rounded"
          >
            <GithubLogo size={28} className="hover:text-white transition p-1 rounded" />
          </a>
          <a
            href="https://instagram.com/seu-usuario"
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none focus:ring-2 focus:ring-white rounded"
          >
            <InstagramLogo size={28} className="hover:text-white transition p-1 rounded" />
          </a>
          <a
            href="https://linkedin.com/in/seu-usuario"
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none focus:ring-2 focus:ring-white rounded"
          >
            <LinkedinLogo size={28} className="hover:text-white transition p-1 rounded" />
          </a>
        </div>
      </div>
    </footer>
  )
}
