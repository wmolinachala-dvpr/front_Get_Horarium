import { useState } from "react"
import ClockLogo from "../componentes/ClockLogo"


const roles = [
  {
    id: "admin",
    initial: "A",
    label: "Administrador",
    detail: "Gestión completa del sistema",
    color: "bg-amber-500",
  },
  {
    id: "instructor",
    initial: "I",
    label: "Instructor",
    detail: "Clases, ambientes y ausencias",
    color: "bg-blue-600",
  },
  {
    id: "student",
    initial: "E",
    label: "Estudiante",
    detail: "Materias, horarios y notificaciones",
    color: "bg-emerald-600",
  },
]

export default function LoginPage({ onBack, onEnter, accounts }) {
  const [selectedRole, setSelectedRole] = useState(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const role = roles.find((item) => item.id === selectedRole)

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
      <section className="w-full max-w-md">
        <button
          onClick={onBack}
          className="mb-5 text-xs font-semibold text-slate-500 hover:text-[#0E2A5C]"
        >
          ← Volver al inicio
        </button>
        <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_24px_70px_rgba(14,42,92,0.12)]">
          <div className="flex items-center gap-3 border-b border-[#E5E7EB] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2A5C] text-white">
              <ClockLogo />
            </div>
            <div>
              <p className="font-serif text-lg font-semibold text-[#0E2A5C]">
                Get - Horarium
              </p>
              <p className="text-xs text-slate-500">Acceso institucional</p>
            </div>
          </div>
          {!selectedRole ? (
            <div className="p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A7A29]">
                Paso 1 de 2
              </p>
              <h1 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
                Selecciona tu perfil
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Elige el tipo de usuario con el que deseas ingresar.
              </p>
              <div className="mt-6 space-y-3">
                {roles.map((roleOption) => (
                  <button
                    key={roleOption.id}
                    onClick={() => setSelectedRole(roleOption.id)}
                    className="group flex w-full items-center gap-4 rounded-xl border border-[#E5E7EB] p-4 text-left hover:border-[#0E2A5C] hover:bg-slate-50"
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold text-white ${roleOption.color}`}
                    >
                      {roleOption.initial}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-900">
                        {roleOption.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {roleOption.detail}
                      </span>
                    </span>
                    <span className="text-slate-300 group-hover:text-[#0E2A5C]">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <form
              className="p-7"
              onSubmit={(event) => {
                event.preventDefault()
                const account = accounts.find(
                  (item) =>
                    item.roleId === selectedRole &&
                    item.email.toLowerCase() === email.trim().toLowerCase() &&
                    item.password === password,
                )
                if (!account) {
                  setError("El correo o la contraseña no son correctos.")
                  return
                }
                onEnter(selectedRole, account)
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A7A29]">
                    Paso 2 de 2
                  </p>
                  <h1 className="mt-2 font-serif text-2xl font-semibold text-slate-900">
                    Seguridad Login
                  </h1>
                </div>
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white ${role.color}`}
                >
                  {role.initial}
                </span>
              </div>

              <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-3">
                <p className="text-xs font-semibold text-blue-900">
                  Acceso como {role.label}
                </p>
                <p className="mt-1 text-[11px] text-blue-700">
                  Ingresa las credenciales asignadas por la administración.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                <label className="block text-xs font-semibold text-slate-600">
                  Correo institucional
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      setError("")
                    }}
                    placeholder="usuario@universidad.edu.co"
                    className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-normal outline-none transition-colors focus:border-[#0E2A5C]"
                  />
                </label>
                <label className="block text-xs font-semibold text-slate-600">
                  Contraseña
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value)
                      setError("")
                    }}
                    placeholder="Ingresa tu contraseña"
                    className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-normal outline-none transition-colors focus:border-[#0E2A5C]"
                  />
                </label>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <div className="mt-6 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole(null)
                    setEmail("")
                    setPassword("")
                    setError("")
                  }}
                  className="flex-1 rounded-lg border border-[#E5E7EB] px-4 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  ← Cambiar perfil
                </button>
                <button
                  type="submit"
                  disabled={!email || !password}
                  className="flex-[1.5] rounded-lg bg-[#0E2A5C] px-4 py-3 text-xs font-semibold text-white hover:bg-[#173A72] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Ingresar al sistema
                </button>
              </div>
              <p className="mt-4 text-center text-[10px] leading-4 text-slate-400">
                Usa las credenciales asignadas por la administración.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
