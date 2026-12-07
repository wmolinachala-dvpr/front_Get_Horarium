import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Outlet,
  Route,
  useNavigate,
  useLocation
} from "react-router"
import { useApp } from "./contex/AppContext"
import { schedule } from "./data/demo"
import DashboardPage from "./paginas/DashboardPage"
import AppShell from "./componentes/AppShell"
import ProtectedRoute from "./componentes/ProtectedRoute"
import AbsencesPage from "./paginas/AbsencesPage "
import EnvironmentsPage from "./paginas/EnvironmentsPage"
import InstructorsPage from "./paginas/InstructorsPage"
import LandingPage from "./paginas/LandingPage"
import LoginPage from "./paginas/LoginPage"
import NotificationsPage from "./paginas/NotificationsPage"
import SchedulePage from "./paginas/SchedulePag"
import ReportsPage from "./paginas/ReportsPage"
import UsersPage from "./paginas/UsersPage"

function LandingRoute() {
  const navigate = useNavigate()

  return <LandingPage onLogin={() => navigate("/login")} />
}

function LoginRoute() {
  const navigate = useNavigate()
  const { accounts, currentUser, enter, role } = useApp()

  if (currentUser && role) {
    return <Navigate to={`/${role}`} replace />
  }

  return (
    <LoginPage
      accounts={accounts}
      onBack={() => navigate("/")}
      onEnter={(selectedRole, account) => {
        enter(selectedRole, account)
        navigate(`/${selectedRole}`, { replace: true })
      }}
    />
  )
}

function RoleLayout({ role }) {
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  const routeMap = {
    admin: {
      dashboard: "/admin",
      schedules: "/admin/horarios",
      environments: "/admin/ambientes",
      users: "/admin/usuarios",
      instructors: "/admin/instructores",
      reports: "/admin/registros",
      notifications: "/admin/notificaciones",
    },
    instructor: {
      dashboard: "/instructor",
      schedules: "/instructor/clases",
      classes: "/instructor/clases",
      environments: "/instructor/ambientes",
      absences: "/instructor/ausencias",
      notifications: "/instructor/notificaciones",
    },
    student: {
      dashboard: "/student",
      schedules: "/student/materias",
      subjects: "/student/materias",
      environments: "/student/ambientes",
      notifications: "/student/notificaciones",
    },
  }

  const roleRoutes = routeMap[role] || {}
  const currentPage =
    Object.keys(roleRoutes).find(
      (id) => roleRoutes[id] === location.pathname,
    ) || "dashboard"

  const handleNavigate = (pageId) => {
    navigate(roleRoutes[pageId] || `/${role}`)
  }

  const handleLogout = () => {
    logout()
    navigate("/login", { replace: true })
  }

  return (
    <ProtectedRoute role={role}>
      <AppShell
        role={role}
        currentUser={currentUser}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      >
        <Outlet />
      </AppShell>
    </ProtectedRoute>
  )
}


function DashboardRoute() {
  const { role } = useApp()
  return <DashboardPage role={role} />
}

function ScheduleRoute() {
  const { role } = useApp()
  return <SchedulePage role={role} />
}

function EnvironmentsRoute() {
  const { addEnvironment, campusEnvironments, role } = useApp()

  return (
    <EnvironmentsPage
      role={role}
      environments={campusEnvironments}
      onAdd={addEnvironment}
    />
  )
}

function UsersRoute() {
  const { addUser, deleteUser, users } = useApp()
  return <UsersPage users={users} onAdd={addUser} onDelete={deleteUser} />
}

function InstructorsRoute() {
  const { users } = useApp()
  return<InstructorsPage users={users} />
}

function ReportsRoute() {
  const { campusEnvironments, users } = useApp()

  return (
     <ReportsPage
      users={users}
      schedule={schedule}
      environments={campusEnvironments}
    />
  )
}

function NotificationsRoute() {
  const { alerts, role, setAlerts } = useApp()

  return (
     <NotificationsPage
      role={role}
      notifications={alerts}
      onUpdate={setAlerts}
    />
  )
}

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Rutas públicas */}
      <Route path="/" element={<LandingRoute />} />
      <Route path="/login" element={<LoginRoute />} />

      {/* Rutas de administrador */}
      <Route path="/admin" element={<RoleLayout role="admin" />}>
        <Route index element={<DashboardRoute />} />
        <Route path="horarios" element={<ScheduleRoute />} />
        <Route path="ambientes" element={<EnvironmentsRoute />} />
        <Route path="usuarios" element={<UsersRoute />} />
        <Route path="instructores" element={<InstructorsRoute />} />
        <Route path="registros" element={<ReportsRoute />} />
        <Route path="notificaciones" element={<NotificationsRoute />} />
      </Route>

      {/* Rutas de instructor */}
      <Route path="/instructor" element={<RoleLayout role="instructor" />}>
        <Route index element={<DashboardRoute />} />
        <Route path="clases" element={<ScheduleRoute />} />
        <Route path="ambientes" element={<EnvironmentsRoute />} />
        <Route path="ausencias" element={<AbsencesPage />} />
        <Route path="notificaciones" element={<NotificationsRoute />} />
      </Route>

      {/* Rutas de estudiante */}
      <Route path="/student" element={<RoleLayout role="student" />}>
        <Route index element={<DashboardRoute />} />
        <Route path="materias" element={<ScheduleRoute />} />
        <Route path="ambientes" element={<EnvironmentsRoute />} />
        <Route path="notificaciones" element={<NotificationsRoute />} />
      </Route>

      {/* Redirección si la ruta no existe */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </>,
  ),
)
