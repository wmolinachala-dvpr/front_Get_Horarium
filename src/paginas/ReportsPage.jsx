
import PageHeader from "../componentes/PageHeader"
import StatCard from "../componentes/StatCard"


export default function ReportsPage({ users, schedule, environments }) {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Semestre 2026-1"
        title="Registros y Reportes"
        description="Indicadores actualizados de usuarios, clases y ambientes."
        action={
          <button
            onClick={() => window.print()}
            className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-slate-600"
          >
            Imprimir reporte
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Usuarios"
          value={users.length}
          detail="Estudiantes e instructores"
          accent
        />
        <StatCard
          label="Instructores"
          value={users.filter((user) => user.roleId === "instructor").length}
          detail="Registrados"
        />
        <StatCard
          label="Clases"
          value={schedule.length}
          detail="Sesiones semanales"
        />
        <StatCard
          label="Ambientes"
          value={environments.length}
          detail="En el campus"
        />
      </div>
      <section className="rounded-lg border border-[#E5E7EB] bg-white p-6">
        <h2 className="text-base font-bold text-slate-900">
          Uso de ambientes
        </h2>
        <div className="mt-5 space-y-4">
          {environments.map((environment) => {
            const assigned = schedule.filter(
              (entry) => entry.environment === environment.name,
            ).length
            return (
              <div key={environment.id}>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    {environment.name}
                  </span>
                  <span className="text-slate-500">{assigned} clases</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#0E2A5C]"
                    style={{
                      width: `${Math.max(8, (assigned / schedule.length) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}