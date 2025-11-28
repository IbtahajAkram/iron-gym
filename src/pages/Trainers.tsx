import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TrainerCard from "@/components/TrainerCard";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

const Trainers = () => {
  const trainers = [
    {
      name: "Marcus Steel",
      specialty: "Strength & Conditioning",
      experience: "12+ years experience, NASM Certified",
      image: trainer1,
    },
    {
      name: "Sarah Phoenix",
      specialty: "HIIT & CrossFit",
      experience: "8+ years experience, CrossFit L2 Trainer",
      image: trainer2,
    },
    {
      name: "Maya Zen",
      specialty: "Yoga & Wellness",
      experience: "10+ years experience, RYT 500 Certified",
      image: trainer3,
    },
    {
      name: "Derek Thunder",
      specialty: "Boxing & Cardio",
      experience: "15+ years experience, Former Pro Boxer",
      image: trainer1,
    },
    {
      name: "Elena Grace",
      specialty: "Personal Training",
      experience: "6+ years experience, ACE Certified",
      image: trainer2,
    },
    {
      name: "Jordan Blaze",
      specialty: "Athletic Performance",
      experience: "9+ years experience, CSCS Certified",
      image: trainer3,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-6xl md:text-7xl font-display font-bold mb-6">
              Meet Our <span className="text-gradient-primary">Expert Trainers</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              World-class certified professionals dedicated to helping you achieve your fitness goals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <TrainerCard key={index} {...trainer} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-display font-bold mb-4">
              Why Our Trainers <span className="text-gradient-primary">Stand Out</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              All our trainers hold industry-recognized certifications and undergo continuous education
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { stat: "50+", label: "Certified Trainers" },
              { stat: "200+", label: "Years Combined Experience" },
              { stat: "98%", label: "Client Success Rate" },
              { stat: "5000+", label: "Lives Transformed" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-display font-bold text-gradient-primary mb-2">
                  {item.stat}
                </div>
                <div className="text-muted-foreground font-medium">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-5xl font-display font-bold mb-6">
              Ready to Work with a <span className="text-gradient-primary">Pro</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Book a free consultation to find the perfect trainer match for your goals
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-primary hover:opacity-90 text-blue-500 font-bold text-lg px-12 py-4 rounded-lg glow-primary"
            >
              Book Free Consultation
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Trainers;
