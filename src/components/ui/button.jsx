export function Button({ children, className = '', style = {}, ...props }) {
  return (
    <button
      {...props}
      className={"inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium " + className}
      style={style}
    >
      {children}
    </button>
  )
}
export default Button
