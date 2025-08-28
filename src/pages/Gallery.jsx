import { motion } from 'framer-motion';
import GalleryGrid from '../components/GalleryGrid';
import { galleryImages } from '../utils/data';

function Gallery() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-heading font-bold text-center text-dark mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={sectionVariants}
        >
          Galeri Seblak Sangar
        </motion.h1>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          <GalleryGrid images={galleryImages} />
        </motion.section>
      </div>
    </div>
  );
}

export default Gallery;