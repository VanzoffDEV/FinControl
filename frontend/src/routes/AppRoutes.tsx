import {
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
  matchPath
} from 'react-router-dom'

import DashboardLayout from '../layouts/DashboardLayout'

import Dashboard from '../pages/Dashboard'
import Transactions from '../pages/Transactions'
import Categories from '../pages/Categories'
import Goals from '../pages/Goals'
import Reports from '../pages/Reports'
import Settings from '../pages/Settings'

const pages = [
  {
    path: '/dashboard',
    title: 'Dashboard',
    element: <Dashboard />
  },
  {
    path: '/transactions',
    title: 'Transações',
    element: <Transactions />
  },
  {
    path: '/categories',
    title: 'Categorias',
    element: <Categories />
  },
  {
    path: '/goals',
    title: 'Metas financeiras',
    element: <Goals />
  },
  {
    path: '/reports',
    title: 'Relatórios',
    element: <Reports />
  },
  {
    path: '/settings',
    title: 'Configurações',
    element: <Settings />
  }
]

function RouteLayout() {
  const { pathname } = useLocation()

  const currentPage = pages.find((page) =>
    matchPath(page.path, pathname)
  )

  return (
    <DashboardLayout title={currentPage?.title ?? 'FinControl'}>
      <Outlet />
    </DashboardLayout>
  )
}

function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route element={<RouteLayout />}>

        {pages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={page.element}
          />
        ))}

      </Route>

      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />

    </Routes>
  )
}

export default AppRoutes