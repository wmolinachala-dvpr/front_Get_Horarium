import { useState } from "react"
import PageHeader from "../componentes/PageHeader"
import { schedule } from "../data/demo"

export default function EnvironmentsPage({ role, environments, onAdd }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    name: "",
    building: "",
    type: "",
    capacity: "",
    equipment: "",
  })

  const submit = (event) => {
    event.preventDefault()
    onAdd({
      name: form.name,
      building: form.building,
      type: form.type,
      capacity: Number(form.capacity),
      equipment: form.equipment
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      available: true,
    })
    setForm({
      name: "",
      building: "",
      type: "",
      capacity: "",
      equipment: "",
    })
    setShowForm(false)
  }
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Campus universitario"
        title={role === "admin" ? "Gestión de Ambientes" : "Mis Ambientes"}
        description={
          role === "admin"
            ? "Consulta capacidad, equipos y registros de ocupación."
            : "Ubica tus clases y consulta los recursos disponibles."
        }
        action={
          role === "admin" && (
            <div className="flex gap-2">
              <button className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-slate-600">
                Registrar ocupación
              </button>
              <button
                onClick={() => setShowForm(!showForm)}
                className="rounded-lg bg-[#0E2A5C] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Agregar ambiente
              </button>
            </div>
          )
        }
      />

      {showForm && (
        <form
          onSubmit={submit}
          className="rounded-lg border border-[#E5E7EB] bg-white p-6"
        >
          <h2 className="text-base font-bold text-slate-900">Nuevo ambiente</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["name", "Nombre", "Lab-4", "text"],
              ["building", "Ubicación", "Bloque D · Piso 2", "text"],
              ["type", "Tipo", "Laboratorio", "text"],
              ["capacity", "Capacidad", "30", "number"],
              [
                "equipment",
                "Equipos separados por coma",
                "30 computadores, 1 proyector",
                "text",
              ],
            ].map(([field, label, placeholder, type]) => (
              <label key={field} className="text-xs font-semibold text-slate-600">
                {label}
                <input
                  required
                  type={type}
                  value={form[field]}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      [field]: event.target.value,
                    }))
                  }
                  placeholder={placeholder}
                  className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm font-normal"
                />
              </label>
            ))}
          </div>
          <button className="mt-5 rounded-lg bg-[#0E2A5C] px-5 py-2.5 text-xs font-semibold text-white">
            Guardar ambiente
          </button>
        </form>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {environments.map((environment) => {
          const classes = schedule.filter(
            (entry) => entry.environment === environment.name,
          )
          return (
            <article
              key={environment.id}
              className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.04)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {environment.name}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {environment.building} · {environment.type}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    environment.available
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {environment.available ? "Disponible" : "Ocupado"}
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Capacidad
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {environment.capacity} estudiantes
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Equipos
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {environment.equipment.length} tipos
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {environment.equipment.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-5 border-t border-[#E5E7EB] pt-4">
                <p className="text-xs font-bold text-slate-800">
                  {classes.length
                    ? `${classes.length} clase${classes.length > 1 ? "s" : ""} registrada${classes.length > 1 ? "s" : ""}`
                    : "Sin ocupaciones registradas"}
                </p>
                {classes.map((entry) => (
                  <p
                    key={entry.id}
                    className="mt-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600"
                  >
                    <strong>{entry.subject}</strong> · {entry.instructor} ·{" "}
                    {entry.day} {entry.time}
                  </p>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
