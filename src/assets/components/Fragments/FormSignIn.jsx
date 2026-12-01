import { useState } from 'react'
import Button from '../Elements/Button'
import CheckBox from '../Elements/CheckBox'
import GoogleLogo from '../Elements/GoogleLogo'
import LabeledInput from '../Elements/LabeledInput'

function FormSignIn({ onSwitch }) {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Authentication is not connected yet.')
  }

  return (
    <>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <LabeledInput
          id="email"
          label="Email address"
          type="email"
          placeholder="hello@example.com"
          autoComplete="email"
        />
        <LabeledInput
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
        />
        <div className="flex items-center justify-between gap-3">
          <CheckBox id="remember-me" label="Keep me signed in" />
          <button type="button" className="text-sm font-medium text-primary hover:underline">
            Forgot password?
          </button>
        </div>
        <Button type="submit">Login</Button>
        {message && <p role="status" className="text-center text-sm text-gray-02">{message}</p>}
      </form>

      <div className="my-7 flex items-center gap-4 text-xs text-gray-03">
        <span className="h-px flex-1 bg-gray-05" />
        <span>or sign in with</span>
        <span className="h-px flex-1 bg-gray-05" />
      </div>

      <button
        type="button"
        className="flex h-12 w-full items-center justify-center gap-3 rounded-md border border-gray-05 bg-white text-sm font-medium text-gray-01 transition-colors hover:bg-gray-06 focus:outline-none focus:ring-2 focus:ring-primary/20"
      >
        <GoogleLogo />
        Continue with Google
      </button>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={onSwitch}
          className="text-sm font-semibold text-primary hover:underline"
        >
          Create an account
        </button>
      </div>
    </>
  )
}

export default FormSignIn
