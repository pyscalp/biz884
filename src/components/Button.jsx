import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

/**
 * Reusable Button component with variants and hover effects.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline' | 'ghost'} [props.variant='primary'] - The button's visual style.
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - The button's size.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {React.MouseEventHandler<HTMLButtonElement>} [props.onClick] - Click event handler.
 * @param {string} [props.type='button'] - Button type (e.g., 'submit', 'button').
 */
function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-red-700 focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-orange-600 focus:ring-secondary',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
    ghost: 'text-dark hover:bg-gray-100 focus:ring-gray-200',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3.5 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className, disabled && 'opacity-50 cursor-not-allowed')}
      onClick={onClick}
      disabled={disabled}
      type={type}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default Button;