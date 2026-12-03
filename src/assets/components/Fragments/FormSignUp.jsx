import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../Elements/Button'
import CheckBox from '../Elements/CheckBox'
import GoogleLogo from '../Elements/GoogleLogo'
import LabeledInput from '../Elements/LabeledInput'

function FormSignUp() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('The form is valid, but authentication is not connected yet.')
  }

  return (
    <>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <LabeledInput
          id="name"
          label="Name"
          placeholder="Your name"
          autoComplete="name"
        />
        <LabeledInput
          id="signup-email"
          label="Email address"
          type="email"
          placeholder="hello@example.com"
          autoComplete="email"
        />
        <LabeledInput
          id="signup-password"
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          minLength={8}
        />
        <CheckBox
          id="accept-terms"
          label="By continuing, you agree to our terms of service."
          required
        />
        <Button type="submit">Sign up</Button>
        {message && <p role="status" className="text-center text-sm text-gray-02">{message}</p>}
      </form>

      <div className="my-7 flex items-center gap-4 text-xs text-gray-03">
        <span className="h-px flex-1 bg-gray-05" />
        <span>or sign up with</span>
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
        <Link
          to="/login"
          className="font-semibold text-primary hover:underline"
        >
          Sign In Here
        </Link>
      </div>
    </>
  )
}

export default FormSignUp
