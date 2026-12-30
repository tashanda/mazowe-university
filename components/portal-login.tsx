'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
export function PortalLogin() {
  const [sent, setSent] = useState(false),
    [email, setEmail] = useState(''),
    [busy, setBusy] = useState(false),
    [error, setError] = useState('')
  return (
    <form
      className="portal"
      onSubmit={async (event) => {
        event.preventDefault()
        const token = String(new FormData(event.currentTarget).get('code') || '').trim()
        setBusy(true)
        setError('')
        try {
          const auth = createClient().auth
          const result = sent
            ? await auth.verifyOtp({ email, token, type: 'email' })
            : await auth.signInWithOtp({ email })
          if (result.error) throw result.error
          if (sent) window.location.assign('/apply')
          else setSent(true)
        } catch {
          setError(
            sent
              ? 'We could not verify this code. Check your email or request a new code.'
              : 'We could not send a code. Check the address and try again later.',
          )
        } finally {
          setBusy(false)
        }
      }}
    >
      <h2 className="text-2xl">Sign in or create an account</h2>
      <p>Use your own email address. Return with the same address to resume a draft or check a decision.</p>
      <label>
        Email address
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          readOnly={sent}
          onChange={(e) => setEmail(e.target.value.trim())}
        />
      </label>
      {sent && (
        <label>
          Enter the code sent to your email
          <input name="code" autoComplete="one-time-code" inputMode="numeric" required />
        </label>
      )}
      {error && <p role="alert">{error}</p>}
      <button disabled={busy}>
        {busy ? 'Please wait…' : sent ? 'Verify code' : 'Email me a sign-in code'}
      </button>
      {sent && (
        <button type="button" onClick={() => setSent(false)}>
          Change email or request another code
        </button>
      )}
    </form>
  )
}
