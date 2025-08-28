import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import InputField from '../components/InputField';
import TextareaField from '../components/TextareaField';
import Button from '../components/Button';
import Card from '../components/Card';
import { contactInfo, socialLinks } from '../utils/data';

function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(data);
    toast.success('Pesan Anda berhasil terkirim!');
    reset();
  };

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
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            <Card>
              <h2 className="text-3xl font-heading font-bold text-dark mb-6">Kirim Pesan</h2>
              <form onSubmit={handleSubmit(onSubmit)}>
                <InputField
                  label="Nama Lengkap"
                  id="name"
                  type="text"
                  placeholder="Nama Anda"
                  register={register('name', { required: 'Nama lengkap wajib diisi' })}
                  error={errors.name}
                />
                <InputField
                  label="Email"
                  id="email"
                  type="email"
                  placeholder="email@contoh.com"
                  register={register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Format email tidak valid',
                    },
                  })}
                  error={errors.email}
                />
                <InputField
                  label="Subjek"
                  id="subject"
                  type="text"
                  placeholder="Subjek pesan Anda"
                  register={register('subject', { required: 'Subjek wajib diisi' })}
                  error={errors.subject}
                />
                <TextareaField
                  label="Pesan Anda"
                  id="message"
                  placeholder="Tulis pesan Anda di sini..."
                  rows={5}
                  register={register('message', { required: 'Pesan wajib diisi' })}
                  error={errors.message}
                />
                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </Button>
              </form>
            </Card>
          </motion.section>

          {/* Contact Info & Map */}
          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            <Card className="h-full flex flex-col">
              <h2 className="text-3xl font-heading font-bold text-dark mb-6">Informasi Kontak</h2>
              <div className="space-y-4 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <info.icon size={24} className="text-primary mr-3 flex-shrink-0" />
                    <span>{info.text}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-heading font-bold text-dark mb-4">Temukan Kami</h3>
              <div className="relative w-full h-64 bg-gray-200 rounded-lg overflow-hidden mb-6">
                {/* Placeholder for Google Maps iframe */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0000000000005!2d106.8271!3d-6.1751!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQ5JzQ1LjEiUyAxMDbCsDQ5JzM3LjYiRQ!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Seblak Sangar"
                ></iframe>
              </div>

              <h3 className="text-2xl font-heading font-bold text-dark mb-4">Ikuti Kami</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark hover:text-primary transition-colors duration-200"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <social.icon size={32} />
                  </a>
                ))}
              </div>
            </Card>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

export default Contact;