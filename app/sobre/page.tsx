export default function Sobre() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-24">
      <h1 className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-6">
        Sobre Nós
      </h1>

      <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
        Somos <strong className="text-yellow-600 dark:text-yellow-400">Rafael</strong> (desenvolvedor fullstack) e <strong className="text-yellow-600 dark:text-yellow-400">Layza</strong> (especialista em tráfego pago).
        Unimos tecnologia e estratégia para criar soluções digitais que realmente geram resultado.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-yellow-600 dark:text-emerald-400 mb-2">Rafael</h2>
          <p className="text-gray-700 dark:text-gray-300 text-base">
            Sou desenvolvedor com foco em performance, usabilidade e conversão. Tenho paixão por transformar ideias em produtos digitais rápidos, modernos e fáceis de usar.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-purple-600 dark:text-purple-400 mb-2">Layza</h2>
          <p className="text-gray-700 dark:text-gray-300 text-base">
            Especialista em tráfego pago, ajudo negócios a alcançarem o público certo, no momento certo. Meu foco é gerar resultados com inteligência estratégica e análise constante.
          </p>
        </div>
      </div>

      <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
        Nosso diferencial está na união entre desenvolvimento e marketing. Enquanto muitos projetos falham por falta de alinhamento entre o site e a estratégia de tráfego, nós entregamos
        tudo integrado, de ponta a ponta — com agilidade, estética e foco em conversão.
      </p>
    </section>
  )
}
