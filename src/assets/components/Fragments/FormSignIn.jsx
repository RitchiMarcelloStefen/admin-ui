import { useState } from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import Button from '../Elements/Button'
import CheckBox from '../Elements/CheckBox'
import GoogleLogo from '../Elements/GoogleLogo'
import LabeledInput from '../Elements/LabeledInput'

function FormSignIn({ onSubmit, errorMessage, isSubmitting }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(email, password)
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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <LabeledInput
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex items-center justify-between gap-3">
          <CheckBox id="remember-me" label="Keep me signed in" />
          <button type="button" className="text-sm font-medium text-primary hover:underline">
            Forgot password?
          </button>
        </div>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Login'}
        </Button>
        {errorMessage && (
          <p role="alert" className="text-center text-sm text-red-600">
            {errorMessage}
          </p>
        )}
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
        <Link
          to="/register"
          className="text-sm font-semibold text-primary hover:underline"
        >
          Create an account
        </Link>
      </div>
    </>
  )
}

FormSignIn.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  errorMessage: PropTypes.string,
  isSubmitting: PropTypes.bool,
}

export default FormSignIn
