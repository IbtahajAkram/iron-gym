import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "./ui/button";

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
  index: number;
}

const PricingCard = ({ title, price, period, features, popular, index }: PricingCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className={`relative group ${popular ? 'md:scale-105' : ''}`}
    >
      {popular && (
        <div className="absolute -top-6 z-50 left-1/2 -translate-x-1/2 bg-white text-primary-foreground px-6 py-2 rounded-full font-bold text-sm glow-primary">
          MOST POPULAR
        </div>
      )}

      <div className={`relative bg-card border-2 rounded-2xl p-8 h-full overflow-hidden transition-all duration-300 ${
        popular ? 'border-primary glow-primary' : 'border-border hover:border-primary/50'
      }`}>
        {/* Background Glow */}
        <div className={`absolute inset-0 transition-opacity duration-300 ${
          popular ? 'bg-gradient-primary opacity-10' : 'bg-gradient-primary opacity-0 group-hover:opacity-10'
        }`} />

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-2xl font-display font-bold mb-2 text-foreground">{title}</h3>
          <div className="mb-6">
            <span className="text-5xl font-display font-bold text-gradient-primary">${price}</span>
            <span className="text-muted-foreground ml-2">/{period}</span>
          </div>

          <ul className="space-y-4 mb-8">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <Button 
            className={`w-full font-bold ${
              popular 
                ? 'bg-gradient-primary hover:opacity-90 glow-primary text-white' 
                : 'bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground'
            }`}
          >
            Choose Plan
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default PricingCard;
