function LabeledInput({
  id,
  label,
  type = 'text',
  placeholder,
  autoComplete,
  required = true,
  minLength,
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-defaultBlack">
        {label}
      </label>
      <input
        type={type}
        className="h-12 w-full rounded-md border border-gray-05 bg-white px-4 text-sm text-defaultBlack placeholder:text-gray-03 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        placeholder={placeholder}
        name={id}
        id={id}
        autoComplete={autoComplete}
        required={required}
        minLength={minLength}
      />
    </div>
  )
}

export default LabeledInput