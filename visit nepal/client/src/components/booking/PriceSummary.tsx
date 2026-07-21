import { PACKAGE_OPTIONS, type PackageType } from '../../services/bookingService'

export default function PriceSummary({
  basePriceUsd,
  packageType,
  travelers,
}: {
  basePriceUsd: number
  packageType: PackageType
  travelers: number
}) {
  const pkg = PACKAGE_OPTIONS.find((p) => p.value === packageType)!
  const pricePerPerson = Math.round(basePriceUsd * pkg.multiplier)
  const total = pricePerPerson * travelers

  return (
    <aside className="bg-everest-700/40 border border-snow-50/10 rounded-xl p-6 h-fit sticky top-24">
      <p className="font-data text-xs uppercase tracking-wide text-stone-400 mb-4">Price summary</p>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-stone-300">Base price</span>
          <span className="font-data">${basePriceUsd.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone-300">{pkg.label} (×{pkg.multiplier})</span>
          <span className="font-data">${pricePerPerson.toLocaleString()} / person</span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone-300">Travelers</span>
          <span className="font-data">×{travelers}</span>
        </div>
      </div>
      <div className="border-t border-snow-50/10 mt-4 pt-4 flex justify-between items-baseline">
        <span className="font-display text-lg">Total</span>
        <span className="font-data text-golden-500 text-xl">${total.toLocaleString()}</span>
      </div>
      <p className="text-stone-400 text-xs mt-4">
        A deposit may be required to confirm — full terms shown at checkout.
      </p>
    </aside>
  )
}
