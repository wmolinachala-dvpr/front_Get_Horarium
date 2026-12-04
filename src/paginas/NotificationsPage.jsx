import { useState } from "react"
import PageHeader from "../componentes/PageHeader"


export default function NotificationsPage({
  role,
  notifications,
  onUpdate,
}) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: "", text: "", priority: "Información" })

  const addNotification = (event) => {
    event.preventDefault()
    onUpdate([
      {
        id: Date.now(),
        ...form,
        time: "Ahora",
        read: false,
      },
      ...notifications,
    ])
    setForm({ title: "", text: "", priority: "Información" })
    setShowForm(false)
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Centro de alertas"
        title="Notificaciones"
        description="Cambios recientes relacionados con clases y ambientes."
        action={
          <div className="flex gap-2">
            <button
              onClick={() =>
                onUpdate(notifications.map((item) => ({ ...item, read: true })))
              }
              className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-slate-600"
            >
              Marcar todas leídas
            </button>
            {role === "admin" && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="rounded-lg bg-[#0E2A5C] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Nueva notificación
              </button>
            )}
          </div>
        }
      />

      {showForm && (
        <form
          onSubmit={addNotification}
          className="space-y-4 rounded-lg border border-[#E5E7EB] bg-white p-6"
        >
          <h2 className="text-base font-bold text-slate-900">
            Crear notificación
          </h2>
          <input
            required
            value={form.title}
            onChange={(event) =>
              setForm((current) => ({ ...current, title: event.target.value }))
            }
            placeholder="Título"
            className="w-full rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm outline-none focus:border-[#0E2A5C]"
          />
          <textarea
            required
            value={form.text}
            onChange={(event) =>
              setForm((current) => ({ ...current, text: event.target.value }))
            }
            placeholder="Mensaje para la comunidad"
            rows={3}
            className="w-full resize-none rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm outline-none focus:border-[#0E2A5C]"
          />
          <select
            value={form.priority}
            onChange={(event) =>
              setForm((current) => ({ ...current, priority: event.target.value }))
            }
            className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm"
          >
            <option>Información</option>
            <option>Importante</option>
            <option>Urgente</option>
          </select>
          <button className="ml-2 rounded-lg bg-[#0E2A5C] px-5 py-2.5 text-xs font-semibold text-white">
            Publicar
          </button>
        </form>
      )}

      <div className="space-y-3">
        {notifications.map((notification) => (
          <article
            key={notification.id}
            className={`rounded-lg border bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] ${
              notification.read ? "border-[#E5E7EB]" : "border-[#0E2A5C]"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {notification.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {notification.text}
                </p>
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800">
                {notification.priority}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="font-mono text-[10px] text-slate-400">
                {notification.time}
              </p>
              <div className="flex gap-3">
                {!notification.read && (
                  <button
                    onClick={() =>
                      onUpdate(
                        notifications.map((item) =>
                          item.id === notification.id
                            ? { ...item, read: true }
                            : item,
                        ),
                      )
                    }
                    className="text-[10px] font-semibold text-[#0E2A5C]"
                  >
                    Marcar leída
                  </button>
                )}
                {role === "admin" && (
                  <button
                    onClick={() =>
                      onUpdate(
                        notifications.filter(
                          (item) => item.id !== notification.id,
                        ),
                      )
                    }
                    className="text-[10px] font-semibold text-red-600"
                  >
                    Eliminar
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}