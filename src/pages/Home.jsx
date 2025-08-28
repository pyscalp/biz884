import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Button from '../components/Button';
import TestimonialCard from '../components/TestimonialCard';
import ServiceCard from '../components/ServiceCard';
import { services, testimonials } from '../utils/data';
import { Link } from 'react-router-dom';

function Home() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <>
      <Hero />

      {/* Services Preview Section */}
      <section className="py-16 bg-light">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-heading font-bold text-center text-dark mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Menu Andalan Kami
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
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
            {services.slice(0, 3).map((service, index) => (
              <motion.div key={index} variants={sectionVariants}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="text-center mt-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            <Link to="/services">
              <Button variant="primary" size="lg">Lihat Semua Menu</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-heading font-bold text-center text-dark mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Apa Kata Mereka?
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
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
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={sectionVariants}>
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl font-heading font-bold mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Siap Rasakan Sensasi Pedasnya?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 max-w-2xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Jangan tunda lagi! Segera kunjungi kami atau pesan online untuk pengalaman kuliner yang tak terlupakan.
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            <Link to="/contact">
              <Button variant="light" size="lg" className="bg-white text-primary hover:bg-gray-100">
                Hubungi Kami
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Home;