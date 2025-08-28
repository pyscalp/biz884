import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

/**
 * Reusable Card component for displaying content.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {boolean} [props.hoverEffect=false] - Whether to apply a subtle hover effect.
 */
function Card({ children, className, hoverEffect = false, ...props }) {
  const baseClasses = 'bg-white rounded-lg shadow-md p-6';
  const hoverClasses = hoverEffect ? 'transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-[1.02]' : '';

  return (
    <motion.div
      className={cn(baseClasses, hoverClasses, className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default Card;