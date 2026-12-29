import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { authApi } from '../../api/index.js'
import ResendCodeButton from '../../components/auth/ResendCodeButton.jsx'
import { Button, Input } from '../../components/ui/index.jsx'

export default function VerifyEmail() {
  const email = useLocation().state?.email
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  if (!email) return <Navigate to="/login" replace />

  const submit = async (event) => {
    event.preventDefault()
    setBusy(true)
    try {
      await authApi.verifyEmail(code, email)
      toast.success('Email verified. Please sign in.')
      navigate('/login', { replace: true })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid or expired code')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-16"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, #0D4A3A 0%, #050510 60%)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-4">
            <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto drop-shadow-[0_0_20px_rgba(200,168,75,0.4)]">
              <circle cx="40" cy="40" r="38" fill="#0D4A3A" stroke="#C8A84B" strokeWidth="2" />
              <path d="M20 52 L26 32 L34 44 L40 26 L46 44 L54 32 L60 52 Z"
                fill="none" stroke="#C8A84B" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="40" cy="26" r="2.5" fill="#C8A84B" />
              <line x1="16" y1="58" x2="64" y2="58" stroke="#C8A84B" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </Link>
          <h1 className="font-display text-3xl font-bold text-text-p mb-1">Verify your email</h1>
          <p className="font-body text-text-m text-sm">Enter the 6-digit code sent to {email}</p>
        </div>

        <div className="bg-surface border border-border rounded-card p-6 shadow-card">
          <form onSubmit={submit} className="space-y-4" noValidate>
            <Input
              label="Verification Code"
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              aria-label="Verification code"
              className="text-center text-2xl tracking-[0.4em] font-mono"
              placeholder="000000"
              autoFocus
            />
            <Button
              type="submit"
              variant="primary"
              loading={busy}
              disabled={code.length !== 6}
              className="w-full"
              iconRight={!busy && <ArrowRight className="w-4 h-4" />}
            >
              {busy ? 'Verifying...' : 'Verify'}
            </Button>
            <ResendCodeButton email={email} />
          </form>
        </div>
      </motion.div>
    </div>
  )
}
