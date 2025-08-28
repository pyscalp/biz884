import { motion } from 'framer-motion';
import Card from '../components/Card';
import { teamMembers, values } from '../utils/data';
import { Users, Building, Globe, Heart } from 'lucide-react'; // Ensure these icons are imported

function About() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <div className="py-16 bg-light">
      <div className="container mx-auto px-4">
        {/* Company Story */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-4xl font-heading font-bold text-center text-dark mb-8">
            Kisah Seblak Sangar
          </h2>
          <Card className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-700 mb-4">
              Berawal dari kecintaan kami pada kuliner pedas, Seblak Sangar didirikan dengan satu misi: menyajikan seblak otentik dengan cita rasa yang tak terlupakan. Kami percaya bahwa seblak bukan hanya sekadar makanan, melainkan sebuah pengalaman rasa yang membangkitkan semangat.
            </p>
            <p className="text-lg text-gray-700">
              Setiap porsi Seblak Sangar dibuat dengan bahan-bahan segar pilihan, rempah-rempah berkualitas, dan tentunya, sentuhan "sangar" yang khas. Kami berkomitmen untuk terus berinovasi dan menjaga kualitas demi kepuasan para pecinta pedas di seluruh Indonesia.
            </p>
          </Card>
        </motion.section>

        {/* Our Values */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-4xl font-heading font-bold text-center text-dark mb-12">
            Nilai-Nilai Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="text-center p-6">
                  <value.icon size={48} className="text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-dark mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-4xl font-heading font-bold text-center text-dark mb-12">
            Tim Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="text-center p-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-primary"
                    loading="lazy"
                  />
                  <h3 className="text-xl font-semibold text-dark mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default About;