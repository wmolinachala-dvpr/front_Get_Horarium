import PageHeader from "../componentes/PageHeader"
import StatCard from "../componentes/StatCard"
import { environments, notifications, schedule } from "../data/demo"

const copy = {
  admin: {
    eyebrow: "Administración",
    title: "Panel principal",
    description: "Resumen general de la operación académica.",
  },
  instructor: {
    eyebrow: "Portal del instructor",
    title: "Bienvenido, Prof. Estupiñán",
    description: "Consulta tus clases y ambientes asignados.",
  },
  student: {
    eyebrow: "Portal estudiantil",
    title: "Bienvenida, Laura",
    description: "Revisa tu jornada académica y próximos cambios.",
  },
}

export default function DashboardPage({ role }) {
  const text = copy[role]

  return (
    <div className="space-y-8">
      <PageHeader {...text} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={role === "admin" ? "Clases programadas" : "Clases hoy"}
          value={role === "admin" ? schedule.length : 2}
          detail="Semestre 2026-1"
          accent
        />
        <StatCard
          label={role === "admin" ? "Ambientes" : "Materias activas"}
          value={role === "admin" ? environments.length : 6}
          detail="Información actualizada"
        />
        <StatCard
          label="Notificaciones"
          value={notifications.length}
          detail="Pendientes por revisar"
        />
        <StatCard
          label={role === "admin" ? "Instructores" : "Créditos"}
          value={role === "admin" ? 7 : 20}
          detail="Registro académico"
        />
      </div>

      <section>
        <h2 className="mb-4 text-base font-bold text-slate-900">
          Próximas clases
        </h2>
        <div className="grid gap-3 lg:grid-cols-2">
          {schedule.slice(0, 4).map((entry) => (
            <article
              key={entry.id}
              className="flex items-center gap-4 rounded-lg border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
            >
              <div className="w-24 shrink-0 border-r border-[#E5E7EB]">
                <p className="font-mono text-xs font-semibold text-slate-800">
                  {entry.time}
                </p>
                <p className="mt-1 text-[10px] text-slate-400">{entry.day}</p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-900">
                  {entry.subject}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {entry.instructor}
                </p>
              </div>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-blue-800">
                {entry.environment}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
