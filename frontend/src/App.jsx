import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddExpense from './pages/AddExpense'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'

const Layout = ({ children }) => {
  const { user, logout } = useAuth()
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
      <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
        <header className="sticky top-0 z-10 mb-6 flex items-center justify-between rounded-xl border border-neutral-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/80">
          <Link to="/" className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">Expense Tracker</Link>
          <nav className="flex items-center gap-3 text-sm">
            {user ? (
              <>
                <span className="hidden sm:inline text-neutral-600 dark:text-neutral-300">Hello, {user.name}</span>
                <Link className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-white dark:hover:bg-neutral-600" to="/add">Add Expense</Link>
                <button onClick={logout} className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors bg-neutral-900 text-white hover:bg-black/80">Logout</button>
              </>
            ) : (
              <>
                <Link className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-white dark:hover:bg-neutral-600" to="/login">Login</Link>
                <Link className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors bg-neutral-900 text-white hover:bg-black/80" to="/signup">Signup</Link>
              </>
            )}
          </nav>
        </header>
        <main className="space-y-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
      <Route path="/add" element={<ProtectedRoute><Layout><AddExpense /></Layout></ProtectedRoute>} />
      <Route path="/login" element={<Layout><Login /></Layout>} />
      <Route path="/signup" element={<Layout><Signup /></Layout>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
