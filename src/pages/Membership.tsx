import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PricingCard from "@/components/PricingCard";

const Membership = () => {
  const plans = [
    {
      title: "Monthly",
      price: "79",
      period: "month",
      features: [
        "Unlimited gym access",
        "All group classes included",
        "Locker room & shower facilities",
        "Free fitness assessment",
        "Mobile app access",
        "Guest pass (2 per month)",
      ],
    },
    {
      title: "Quarterly",
      price: "199",
      period: "3 months",
      popular: true,
      features: [
        "Everything in Monthly",
        "20% discount (save $38)",
        "1 free personal training session",
        "Nutrition consultation",
        "Priority class booking",
        "Exclusive member events",
        "Guest pass (3 per month)",
      ],
    },
    {
      title: "Annual",
      price: "699",
      period: "year",
      features: [
        "Everything in Quarterly",
        "30% discount (save $249)",
        "5 free personal training sessions",
        "Monthly nutrition coaching",
        "Free merchandise pack",
        "VIP locker",
        "Unlimited guest passes",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-6xl md:text-7xl font-display font-bold mb-6">
              Choose Your <span className="text-gradient-primary">Plan</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Flexible membership options designed to fit your lifestyle and budget
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <PricingCard key={index} {...plan} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-display font-bold mb-4">
              All Plans <span className="text-gradient-primary">Include</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              "24/7 gym access",
              "State-of-the-art equipment",
              "Clean facilities",
              "Expert staff support",
              "Free Wi-Fi",
              "Secure parking",
              "Online class booking",
              "Progress tracking app",
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 bg-background/50 backdrop-blur-sm rounded-lg p-4 border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-gradient-primary" />
                <span className="text-foreground font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-display font-bold mb-4">
              Frequently Asked <span className="text-gradient-primary">Questions</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "Can I freeze my membership?",
                a: "Yes! You can freeze your membership for up to 2 months per year for a small fee.",
              },
              {
                q: "Is there a cancellation fee?",
                a: "No cancellation fees. Monthly memberships require 30 days notice. Quarterly and Annual are prepaid.",
              },
              {
                q: "Can I upgrade my plan?",
                a: "Absolutely! You can upgrade anytime and we'll credit your existing membership.",
              },
              {
                q: "Do you offer student discounts?",
                a: "Yes! Students get 15% off with valid student ID.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-display font-bold mb-2 text-gradient-primary">
                  {faq.q}
                </h3>
                <p className="text-muted-foreground">{faq.a}</p>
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

export default Membership;
