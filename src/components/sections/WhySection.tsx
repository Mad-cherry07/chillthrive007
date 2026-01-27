import { motion } from "framer-motion";
import { FlaskConical, ShieldCheck, Heart, Users } from "lucide-react";

const features = [
  {
    icon: FlaskConical,
    title: "Science-Backed Recovery",
    description: "Our therapies are grounded in research and proven to deliver real results for athletes and wellness seekers alike.",
  },
  {
    icon: ShieldCheck,
    title: "Trained Professionals",
    description: "Our certified therapists guide you through each session, ensuring safety and maximizing therapeutic benefits.",
  },
  {
    icon: Heart,
    title: "Hygienic & Premium Setup",
    description: "State-of-the-art facilities with rigorous hygiene protocols. Your health and comfort are our top priorities.",
  },
  {
    icon: Users,
    title: "Community-Driven Wellness",
    description: "Join a supportive community of like-minded individuals on their journey to optimal health and peak performance.",
  },
];

export const WhySection = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-ocean-deep relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-ice/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-ice font-medium text-sm uppercase tracking-widest mb-4 block">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-white mb-6 leading-tight">
              The <span className="text-ice">Chill Thrive</span> Difference
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              We're not just another wellness center. We're your partners in building resilience, 
              optimizing recovery, and unlocking your body's full potential through the ancient 
              wisdom of hot and cold therapy.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "5+", label: "Years Experience" },
                { value: "1000+", label: "Happy Clients" },
                { value: "15+", label: "Therapy Sessions" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-ice mb-1">{stat.value}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-ice/20 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-ice" />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{feature.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};