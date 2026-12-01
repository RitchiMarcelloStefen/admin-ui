function CheckBox({ id, label, name = id, required = false }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-gray-03 accent-primary focus:ring-primary"
        name={name}
        id={id}
        required={required}
      />
      <label htmlFor={id} className="text-sm text-gray-01">
        {label}
      </label>
    </div>
  )
}

export default CheckBox