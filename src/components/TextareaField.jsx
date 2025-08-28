import { cn } from '../utils/cn';

/**
 * Reusable TextareaField component for forms.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the textarea field.
 * @param {string} props.id - The unique ID for the textarea field.
 * @param {string} [props.placeholder] - The placeholder text.
 * @param {object} props.register - React Hook Form register function.
 * @param {object} [props.error] - React Hook Form error object for this field.
 * @param {string} [props.className] - Additional CSS classes for the textarea.
 * @param {number} [props.rows=4] - Number of rows for the textarea.
 */
function TextareaField({ label, id, placeholder, register, error, className, rows = 4, ...props }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-dark text-sm font-semibold mb-2">
        {label}
      </label>
      <textarea
        id={id}
        placeholder={placeholder}
        rows={rows}
        className={cn(
          'shadow appearance-none border rounded w-full py-2 px-3 text-dark leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          error ? 'border-red-500' : 'border-gray-300',
          className
        )}
        {...register}
        {...props}
      ></textarea>
      {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
    </div>
  );
}

export default TextareaField;