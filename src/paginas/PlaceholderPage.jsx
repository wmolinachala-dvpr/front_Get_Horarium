import PageHeader from "../componentes/PageHeader"


const content = {
  instructors: {
    eyebrow: "Planta de instructores",
    title: "Registro de Instructores",
    description: "Consulta la carga académica y estado de los instructores.",
  },
  reports: {
    eyebrow: "Semestre 2026-1",
    title: "Registros y Reportes",
    description: "Resumen visual del uso académico de la institución.",
  },
  absences: {
    eyebrow: "Gestión personal",
    title: "Ausencias y Reemplazos",
    description: "Consulta solicitudes y reemplazos de clases.",
  },
}

export default function PlaceholderPage({ page }) {
  const text = content[page]
  return (
    <div className="space-y-8">
      <PageHeader {...text} />
      <section className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
        <div className="mx-auto max-w-lg py-12 text-center">
          <span className="mx-auto block h-12 w-12 rounded-full border-4 border-slate-100 border-t-[#0E2A5C]" />
          <h2 className="mt-5 text-base font-bold text-slate-900">
            Vista de demostración
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Esta sección forma parte del prototipo navegable. La funcionalidad
            se conectará en una etapa posterior.
          </p>
        </div>
      </section>
    </div>
  )
}
