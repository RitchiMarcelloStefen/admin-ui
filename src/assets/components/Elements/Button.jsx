function Button({ children, type = 'button', className = '', ...props }) {
  return (
    <button
      type={type}
      className={`h-12 w-full rounded-md bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
