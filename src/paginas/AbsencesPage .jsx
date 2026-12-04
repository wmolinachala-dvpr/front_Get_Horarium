import { useState } from "react";
import PageHeader from "../componentes/PageHeader";
import { schedule } from "../data/demo";


export default function AbsencesPage() {
  const [absences, setAbsences] = useState([
    {
      id: 1,
      date: "2026-02-12",
      subject: "Programación I",
      reason: "Comisión académica",
      status: "Pendiente",
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ date: "", subject: "", reason: "" })

  const submit = (event) => {
    event.preventDefault()
    setAbsences((current) => [
      {
        id: Date.now(),
        ...form,
        status: "Pendiente",
      },
      ...current,
    ])
    setForm({ date: "", subject: "", reason: "" })
    setShowForm(false)
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Gestión personal"
        title="Ausencias y Reemplazos"
        description="Registra una ausencia para informar a la coordinación."
        action={
          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-lg bg-[#0E2A5C] px-4 py-2.5 text-xs font-semibold text-white"
          >
            {showForm ? "Cancelar" : "Reportar ausencia"}
          </button>
        }
      />

      {showForm && (
        <form
          onSubmit={submit}
          className="space-y-4 rounded-lg border border-[#E5E7EB] bg-white p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-slate-600">
              Fecha
              <input
                required
                type="date"
                value={form.date}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    date: event.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Clase afectada
              <select
                required
                value={form.subject}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    subject: event.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm"
              >
                <option value="">Seleccionar</option>
                {schedule.map((entry) => (
                  <option key={entry.id}>{entry.subject}</option>
                ))}
              </select>
            </label>
          </div>
          <textarea
            required
            value={form.reason}
            onChange={(event) =>
              setForm((current) => ({ ...current, reason: event.target.value }))
            }
            placeholder="Motivo de la ausencia"
            rows={3}
            className="w-full resize-none rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm"
          />
          <button className="rounded-lg bg-[#0E2A5C] px-5 py-2.5 text-xs font-semibold text-white">
            Enviar solicitud
          </button>
        </form>
      )}

      <div className="space-y-3">
        {absences.map((absence) => (
          <article
            key={absence.id}
            className="rounded-lg border border-[#E5E7EB] bg-white p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {absence.subject}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {absence.date} · {absence.reason}
                </p>
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800">
                {absence.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}