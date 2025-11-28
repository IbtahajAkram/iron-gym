import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import whatappLogo from "../assets/whatapp-logo.png"
const WhatsAppButton = () => {
  const handleClick = () => {
    // Replace with actual WhatsApp number
    window.open("https://wa.me/1234567890", "_blank");
  };

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-white  rounded-full flex items-center justify-center shadow-lg glow-accent group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
    >
      {/* .. */}
      <img src={whatappLogo} className="h-16 w-16 text-white group-hover:rotate-12 transition-transform" />
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75" />
    </motion.button>
  );
};

export default WhatsAppButton;
