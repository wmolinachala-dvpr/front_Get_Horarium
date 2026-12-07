import PageHeader from "../componentes/PageHeader"
import ScheduleGrid from "../componentes/ScheduleGrid"
import StatCard from "../componentes/StatCard"
import { schedule } from "../data/demo"

export default function SchedulePage({ role }) {
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  const exportCalendar = () => {
    const events = schedule
      .map(
        (entry) => `BEGIN:VEVENT
UID:horarium-${entry.id}@get-horarium
SUMMARY:${entry.subject}
DESCRIPTION:${entry.instructor}
LOCATION:${entry.environment}
END:VEVENT`,
      )
      .join("\n")
    const calendar = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Get Horarium//Horario//ES
${events}
END:VCALENDAR`
    const url = URL.createObjectURL(
      new Blob([calendar], { type: "text/calendar;charset=utf-8" }),
    )
    const link = document.createElement("a")
    link.href = url
    link.download = "horario-get-horarium.ics"
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Semestre 2026-1"
        title={
          role === "admin"
            ? "Gestión de Horarios"
            : role === "instructor"
              ? "Mis Clases"
              : "Mis Materias"
        }
        description="Agenda semanal de materias, instructores y ambientes asignados."
        action={
          <div className="flex gap-2">
            <button
              onClick={exportCalendar}
              className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-slate-600"
            >
              Exportar calendario
            </button>
            {role === "admin" && (
              <button
                onClick={() => {
                  if (editing) setSaved(true)
                  setEditing(!editing)
                }}
                className="rounded-lg bg-[#0E2A5C] px-4 py-2.5 text-xs font-semibold text-white"
              >
                {editing ? "Guardar cambios" : "Editar horario"}
              </button>
            )}
          </div>
        }
      />
      {editing && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-medium text-amber-800">
          Modo de edición activo. Selecciona una clase para revisar sus datos.
        </div>
      )}
      {saved && !editing && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-800">
          Los cambios del horario fueron guardados.
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Créditos totales" value="20" detail="6 materias" />
        <StatCard
          label="Sesiones semanales"
          value={schedule.length}
          detail="Lunes a viernes"
        />
        <article className="rounded-lg border border-emerald-200 bg-emerald-50 p-5">
          <p className="text-xs font-medium text-emerald-700">
            Validación de horario
          </p>
          <p className="mt-2 text-lg font-bold text-emerald-950">
            Sin cruces detectados
          </p>
          <p className="mt-1 text-xs text-emerald-700">
            Ambientes e instructores disponibles.
          </p>
        </article>
      </div>
      <ScheduleGrid entries={schedule} />
    </div>
  )
}
import { useState } from "react"
