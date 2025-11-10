import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ToastContext = createContext()

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const push = useCallback((toast) => {
    const id = Math.random().toString(36).slice(2)
    const t = { id, ...toast }
    setToasts((prev) => [...prev, t])
    const ttl = toast.ttl ?? 2500
    setTimeout(() => remove(id), ttl)
  }, [remove])

  const api = useMemo(() => ({
    success: (msg) => push({ type: 'success', msg }),
    error: (msg) => push({ type: 'error', msg, ttl: 3500 }),
    info: (msg) => push({ type: 'info', msg }),
  }), [push])

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-[min(92vw,22rem)] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={[
              'pointer-events-auto rounded-lg border px-4 py-3 text-sm shadow-md',
              'bg-white border-neutral-200 text-neutral-900 dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-100',
              t.type === 'success' && 'border-green-200 dark:border-green-700',
              t.type === 'error' && 'border-red-300 dark:border-red-700',
              t.type === 'info' && 'border-neutral-300 dark:border-neutral-600',
            ].filter(Boolean).join(' ')}
          >
            {t.msg}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
