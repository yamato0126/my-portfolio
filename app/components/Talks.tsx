import { Mic } from 'lucide-react'

const Talks = () => {
  const talks: { text: string; linkUrl?: string }[] = [
    {
      text: '松本 知優, "連合学習と機密コンピューティング," Confidential AI Night #1.',
      linkUrl: 'https://acompany.connpass.com/event/401607/',
    },
    {
      text: '松本 知優, "連合学習と機密コンピューティング," 第40回人工知能学会全国大会 (JSAI2026) 企画セッション「機密コンピューティングが切り拓く信頼できるAIの社会基盤」.',
      linkUrl: 'https://speakerdeck.com/lycorptech_jp/20260615a',
    },
  ]

  return (
    <section id="talks" className="py-16">
      <h2 className="text-3xl font-bold mb-8">Talks</h2>
      {talks.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {talks.map((talk, index) => (
            <li key={index} className="flex items-start gap-2">
              <Mic className="h-5 w-5 flex-shrink-0 mt-1" />
              <span>
                {talk.text}
                {talk.linkUrl && (
                  <span className="ml-2">
                    <a href={talk.linkUrl} className="text-[#DDA853] hover:underline" target="_blank" rel="noopener noreferrer">[link]</a>
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">Coming soon.</p>
      )}
    </section>
  )
}

export default Talks
