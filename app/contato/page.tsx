'use client'

import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'

export default function Contato() {
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const json = await res.json()

      if (json.success) {
        setStatus('success')
        setForm({ nome: '', email: '', mensagem: '' })
      } else {
        setStatus('error')
      }
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section className="flex flex-col gap-24 px-4 py-24 max-w-4xl mx-auto">
      {/* Título */}
      <div className="text-center max-w-2xl mx-auto">
        <h3 className="text-4xl sm:text-5xl font-bold text-blue-700 dark:text-yellow-500 leading-tight mb-6">
          Pronto para transformar seu negócio? Fale conosco agora!
        </h3>
        <p className="text-lg text-gray-700 dark:text-white mb-8">
          Preencha o formulário abaixo e retornaremos o mais rápido possível. Estamos prontos para ajudar você !!!.
        </p>
      </div>

      {/* Formulário */}
      <Card className="bg-white dark:bg-black shadow-md dark:shadow-none">
        <CardHeader>
          <CardTitle className="text-blue-700 dark:text-yellow-500 text-2xl">
            Entre em contato
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="nome" className="text-gray-700 dark:text-white">Nome</Label>
              <Input
                id="nome"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Digite seu nome"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 dark:text-white">E-mail</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Digite seu e-mail"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mensagem" className="text-gray-700 dark:text-white">Mensagem</Label>
              <Textarea
                id="mensagem"
                name="mensagem"
                value={form.mensagem}
                onChange={handleChange}
                placeholder="Escreva sua mensagem"
                rows={5}
                required
              />
            </div>

            <div className="flex justify-center">
  <Button
    type="submit"
    disabled={status === 'sending'}
    className="bg-blue-700 text-white hover:bg-blue-800 dark:bg-yellow-600 dark:hover:bg-yellow-700 dark:text-black transition w-full px-12"
  >
    {status === 'sending' ? 'Enviando...' : 'Enviar'}
  </Button>
</div>


            {status === 'success' && (
              <p className="text-green-600 text-sm">Mensagem enviada com sucesso!</p>
            )}
            {status === 'error' && (
              <p className="text-red-600 text-sm">Erro ao enviar. Tente novamente.</p>
            )}
          </form>
        </CardContent>
      </Card>
    </section>
  )
}
