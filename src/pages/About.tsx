import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Award, Target, Users, Trophy } from "lucide-react";
import gymInterior from "@/assets/gym-interior.jpg";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission Driven",
      description: "Empowering individuals to achieve their peak physical potential through world-class training.",
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Building a supportive fitness family where everyone motivates and inspires each other.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Maintaining the highest standards in equipment, training, and member experience.",
    },
    {
      icon: Trophy,
      title: "Results",
      description: "Proven track record of transforming lives and helping members crush their goals.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-6xl md:text-7xl font-display font-bold mb-6">
              About <span className="text-gradient-primary">IronPulse</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              More than a gym - we're a movement dedicated to transforming lives through fitness
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold mb-6">
                Our <span className="text-gradient-primary">Story</span>
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 2008, IronPulse Fitness began with a simple vision: create a space where everyone,
                regardless of fitness level, feels empowered to pursue their goals.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                What started as a small community gym has evolved into a premium fitness destination,
                equipped with cutting-edge technology, world-class trainers, and a community that feels like family.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we're proud to have helped over 5,000 members transform their lives, and we're just getting started.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-20" />
              <img
                src={gymInterior}
                alt="Gym Interior"
                className="rounded-2xl border border-border relative z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-display font-bold mb-4">
              Our <span className="text-gradient-primary">Values</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 glow-primary group-hover:scale-110 transition-transform">
                  <value.icon className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-display font-bold mb-4">
              World-Class <span className="text-gradient-primary">Equipment</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Train with the best. Our facility features premium equipment from industry leaders,
              ensuring you have everything needed to reach your peak performance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {["Cardio Zone", "Strength Training", "Functional Fitness"].map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-2xl font-display font-bold mb-3 text-gradient-primary">
                  {area}
                </h3>
                <p className="text-muted-foreground">
                  State-of-the-art equipment designed for maximum results and safety.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;
