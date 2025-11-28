import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-gym.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background z-10" />
        <motion.img
          src={heroImage}
          alt="Gym Hero"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        />
        {/* Neon Glow Overlays */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-[120px] animate-pulse-glow animation-delay-1000" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-20 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-6 px-6 py-2 bg-card/50 backdrop-blur-sm border border-primary/30 rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-primary font-semibold">🔥 #1 Fitness Center</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 leading-tight">
              <span className="text-gradient-primary block">Transform</span>
              <span className="text-foreground">Your Body</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Elevate your mind, unleash your potential with cutting-edge equipment and world-class trainers
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-primary hover:opacity-90 font-bold text-white text-lg px-8 py-6 glow-primary group"
                >
                  Join Now
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg px-8 py-6 group"
                >
                  <Play className="mr-2 group-hover:scale-110 transition-transform" />
                  Watch Tour
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Floating 3D Elements */}
          <div className="absolute top-20 left-10 hidden lg:block">
            <motion.div
              className="w-20 h-20 bg-gradient-primary rounded-lg perspective-1000 preserve-3d glow-primary"
              animate={{
                rotateY: [0, 360],
                y: [0, -20, 0],
              }}
              transition={{
                rotateY: { duration: 8, repeat: Infinity, ease: "linear" },
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              }}
            />
          </div>

          <div className="absolute bottom-20 right-10 hidden lg:block">
            <motion.div
              className="w-24 h-24 bg-gradient-secondary rounded-full perspective-1000 preserve-3d glow-secondary"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-primary rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
