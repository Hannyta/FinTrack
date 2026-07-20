export const Button = ({onClick, children, text, type = 'button'}) => {
  return (
    <button 
      className="btn" 
      onClick={onClick}
      type={type}
    >
      {text || children}
    </button>
  )
}