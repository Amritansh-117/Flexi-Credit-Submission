import { useEffect, useState } from 'react'
import api from '../services/api'
import { useToast } from '../context/ToastContext'

export default function Dashboard() {
  const [data, setData] = useState({ expenses: [], total: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [editing, setEditing] = useState(null) // expense object when editing
  const { success, error: toastError } = useToast()

  const fetchExpenses = async () => {
    try {
      const res = await api.get('/expenses')
      setData(res.data)
    } catch (err) {
      setError('Failed to load expenses')
      toastError('Failed to load expenses')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchExpenses() }, [])

  const remove = async (id) => {
    if (!confirm('Delete this expense?')) return
    await api.delete(`/expenses/${id}`)
    fetchExpenses()
    success('Expense deleted')
  }

  const startEdit = (exp) => setEditing({ ...exp, amount: String(exp.amount), date: exp.date?.slice(0,10) })
  const cancelEdit = () => setEditing(null)
  const saveEdit = async (e) => {
    e.preventDefault()
    const { _id, title, amount, category, date } = editing
    await api.put(`/expenses/${_id}`, { title, amount: Number(amount), category, date })
    setEditing(null)
    fetchExpenses()
    success('Expense updated')
  }

  const categories = ['All', 'Food', 'Travel', 'Bills', 'Shopping', 'Other']

  const filtered = data.expenses.filter((e) => {
    const matchesQuery = [e.title, e.category].some((v) => v.toLowerCase().includes(query.toLowerCase()))
    const matchesCat = category === 'All' || e.category === category
    return matchesQuery && matchesCat
  })

  const totalFiltered = filtered.reduce((sum, e) => sum + e.amount, 0)

  if (loading) return <p className="text-sm text-neutral-500">Loading...</p>

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="text-sm text-neutral-500">Total Spent (All)</div>
          <div className="mt-1 text-2xl font-semibold">₹{data.total.toFixed(2)}</div>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="text-sm text-neutral-500">Total Spent (Filtered)</div>
          <div className="mt-1 text-2xl font-semibold">₹{totalFiltered.toFixed(2)}</div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:ring-neutral-600"
          placeholder="Search by title or category"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white p-8 text-center dark:border-neutral-800 dark:bg-neutral-900">
          <img src="/empty.svg" alt="No data" className="mb-4 h-24 w-24 opacity-70" onError={(e)=>{e.currentTarget.style.display='none'}} />
          <div className="text-lg font-medium">No expenses found</div>
          <p className="mt-1 text-sm text-neutral-500">Try adjusting your search or add a new expense.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
          <table className="w-full border-collapse">
            <thead className="bg-neutral-50 dark:bg-neutral-900">
              <tr>
                <th className="p-3 text-left text-xs font-semibold text-neutral-600 dark:text-neutral-300">Title</th>
                <th className="p-3 text-left text-xs font-semibold text-neutral-600 dark:text-neutral-300">Amount</th>
                <th className="p-3 text-left text-xs font-semibold text-neutral-600 dark:text-neutral-300">Category</th>
                <th className="p-3 text-left text-xs font-semibold text-neutral-600 dark:text-neutral-300">Date</th>
                <th className="p-3 text-left text-xs font-semibold text-neutral-600 dark:text-neutral-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e._id} className="border-t border-neutral-100 dark:border-neutral-800">
                  <td className="p-3 text-sm">{e.title}</td>
                  <td className="p-3 text-sm">₹{e.amount.toFixed(2)}</td>
                  <td className="p-3 text-sm"><span className="inline-flex rounded-full bg-neutral-100 px-2 py-1 text-xs font-medium dark:bg-neutral-700">{e.category}</span></td>
                  <td className="p-3 text-sm">{new Date(e.date).toLocaleDateString()}</td>
                  <td className="p-3 text-sm">
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEdit(e)} className="rounded-md bg-neutral-100 px-3 py-1 text-sm hover:bg-neutral-200 dark:bg-neutral-700 dark:hover:bg-neutral-600">Edit</button>
                      <button onClick={() => remove(e._id)} className="rounded-md bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <div className="mb-3 text-lg font-semibold">Edit expense</div>
            <form onSubmit={saveEdit} className="grid gap-3">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Title</label>
                <input className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:ring-neutral-600" value={editing.title} onChange={(e)=>setEditing({...editing, title:e.target.value})} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Amount</label>
                  <input type="number" className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:ring-neutral-600" value={editing.amount} onChange={(e)=>setEditing({...editing, amount:e.target.value})} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Category</label>
                  <select className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100" value={editing.category} onChange={(e)=>setEditing({...editing, category:e.target.value})}>
                    {['Food','Travel','Bills','Shopping','Other'].map(c=> <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Date</label>
                <input type="date" className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:focus:ring-neutral-600" value={editing.date} onChange={(e)=>setEditing({...editing, date:e.target.value})} />
              </div>
              <div className="mt-2 flex items-center justify-end gap-2">
                <button type="button" onClick={cancelEdit} className="rounded-md bg-neutral-100 px-4 py-2 text-sm hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-600">Cancel</button>
                <button type="submit" className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/90">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
