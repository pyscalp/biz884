import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90 z-0"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 p-4 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl md:text-6xl font-heading font-extrabold mb-4 leading-tight"
          variants={itemVariants}
        >
          <span className="block">Rasakan Sensasi Pedas Menggila!</span>
          <span className="block text-accent">Seblak Sangar: Pedasnya Bikin Nagih!</span>
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Perpaduan sempurna rempah pilihan dan level pedas sesuai seleramu. Siap-siap ketagihan dengan setiap suapan!
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link to="/services">
            <Button variant="light" size="lg" className="bg-white text-primary hover:bg-gray-100">
              Lihat Menu Kami
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;