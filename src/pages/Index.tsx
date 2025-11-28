import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import AnimatedCounter from "@/components/AnimatedCounter";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Dumbbell, Heart, Users, Zap, Target, TrendingUp } from "lucide-react";

const Index = () => {
  const services = [
    {
      icon: Dumbbell,
      title: "Weight Training",
      description: "Build strength and muscle with our advanced equipment and expert guidance.",
    },
    {
      icon: Zap,
      title: "HIIT Classes",
      description: "High-intensity interval training for maximum calorie burn and endurance.",
    },
    {
      icon: Heart,
      title: "Yoga & Wellness",
      description: "Find balance and flexibility with our mindful yoga and meditation sessions.",
    },
    {
      icon: Target,
      title: "Personal Training",
      description: "One-on-one coaching tailored to your specific fitness goals and needs.",
    },
    {
      icon: TrendingUp,
      title: "CrossFit",
      description: "Intense functional fitness workouts that challenge your limits every day.",
    },
    {
      icon: Users,
      title: "Group Classes",
      description: "Stay motivated with energetic group sessions and community support.",
    },
  ];

  const stats = [
    { number: 5000, suffix: "+", label: "Active Members" },
    { number: 50, suffix: "+", label: "Expert Trainers" },
    { number: 100, suffix: "+", label: "Programs" },
    { number: 15, suffix: "+", label: "Years Experience" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Services Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary" />
        
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-4">
              Our <span className="text-gradient-primary">Programs</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our comprehensive range of fitness programs designed for all levels
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-display font-bold mb-2">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Ready to <span className="text-gradient-primary">Transform</span> Your Life?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of members who have achieved their fitness goals with IronPulse
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-primary hover:opacity-90 text-blue-500 font-bold text-lg px-12 py-4 rounded-lg glow-primary"
            >
              Start Your Journey Today
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
