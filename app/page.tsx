'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'

export default function Home() {
  const router = useRouter()

  return (
    <section className="flex flex-col gap-24 px-4 py-24 max-w-6xl mx-auto">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto">
        <h1
         className="text-4xl sm:text-5xl font-bold text-blue-700 dark:text-yellow-500 leading-tight mb-6">
          Sites que vendem. Anúncios que convertem. Resultados que você sente no bolso.
        </h1>
        <p className="text-lg text-gray-700 dark:text-white mb-8">
          Somos Rafael (dev fullstack) e Layza (especialista em tráfego pago). Combinamos design, tecnologia e estratégia para entregar o que mais importa: <strong>vendas de verdade</strong>. Chega de sites bonitos que não convertem ou anúncios que não geram retorno.
        </p>
        <Button
          onClick={() => router.push('/contato')}
          className="relative px-8 py-4 font-semibold text-white rounded-lg 
                    bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 
                    shadow-xl transition-transform duration-500 ease-in-out
                    hover:scale-105 hover:rotate-1 dark:from-yellow-500 dark:via-pink-500 dark:to-purple-500"
          size="lg"
        >
          Quero vender mais
        </Button>

      </div>

      {/* Serviços */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-700 dark:text-yellow-500">
          Soluções que geram resultado imediato
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Site */}
          <Card className="bg-white dark:bg-black shadow-md dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-blue-700 dark:text-yellow-500">Criação de Sites</CardTitle>
              <CardDescription className="dark:text-white">
                Seu site pronto para atrair, engajar e vender.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-gray-700 dark:text-white list-disc list-inside space-y-1 text-sm">
                <li>Design estratégico focado em conversão</li>
                <li>Responsivo em todos os dispositivos</li>
                <li>SEO técnico para você ser encontrado</li>
                <li>Integração com redes sociais e WhatsApp</li>
                <li>Entrega rápida, sem enrolação</li>
              </ul>
            </CardContent>
          </Card>

          {/* Tráfego */}
          <Card className="bg-white dark:bg-black shadow-md dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-purple-700 dark:text-yellow-500">Tráfego Pago</CardTitle>
              <CardDescription className="dark:text-white">
                Mais visitantes, mais cliques, mais vendas.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-gray-700 dark:text-white list-disc list-inside space-y-1 text-sm">
                <li>Campanhas inteligentes e segmentadas</li>
                <li>Alcance pessoas que estão prontas para comprar</li>
                <li>Otimização diária para melhorar o ROI</li>
                <li>Relatórios com dados reais, sem enrolação</li>
                <li>Foco total em performance e lucro</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Diferenciais */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-700 dark:text-yellow-500">
          Por que nossos clientes nos indicam
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <Card className="bg-white dark:bg-black shadow-md dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-blue-700 dark:text-yellow-500 text-lg">Foco em vendas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-white text-sm">
                Tudo é pensado para uma coisa: gerar lucro. Se não vende, a gente ajusta até vender.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-black shadow-md dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-blue-700 dark:text-yellow-500 text-lg">Entrega rápida</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-white text-sm">
                Prazos curtos, sem enrolação. Seu projeto no ar em tempo recorde, com qualidade.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-black shadow-md dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-blue-700 dark:text-yellow-500 text-lg">Atendimento direto</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-white text-sm">
                Fale direto com quem faz. Nada de burocracia ou intermediários.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA final */}
      <div className="bg-blue-700 dark:bg-black text-white dark:text-yellow-500 py-16 px-6 rounded-xl text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Pronto para crescer de verdade?</h2>
        <p className="mb-6">
          Seu site atual não vende? Seus anúncios não performam? A gente resolve. Fale com a gente e descubra como transformar seu projeto em vendas reais.
        </p>
        <Button
          onClick={() => router.push('/contato')}
          size="lg"
          className="relative px-8 py-4 font-semibold text-white rounded-lg
                    bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400
                    shadow-xl transition-transform duration-500 ease-in-out
                    hover:scale-105 hover:rotate-1
                    dark:from-yellow-500 dark:via-pink-500 dark:to-purple-500"
        >
          Solicitar diagnóstico gratuito
        </Button>

      </div>
    </section>
  )
}
