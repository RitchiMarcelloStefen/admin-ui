import { useState } from 'react'
import './App.css'
import SignInPage from './pages/SignIn'
import SignUpPage from './pages/SignUp'

function App() {
  const [page, setPage] = useState(import.meta.env.DEV ? 'sign-up' : 'sign-in')

  return page === 'sign-in' ? (
    <SignInPage onSwitch={() => setPage('sign-up')} />
  ) : (
    <SignUpPage onSwitch={() => setPage('sign-in')} />
  )
}

export default App