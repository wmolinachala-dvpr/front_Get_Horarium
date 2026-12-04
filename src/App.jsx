import { useState } from "react"
import { adminAccount, environments, initialUsers, notifications, schedule } from "./data/demo"
import EnvironmentsPage from "./paginas/EnvironmentsPage"
import InstructorsPage from "./paginas/InstructorsPage"
import LandingPage from "./paginas/LandingPage"

import NotificationsPage from "./paginas/NotificationsPage"
import AppShell from "./componentes/AppShell"
import DashboardPage from "./paginas/DashboardPage"
import AbsencesPage from "./paginas/AbsencesPage "
import ReportsPage from "./paginas/ReportsPage"
import UsersPage from "./paginas/UsersPage"
import LoginPage from "./paginas/LoginPage"
import HorariosPage from "./paginas/HorariosPage"

export default function App() {
  const [screen, setScreen] = useState("landing")
  const [role, setRole] = useState(null)
  const [page, setPage] = useState("dashboard")
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState(initialUsers)
  const [alerts, setAlerts] = useState(notifications)
  const [campusEnvironments, setCampusEnvironments] = useState(environments)

  const enter = (selectedRole, account) => {
    setRole(selectedRole)
    setCurrentUser(account)
    setPage("dashboard")
    setScreen("app")
  }

  const logout = () => {
    setRole(null)
    setCurrentUser(null)
    setPage("dashboard")
    setScreen("landing")
  }

  if (screen === "landing") {
    return <LandingPage onLogin={() => setScreen("login")} />
  }

  if (screen === "login") {
    return (
      <LoginPage
        onBack={() => setScreen("landing")}
        onEnter={enter}
        accounts={[adminAccount, ...users]}
      />
    )
  }

  const renderPage = () => {
    if (page === "dashboard") return
    
    <DashboardPage
     role={role} />
    if (["schedules", "classes", "subjects"].includes(page)) {
      return <HorariosPage role={role} />
    }
    if (page === "environments")
      return (
        <EnvironmentsPage
          role={role}
          environments={campusEnvironments}
          onAdd={(environment) =>
            setCampusEnvironments((current) => [
              ...current,
              {
                ...environment,
                id: Math.max(0, ...current.map((item) => item.id)) + 1,
              },
            ])
          }
        />
      )
    if (page === "users")
      return (
        <UsersPage
          users={users}
          onAdd={(user) =>
            setUsers((current) => [
              ...current,
              {
                ...user,
                id: Math.max(0, ...current.map((item) => item.id)) + 1,
              },
            ])
          }
          onDelete={(id) =>
            setUsers((current) => current.filter((user) => user.id !== id))
          }
        />
      )
    if (page === "instructors") return <InstructorsPage users={users} />
    if (page === "reports")
      return (
        <ReportsPage
          users={users}
          schedule={schedule}
          environments={campusEnvironments}
        />
      )
    if (page === "absences") return 
    <AbsencesPage />
    if (page === "notifications")
      return (
        <NotificationsPage
          role={role}
          notifications={alerts}
          onUpdate={setAlerts}
        />
      )
    return <DashboardPage role={role} />
  }

  return (
    <AppShell
      role={role}
      currentUser={currentUser}
      currentPage={page}
      onNavigate={setPage}
      onLogout={logout}
    >
      {renderPage()}
    </AppShell>
  )
}