import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { authApi } from '../../api/index.js'

// Keep in step with RESEND_COOLDOWN_MS in backend/policy/emailVerification.v1.js.
const COOLDOWN_SECONDS = 60

/**
 * "Resend code" link for the email-verification step.
 * One job: ask the backend for a new code and show a countdown before it can be used again.
 *
 * @param {string}  email            account email the code was sent to
 * @param {number}  [initialCooldown] seconds to wait before the first click (0 when the first email failed)
 */
export default function ResendCodeButton({ email, initialCooldown = 0 }) {
  const [secondsLeft, setSecondsLeft] = useState(initialCooldown)
  const [sending, setSending] = useState(false)

  // Tick the countdown once per second until it reaches zero.
  useEffect(() => {
    if (secondsLeft <= 0) return undefined
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft])

  const handleResend = async () => {
    setSending(true)
    try {
      const { data } = await authApi.resendVerification(email)
      toast.success(data?.message || 'A new code has been requested.')
      setSecondsLeft(COOLDOWN_SECONDS)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send a new code. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const waiting = secondsLeft > 0
  return (
    <button
      type="button"
      onClick={handleResend}
      disabled={sending || waiting}
      className="w-full font-mono text-xs text-brass hover:text-brass-l disabled:text-text-m disabled:cursor-not-allowed transition-colors text-center"
    >
      {sending ? 'Sending...' : waiting ? `Resend code in ${secondsLeft}s` : 'Resend code'}
    </button>
  )
}
