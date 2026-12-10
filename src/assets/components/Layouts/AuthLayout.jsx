import { useContext } from 'react'
import Logo from '../Elements/Logo'
import {ThemeContext} from '../../../context/themeContext.jsx'

function AuthLayout({ children, title, description }) {
  const {theme} = useContext(ThemeContext);

  return (
    <main className={`flex min-h-screen items-center justify-center bg-special-mainBg px-4 py-10 sm:px-6 ${theme.name}`}>
      <div className="w-full max-w-md rounded-2xl border border-white bg-white p-7 shadow-xl shadow-slate-200/60 sm:p-10">
        <div className="mb-8">
          <Logo />
        </div>
        {(title || description) && (
          <header className="mb-8 text-center">
            {title && <h1 className="text-2xl font-semibold tracking-tight text-defaultBlack">{title}</h1>}
            {description && <p className="mt-2 text-sm leading-6 text-gray-02">{description}</p>}
          </header>
        )}
        {children}
      </div>
    </main>
  )
}

export default AuthLayout