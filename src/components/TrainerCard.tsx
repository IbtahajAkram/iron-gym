import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Instagram, Linkedin, Twitter } from "lucide-react";

interface TrainerCardProps {
  name: string;
  specialty: string;
  experience: string;
  image: string;
  index: number;
}

const TrainerCard = ({ name, specialty, experience, image, index }: TrainerCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <motion.img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Social Icons - Appear on Hover */}
          <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <a href="#" className="w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-display font-bold mb-2 text-gradient-primary">
            {name}
          </h3>
          <p className="text-foreground font-semibold mb-1">{specialty}</p>
          <p className="text-muted-foreground text-sm mb-4">{experience}</p>
          
          <Button 
            className="w-full bg-gradient-primary hover:opacity-90 text-white font-semibold glow-primary"
          >
            Book Session
          </Button>
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default TrainerCard;
