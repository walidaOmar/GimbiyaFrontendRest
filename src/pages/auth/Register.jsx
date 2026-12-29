import { useState }       from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion }          from 'framer-motion'
import { Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { authApi }         from '../../api/index.js'
import { STATE_OPTIONS }   from '../../config/regions.js'
import { Button, Input, Select } from '../../components/ui/index.jsx'
import toast               from 'react-hot-toast'

export default function Register() {
  const navigate       = useNavigate()
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoad]  = useState(false)
  const [errors, setErrors] = useState({})

  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '',
    assignedState: STATE_OPTIONS[0].value,
  })
  const [consent, setConsent] = useState(false)

  const set = (key) => (e) => {
    setForm(p => ({ ...p, [key]: e.target.value }))
    setErrors(p => ({ ...p, [key]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name  || form.name.length < 2)  e.name     = 'Name must be at least 2 characters'
    if (!form.email)                           e.email    = 'Email is required'
    if (!form.password || form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (!consent)                              e.consent  = 'You must accept the terms and privacy notice'
    return e
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoad(true)
    try {
      const { data } = await authApi.signup({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        assignedState: form.assignedState,
      })
      // The account exists either way. Only claim the email was sent when the backend says so.
      if (data?.emailSent !== false) toast.success('Account created! Check your email for a verification code.')
      else toast('Account created, but we could not send your code. Tap Resend code.', { icon: '⚠️' })
      navigate('/verify-email', { state: { email: form.email }, replace: true })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoad(false)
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
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-4">
            <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto drop-shadow-[0_0_20px_rgba(200,168,75,0.4)]">
              <circle cx="40" cy="40" r="38" fill="#0D4A3A" stroke="#C8A84B" strokeWidth="2"/>
              <path d="M20 52 L26 32 L34 44 L40 26 L46 44 L54 32 L60 52 Z"
                    fill="none" stroke="#C8A84B" strokeWidth="2" strokeLinejoin="round"/>
              <circle cx="40" cy="26" r="2.5" fill="#C8A84B"/>
              <line x1="16" y1="58" x2="64" y2="58" stroke="#C8A84B" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </Link>
          <h1 className="font-display text-3xl font-bold text-text-p mb-1">
            Join Gimbiya Mall
          </h1>
          <p className="font-body text-text-m text-sm">
            Create your free shopper account in seconds
          </p>
        </div>

        <div className="bg-surface border border-border rounded-card p-6 shadow-card">
            <form onSubmit={handleRegister} className="space-y-4" noValidate>
              <Input label="Full Name" placeholder="Fatima Aliyu" icon={User}
                value={form.name} onChange={set('name')} error={errors.name} autoFocus />

              <Input label="Email Address" type="email" placeholder="you@example.com" icon={Mail}
                value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />

              <Input label="Phone Number" type="tel" placeholder="+234 803 000 0000" icon={Phone}
                value={form.phone} onChange={set('phone')} error={errors.phone} />

              <div className="space-y-1.5">
                <label className="input-label">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-m" />
                  <input
                    type={showPw ? 'text' : 'password'}
                    placeholder="At least 8 characters"
                    value={form.password}
                    onChange={set('password')}
                    className={`input pl-10 pr-10 ${errors.password ? 'border-danger' : ''}`}
                    autoComplete="new-password"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-m hover:text-brass transition-colors">
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-danger">{errors.password}</p>}
              </div>

              <Select label="My Market" value={form.assignedState}
                onChange={set('assignedState')} options={STATE_OPTIONS} />

              <div>
                <label className="flex items-start gap-3 text-sm text-text-m">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => { setConsent(event.target.checked); setErrors((current) => ({ ...current, consent: '' })) }}
                    className="mt-0.5 h-4 w-4 rounded border-border accent-brass"
                    aria-describedby={errors.consent ? 'consent-error' : undefined}
                  />
                  <span>I agree to the <Link to="/terms" className="text-brass hover:underline">Terms</Link>, acknowledge the <Link to="/privacy" className="text-brass hover:underline">Privacy Policy</Link>, and agree to receive account emails.</span>
                </label>
                {errors.consent && <p id="consent-error" className="mt-1 text-xs text-danger">{errors.consent}</p>}
              </div>

              <Button type="submit" variant="primary" loading={loading} className="w-full"
                iconRight={!loading && <ArrowRight className="w-4 h-4" />}>
                {loading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>

          <div className="mt-5 pt-4 border-t border-border text-center">
            <p className="font-body text-xs text-text-d mb-3">
              Merchants, riders, affiliate officers and Gimbiya staff: accounts are created for you by Gimbiya. Use Sign in.
            </p>
            <p className="font-body text-sm text-text-m">
              Already have an account?{' '}
              <Link to="/login" className="text-brass hover:text-brass-l font-semibold transition-colors">
                Sign in →
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
