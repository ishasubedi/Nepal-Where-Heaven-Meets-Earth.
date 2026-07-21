import { PACKAGE_OPTIONS, type PackageType } from '../../services/bookingService'

export default function PackageSelector({
  value,
  onChange,
}: {
  value: PackageType
  onChange: (v: PackageType) => void
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {PACKAGE_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`text-left p-5 rounded-xl border transition-colors ${
            value === opt.value
              ? 'border-golden-500 bg-golden-500/10'
              : 'border-snow-50/15 hover:border-snow-50/30'
          }`}
        >
          <div className="flex justify-between items-baseline mb-2">
            <span className="font-display text-lg">{opt.label}</span>
            <span className="font-data text-xs text-golden-500">×{opt.multiplier}</span>
          </div>
          <p className="text-stone-400 text-sm">{opt.description}</p>
        </button>
      ))}
    </div>
  )
}
