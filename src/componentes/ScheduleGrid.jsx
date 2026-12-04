const colorClasses = {
  blue: "border-blue-200 bg-blue-50 text-blue-950",
  violet: "border-violet-200 bg-violet-50 text-violet-950",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-950",
  amber: "border-amber-200 bg-amber-50 text-amber-950",
  rose: "border-rose-200 bg-rose-50 text-rose-950",
  cyan: "border-cyan-200 bg-cyan-50 text-cyan-950",
}

export default function ScheduleGrid({ entries }) {
  const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"]

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {days.map((day) => {
        const dayEntries = entries.filter((entry) => entry.day === day)
        return (
          <section
            key={day}
            className="rounded-lg border border-[#E5E7EB] bg-slate-50/70 p-3"
          >
            <div className="mb-3 flex items-center justify-between px-1 py-1">
              <h3 className="text-sm font-bold text-slate-800">{day}</h3>
              <span className="rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-slate-500 shadow-sm">
                {dayEntries.length}
              </span>
            </div>
            <div className="space-y-3">
              {dayEntries.map((entry) => (
                <article
                  key={entry.id}
                  className={`rounded-lg border p-4 shadow-[0_2px_8px_rgba(15,23,42,0.04)] ${
                    colorClasses[entry.color]
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold opacity-70">
                      {entry.time}
                    </span>
                    <span className="rounded-full bg-white/80 px-2 py-0.5 text-[9px] font-bold">
                      {entry.credits} cr.
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-bold leading-snug">
                    {entry.subject}
                  </p>
                  <p className="mt-3 text-[11px] text-slate-600">
                    <strong>Ambiente:</strong> {entry.environment}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-slate-600">
                    <strong>Instructor:</strong> {entry.instructor}
                  </p>
                </article>
              ))}
              {dayEntries.length === 0 && (
                <p className="rounded-lg border border-dashed border-slate-200 px-3 py-7 text-center text-xs text-slate-400">
                  Sin clases
                </p>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}