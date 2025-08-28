import clsx from 'clsx';

/**
 * Utility function to conditionally join Tailwind CSS classes.
 * @param {...(string|object|Array)} inputs - Class names or objects mapping class names to booleans.
 * @returns {string} The combined class string.
 */
export function cn(...inputs) {
  return clsx(inputs);
}