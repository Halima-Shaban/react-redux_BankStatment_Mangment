import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

export default function App() {
  const dispatch = useDispatch()
  const balance = useSelector(state => state.bank.balance)
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated)

  const [depositAmount, setDepositAmount] = useState('')
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [statusMessage, setStatusMessage] = useState('Welcome! Please login to manage your account.')

  const handleLogin = () => {
    dispatch({ type: 'LOGIN' })
    setStatusMessage('Logged in. You can deposit, withdraw, or check your balance.')
  }

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' })
    setStatusMessage('Logged out. Login again to access banking actions.')
  }
  //deposit logic
  const handleDeposit = event => {
    event.preventDefault()
    const value = Number(depositAmount)
    // validation 
    if (!value || value <= 0) {
      setStatusMessage('Enter a valid deposit amount.')
      return
    }
    dispatch({ type: 'DEPOSIT', payload: value })
    setDepositAmount('')
    setStatusMessage(`Deposited ₹${value.toFixed(2)} successfully.`)
  }
    //withdraw logic
  const handleWithdraw = event => {
    event.preventDefault()
    const value = Number(withdrawAmount)
    // validation 
    if (!value || value <= 0) {
      setStatusMessage('Enter a valid withdrawal amount.')
      return
    }
    if (value > balance) {
      setStatusMessage('Insufficient balance for this withdrawal.')
      return
    }
    dispatch({ type: 'WITHDRAW', payload: value })
    setWithdrawAmount('')
    setStatusMessage(`Withdrew ₹${value.toFixed(2)} successfully.`)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full rounded-3xl border border-slate-700 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Banking Management</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleLogin}
                className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isAuthenticated}
              >
                Login
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-slate-700 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!isAuthenticated}
              >
                Logout
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols">
            <section className="space-y-6 rounded-3xl bg-slate-950/80 p-6 ring-1 ring-slate-700 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400">Current balance</p>
                  <p className="mt-2 text-4xl font-semibold text-white">₹{balance.toFixed(2)}</p>
                </div>
                <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${isAuthenticated ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>
                  {isAuthenticated ? 'Authenticated' : 'Guest'}
                </span>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
                <p className="mt-2 text-base leading-7 text-slate-200">{statusMessage}</p>
              </div>

              <form onSubmit={handleDeposit} className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <label className="block text-sm font-medium text-slate-300">Deposit amount</label>
                  <input
                    value={depositAmount}
                    onChange={event => setDepositAmount(event.target.value)}
                    type="number"
                    min="0"
                    placeholder="₹0.00"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    disabled={!isAuthenticated}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={!isAuthenticated}
                >
                  Deposit funds
                </button>
              </form>

              <form onSubmit={handleWithdraw} className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <label className="block text-sm font-medium text-slate-300">Withdraw amount</label>
                  <input
                    value={withdrawAmount}
                    onChange={event => setWithdrawAmount(event.target.value)}
                    type="number"
                    min="0"
                    placeholder="₹0.00"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    disabled={!isAuthenticated}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-slate-700 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={!isAuthenticated}
                >
                  Withdraw funds
                </button>
              </form>
            </section>

           
          </div>
        </div>
      </div>
    </div>
  )
}

