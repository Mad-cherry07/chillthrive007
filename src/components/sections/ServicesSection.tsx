import { motion } from "framer-motion";
import { Snowflake, Flame, Wind, Sparkles, ArrowRight, Clock, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "ice-bath",
    icon: Snowflake,
    title: "Ice Bath Therapy",
    description: "Cold immersion therapy designed to reduce inflammation, improve circulation, and enhance mental toughness.",
    benefits: ["Muscle recovery", "Reduced soreness", "Improved focus", "Stress regulation"],
    duration: "30 - 60 min",
    color: "from-ice to-ice-light",
    iconBg: "bg-ice/20",
    iconColor: "text-ice",
  },
  {
    id: "jacuzzi",
    icon: Flame,
    title: "Jacuzzi Therapy",
    description: "Warm hydrotherapy for muscle relaxation and nervous system calm. Perfect for unwinding after a long day.",
    benefits: ["Muscle relaxation", "Improved blood flow", "Stress relief", "Better sleep"],
    duration: "45 - 90 min",
    color: "from-warmth to-warmth/60",
    iconBg: "bg-warmth/20",
    iconColor: "text-warmth",
  },
  {
    id: "steam",
    icon: Wind,
    title: "Steam Bath",
    description: "Detoxifying heat therapy for relaxation and respiratory health. Cleanse your body and clear your mind.",
    benefits: ["Detoxification", "Skin rejuvenation", "Mental relaxation", "Respiratory health"],
    duration: "30 - 60 min",
    color: "from-muted-foreground/40 to-muted-foreground/20",
    iconBg: "bg-muted",
    iconColor: "text-muted-foreground",
  },
  {
    id: "combo",
    icon: Sparkles,
    title: "Combo Packages",
    description: "Experience the full recovery journey with our carefully curated combination therapies for maximum benefits.",
    benefits: ["Complete recovery", "Best value", "Holistic wellness", "Personalized"],
    duration: "90 - 180 min",
    color: "from-ocean-deep to-ice",
    iconBg: "bg-ocean-deep/20",
    iconColor: "text-ocean-deep",
    badge: "Most Popular",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24 lg:py-32 bg-gradient-to-b from-background to-frost">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-widest mb-4 block">
            Our Services
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-6">
            Transform Your{" "}
            <span className="text-ocean-deep">Recovery</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose from our range of science-backed therapies designed to optimize your physical and mental well-being.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              {/* Badge */}
              {service.badge && (
                <div className="absolute top-4 right-4 bg-ocean-deep text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  {service.badge}
                </div>
              )}

              {/* Icon */}
              <div className={`${service.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110`}>
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                {service.description}
              </p>

              {/* Duration */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Clock className="w-4 h-4" />
                <span>{service.duration}</span>
              </div>

              {/* Benefits */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.benefits.slice(0, 2).map((benefit, i) => (
                  <span
                    key={i}
                    className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                  >
                    {benefit}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Link to="/services">
                <Button variant="ghost" className="group/btn p-0 h-auto text-accent hover:text-accent/80">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </Link>

              {/* Decorative gradient */}
              <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link to="/services">
            <Button variant="ocean" size="lg">
              View All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};