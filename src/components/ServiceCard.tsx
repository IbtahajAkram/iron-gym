import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon: Icon, title, description, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative"
    >
      <div className="relative bg-card border border-border rounded-xl p-8 h-full overflow-hidden transition-all duration-300 hover:border-primary/50">
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl" />
        
        {/* Icon */}
        <div className="relative mb-6">
          <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center glow-primary group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-8 h-8 text-[#1aafff]" />
          </div>
        </div>

        {/* Content */}
        <h3 className="text-2xl font-display font-bold mb-3 text-foreground group-hover:text-gradient-primary transition-all">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-500" />
      </div>
    </motion.div>
  );
};

export default ServiceCard;
