import '../styles/components/Button.css';

export const Button = ({
  onClick,
  children, 
  text, 
  type = 'button',
  variant = 'primary',
  disabled = false,
  ...props
}) => {
  return (
    <button 
      className={`btn btn-${variant}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
      {...props}
    >
      {text || children}
    </button>
  )
};