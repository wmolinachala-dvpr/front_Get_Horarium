import PageHeader from "../componentes/PageHeader"


export default function InstructorsPage({ users }) {
  const instructors = users.filter((user) => user.roleId === "instructor")

  return (
    <div className="space-y-8">
       <PageHeader
        eyebrow="Planta de instructores"
        title="Registro de Instructores"
        description="Consulta los instructores registrados y su información académica."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {instructors.map((instructor) => (
          <article
            key={instructor.id}
            className="rounded-lg border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E2A5C] text-xs font-bold text-white">
                {instructor.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {instructor.name}
                </h2>
                <p className="mt-1 font-mono text-[10px] text-slate-500">
                  {instructor.code}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">{instructor.detail}</p>
            <div className="mt-4 flex gap-3 border-t border-[#E5E7EB] pt-4">
              <div>
                <p className="text-[10px] uppercase text-slate-400">Clases</p>
                <p className="mt-1 text-sm font-bold text-slate-800">4</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-slate-400">Estado</p>
                <p className="mt-1 text-xs font-semibold text-emerald-700">
                  Activo
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
