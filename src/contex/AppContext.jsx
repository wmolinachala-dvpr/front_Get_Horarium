import { createContext, useContext, useState } from "react"
import {
  adminAccount,
  environments,
  initialUsers,
  notifications,
} from "../data/demo"

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [role, setRole] = useState(null)
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState(initialUsers)
  const [alerts, setAlerts] = useState(notifications)
  const [campusEnvironments, setCampusEnvironments] = useState(environments)

  const enter = (selectedRole, account) => {
    setRole(selectedRole)
    setCurrentUser(account)
  }

  const logout = () => {
    setRole(null)
    setCurrentUser(null)
  }

  const addUser = (user) => {
    setUsers((current) => [
      ...current,
      {
        ...user,
        id: Math.max(0, ...current.map((item) => item.id)) + 1,
      },
    ])
  }

  const deleteUser = (id) => {
    setUsers((current) => current.filter((user) => user.id !== id))
  }

  const addEnvironment = (environment) => {
    setCampusEnvironments((current) => [
      ...current,
      {
        ...environment,
        id: Math.max(0, ...current.map((item) => item.id)) + 1,
      },
    ])
  }

  return (
    <AppContext.Provider
      value={{
        accounts: [adminAccount, ...users],
        addEnvironment,
        addUser,
        alerts,
        campusEnvironments,
        currentUser,
        deleteUser,
        enter,
        logout,
        role,
        setAlerts,
        users,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error("useApp debe utilizarse dentro de AppProvider")
  }

  return context
}
