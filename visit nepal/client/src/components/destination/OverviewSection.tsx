import type { DestinationDetail } from '../../data/mockDestinationDolpo'
import QuickFactsCard from './QuickFactsCard'

function Block({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-8">
      <h3 className="font-display text-xl mb-2 text-golden-500">{title}</h3>
      <p className="text-stone-300 leading-relaxed">{text}</p>
    </div>
  )
}

export default function OverviewSection({ d }: { d: DestinationDetail }) {
  return (
    <section id="overview" className="px-8 md:px-16 py-20 grid md:grid-cols-[1fr_320px] gap-12">
      <div>
        <p className="text-lg text-snow-50 leading-relaxed mb-10">{d.description}</p>
        <Block title="History" text={d.history} />
        <Block title="Culture & religion" text={d.culture} />
        <Block title="Myths & legends" text={d.myths} />
      </div>
      <QuickFactsCard d={d} />
    </section>
  )
}
