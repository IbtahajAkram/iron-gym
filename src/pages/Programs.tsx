import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServiceCard from "@/components/ServiceCard";
import { Dumbbell, Zap, Heart, Users, Target, Activity, Flame, Wind } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      icon: Dumbbell,
      title: "Weight Training",
      description: "Build lean muscle mass and increase strength with our comprehensive weight training programs. Perfect for beginners to advanced lifters.",
    },
    {
      icon: Zap,
      title: "HIIT Classes",
      description: "High-intensity interval training sessions designed to torch calories, boost metabolism, and improve cardiovascular endurance.",
    },
    {
      icon: Heart,
      title: "Yoga & Pilates",
      description: "Improve flexibility, balance, and mental clarity through our expert-led yoga and pilates sessions for all skill levels.",
    },
    {
      icon: Flame,
      title: "CrossFit",
      description: "Intense functional fitness workouts combining weightlifting, cardio, and gymnastics for total body transformation.",
    },
    {
      icon: Target,
      title: "Personal Training",
      description: "One-on-one customized training programs tailored to your specific goals, fitness level, and schedule.",
    },
    {
      icon: Users,
      title: "Group Classes",
      description: "Join energetic group sessions including Zumba, spin, boot camp, and more. Stay motivated with community support.",
    },
    {
      icon: Activity,
      title: "Cardio Zone",
      description: "Access our premium cardio equipment including treadmills, bikes, rowers, and ellipticals for endurance training.",
    },
    {
      icon: Wind,
      title: "Nutrition Coaching",
      description: "Personalized diet plans and nutrition guidance to complement your training and maximize results.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-6xl md:text-7xl font-display font-bold mb-6">
              Our <span className="text-gradient-primary">Programs</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive fitness programs designed to help you achieve any goal - from weight loss to muscle building
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <ServiceCard key={index} {...program} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-5xl font-display font-bold mb-6">
              Not Sure Where to <span className="text-gradient-primary">Start</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Book a free consultation with one of our expert trainers who will help you choose the perfect program for your goals.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-primary hover:opacity-90 text-blue-600 font-bold text-lg px-12 py-4 rounded-lg glow-primary"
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

export default Programs;
