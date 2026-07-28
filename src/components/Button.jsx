import '../styles/components/Button.css';

export const Button = ({
  onClick,
  children, 
  text, 
  type = 'button',
  variant = 'primary',
  disabled = false,
}) => {
  return (
    <button 
      className={`btn btn-${variant}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {text || children}
    </button>
  )
};