import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import { services } from '../utils/data';
import { Check } from 'lucide-react';

function Services() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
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
          Menu & Layanan Kami
        </motion.h1>

        {/* Service Cards */}
        <motion.section
          className="mb-16"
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Pricing & Features Overview */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-4xl font-heading font-bold text-center text-dark mb-12">
            Mengapa Memilih Seblak Sangar?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div variants={itemVariants}>
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-semibold text-dark mb-4">Kualitas Terjamin</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <Check size={20} className="text-green-500 mr-2 flex-shrink-0" />
                    <span>Bahan baku segar pilihan setiap hari.</span>
                  </li>
                  <li className="flex items-center">
                    <Check size={20} className="text-green-500 mr-2 flex-shrink-0" />
                    <span>Resep otentik dengan bumbu rempah alami.</span>
                  </li>
                  <li className="flex items-center">
                    <Check size={20} className="text-green-500 mr-2 flex-shrink-0" />
                    <span>Proses masak higienis dan standar kebersihan tinggi.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-semibold text-dark mb-4">Pilihan Pedas Sesuai Selera</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <Check size={20} className="text-green-500 mr-2 flex-shrink-0" />
                    <span>Level pedas bisa disesuaikan (level 1-5).</span>
                  </li>
                  <li className="flex items-center">
                    <Check size={20} className="text-green-500 mr-2 flex-shrink-0" />
                    <span>Beragam topping tambahan untuk kreasi seblakmu.</span>
                  </li>
                  <li className="flex items-center">
                    <Check size={20} className="text-green-500 mr-2 flex-shrink-0" />
                    <span>Pilihan menu vegetarian juga tersedia.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default Services;