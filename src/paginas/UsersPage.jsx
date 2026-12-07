import { useState } from "react"
import PageHeader from "../componentes/PageHeader"

const emptyForm = {
  name: "",
  email: "",
  code: "",
  detail: "",
  password: "",
}

export default function UsersPage({ users, onAdd, onDelete }) {
  const [roleId, setRoleId] = useState("student")
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setMessage("")
    setError("")
  }

  const submit = (event) => {
    event.preventDefault()
    if (users.some((user) => user.email.toLowerCase() === form.email.toLowerCase())) {
      setError("Ya existe un usuario con ese correo institucional.")
      return
    }
    if (form.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.")
      return
    }
    onAdd({
      ...form,
      roleId,
      role: roleId === "student" ? "Estudiante" : "Instructor",
    })
    setForm(emptyForm)
    setMessage("Usuario registrado correctamente.")
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Administración"
        title="Gestión de Usuarios"
        description="Registra estudiantes e instructores y asigna sus credenciales de acceso."
      />

      <form
        onSubmit={submit}
        className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900">Nuevo usuario</h2>
          <div className="flex gap-2">
            {[
              ["student", "Estudiante"],
              ["instructor", "Instructor"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setRoleId(id)}
                className={`rounded-lg border px-4 py-2 text-xs font-semibold ${
                  roleId === id
                    ? "border-[#0E2A5C] bg-[#0E2A5C] text-white"
                    : "border-[#E5E7EB] text-slate-600"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["name", "Nombre completo", "María Fernanda Rojas", "text"],
            ["email", "Correo institucional", "nombre@und.edu.co", "email"],
            [
              "code",
              roleId === "student"
                ? "Código estudiantil"
                : "Código de instructor",
              roleId === "student" ? "2022115032" : "DOC-0000",
              "text",
            ],
            [
              "detail",
              roleId === "student"
                ? "Programa y semestre"
                : "Departamento académico",
              roleId === "student"
                ? "Ingeniería de Sistemas · Semestre 5"
                : "Ingeniería de Sistemas",
              "text",
            ],
            [
              "password",
              "Contraseña inicial",
              "Mínimo 6 caracteres",
              "text",
            ],
          ].map(([field, label, placeholder, type]) => (
            <label key={field} className="text-xs font-semibold text-slate-600">
              {label}
              <input
                required
                type={type}
                value={form[field]}
                onChange={(event) => update(field, event.target.value)}
                placeholder={placeholder}
                className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm font-normal outline-none focus:border-[#0E2A5C]"
              />
            </label>
          ))}
        </div>

        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </p>
        )}
        {message && (
          <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
            {message}
          </p>
        )}

        <div className="mt-5 flex gap-2">
          <button
            type="submit"
            className="rounded-lg bg-[#0E2A5C] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Registrar {roleId === "student" ? "estudiante" : "instructor"}
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm)
              setError("")
              setMessage("")
            }}
            className="rounded-lg border border-[#E5E7EB] px-5 py-2.5 text-xs font-semibold text-slate-600"
          >
            Limpiar
          </button>
        </div>
      </form>

      <section>
        <h2 className="mb-4 text-base font-bold text-slate-900">
          Usuarios registrados ({users.length})
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {users.map((user) => (
            <article
              key={user.id}
              className="rounded-lg border border-[#E5E7EB] bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {user.name}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {user.email}
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-800">
                  {user.role}
                </span>
              </div>
              <p className="mt-4 font-mono text-[10px] text-slate-500">
                {user.code}
              </p>
              <p className="mt-2 text-xs text-slate-500">{user.detail}</p>
              <button
                onClick={() => onDelete(user.id)}
                className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-[10px] font-semibold text-red-700"
              >
                Eliminar usuario
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
