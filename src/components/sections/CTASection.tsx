import { motion } from "framer-motion";
import { ArrowRight, Snowflake } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/cta-bg.jpg"
          alt="Recovery Journey"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ocean-deep/80 backdrop-blur-[2px]" />
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -right-32 w-96 h-96 border border-white/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-48 -left-48 w-[500px] h-[500px] border border-white/5 rounded-full"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ice/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Snowflake className="w-10 h-10 text-white" />
          </motion.div>

          {/* Headline */}
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 leading-tight">
            Start Your Recovery Journey{" "}
            <span className="text-ice">Today</span>
          </h2>

          {/* Subtext */}
          <p className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Take the first step towards a healthier, more resilient you.
            Book your session now and experience the transformative power of cold & heat therapy.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/booking">
              <Button variant="frost" size="xl">
                Book Your First Session
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/#contact">
              <Button variant="heroOutline" size="xl">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 flex items-center justify-center gap-8 text-white/60 text-sm"
          >
            <span>✓ No commitment required</span>
            <span>✓ Free consultation</span>
            <span>✓ Expert guidance</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};