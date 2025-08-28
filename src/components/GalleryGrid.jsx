import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../utils/cn';

/**
 * Displays a responsive grid of images with fade-in animations and a simple lightbox.
 * @param {object} props - Component props.
 * @param {Array<object>} props.images - Array of image objects { src: string, alt: string, category: string }.
 * @param {string} [props.className] - Additional CSS classes for the grid container.
 */
function GalleryGrid({ images, className }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  };

  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6', className)}>
      {images.map((image, index) => (
        <motion.div
          key={index}
          className="relative group overflow-hidden rounded-lg shadow-md cursor-pointer"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          viewport={{ once: true, amount: 0.5 }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          onClick={() => setSelectedImage(image)}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-dark bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white text-lg font-semibold">{image.category}</p>
          </div>
        </motion.div>
      ))}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-dark bg-opacity-80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative bg-white rounded-lg p-4 max-w-3xl max-h-[90vh] overflow-hidden"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 text-dark hover:text-primary transition-colors"
                aria-label="Close image"
              >
                <X size={32} />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[80vh] object-contain mx-auto"
              />
              <p className="text-center text-dark mt-2 font-semibold">{selectedImage.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GalleryGrid;