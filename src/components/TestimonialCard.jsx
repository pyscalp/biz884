import { Star } from 'lucide-react';
import Card from './Card';

/**
 * Displays a single testimonial.
 * @param {object} props - Component props.
 * @param {string} props.name - Name of the person giving the testimonial.
 * @param {string} props.quote - The testimonial quote.
 * @param {number} props.rating - Rating out of 5.
 */
function TestimonialCard({ name, quote, rating }) {
  return (
    <Card className="flex flex-col items-center text-center p-6">
      <div className="flex mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={20}
            fill={i < rating ? '#ECC94B' : 'none'}
            stroke={i < rating ? '#ECC94B' : '#CBD5E0'}
            className="mx-0.5"
          />
        ))}
      </div>
      <p className="text-lg italic mb-4 text-gray-700">"{quote}"</p>
      <p className="font-semibold text-primary">- {name}</p>
    </Card>
  );
}

export default TestimonialCard;