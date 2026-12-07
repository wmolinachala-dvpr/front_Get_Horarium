import { navigation, profiles } from "../data/demo"
import ClockLogo from "./ClockLogo"

export default function AppShell({
  role,
  currentUser,
  currentPage,
  onNavigate,
  onLogout,
  children,
}) {
  const profile = currentUser
    ? {
        name: currentUser.name || "Usuario",
        detail: currentUser.detail || "Sin detalle",
        initials: (currentUser.name || "US")
          .split(" ")
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
      }
    : profiles[role] || {
        name: "Invitado",
        detail: "Sesión no iniciada",
        initials: "IN",
      }

  return (
    <div className="min-h-screen bg-[#F5F7FB] lg:flex">
      <aside className="flex w-full flex-col bg-[#0E2A5C] text-white lg:fixed lg:inset-y-0 lg:w-64">
        <div className="flex items-center gap-3 border-b border-white/10 p-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#0E2A5C]">
            <ClockLogo className="h-5 w-5" />
          </div>
          <div>
            <p className="font-serif text-base font-semibold">Get - Horarium</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-blue-300">
              Plataforma académica
            </p>
          </div>
        </div>

        <div className="border-b border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-white/5 p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0E2A5C]">
              {profile.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold">{profile.name}</p>
              <p className="truncate text-[10px] text-blue-300">
                {profile.detail}
              </p>
            </div>
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:overflow-y-auto">
           {(navigation?.[role] || []).map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate?.(item.id)}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors lg:w-full ${
                currentPage === item.id
                  ? "bg-white font-semibold text-[#0E2A5C]"
                  : "text-blue-200 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="w-5 text-center">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden border-t border-white/10 p-4 lg:block">
          <button
            onClick={onLogout}
            className="w-full rounded-lg border border-white/15 px-3 py-2.5 text-left text-xs text-blue-200 hover:bg-white/10 hover:text-white"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1 lg:ml-64">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-6 py-4 lg:px-10">
          <p className="text-xs font-medium text-slate-500">
            Universidad Nacional Demo · Semestre 2026-1
          </p>
          <button
            onClick={onLogout}
            className="text-xs font-semibold text-[#0E2A5C] lg:hidden"
          >
            Salir
          </button>
        </div>
        <main className="mx-auto max-w-[1440px] p-6 lg:p-10">{children}</main>
      </div>
    </div>
  )
}
