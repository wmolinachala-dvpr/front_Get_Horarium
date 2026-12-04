export default function StatCard({ label, value, detail, accent = false }) {
  return (
    <article
      className={`rounded-lg border p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] ${
        accent
          ? "border-[#0E2A5C] bg-[#0E2A5C] text-white"
          : "border-[#E5E7EB] bg-white text-slate-900"
      }`}
    >
      <p
        className={`text-xs font-medium ${
          accent ? "text-blue-200" : "text-slate-500"
        }`}
      >
        {label}
      </p>
      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
      <p
        className={`mt-1 text-xs ${
          accent ? "text-blue-200" : "text-slate-400"
        }`}
      >
        {detail}
      </p>
    </article>
  )
}