import Card from './Card';
import Button from './Button';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Displays a single service offering.
 * @param {object} props - Component props.
 * @param {string} props.title - Title of the service.
 * @param {string} props.description - Description of the service.
 * @param {string} props.price - Price of the service.
 * @param {React.ElementType} props.icon - Lucide React icon component.
 * @param {Array<string>} props.features - List of features included in the service.
 */
function ServiceCard({ title, description, price, icon: Icon, features }) {
  return (
    <Card hoverEffect className="flex flex-col items-center text-center p-6">
      {Icon && <Icon size={48} className="text-primary mb-4" />}
      <h3 className="text-2xl font-heading font-bold text-dark mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{description}</p>
      <div className="text-3xl font-bold text-secondary mb-4">{price}</div>
      <ul className="text-left w-full mb-6 space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center text-gray-700">
            <Check size={18} className="text-green-500 mr-2 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link to="/contact" className="mt-auto">
        <Button variant="primary">Pesan Sekarang</Button>
      </Link>
    </Card>
  );
}

export default ServiceCard;