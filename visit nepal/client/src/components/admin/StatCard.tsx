export default function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="bg-everest-700/30 border border-snow-50/10 rounded-xl p-6">
      <p className="font-data text-xs uppercase tracking-wide text-stone-400">{label}</p>
      <p className="font-display text-3xl mt-2">{value}</p>
      {hint && <p className="text-stone-400 text-xs mt-1">{hint}</p>}
    </div>
  )
}
