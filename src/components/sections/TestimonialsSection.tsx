import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Professional Athlete",
    content: "Chill Thrive has transformed my recovery routine. The ice bath sessions have significantly reduced my muscle soreness and improved my performance on the field.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Yoga Instructor",
    content: "The combination of steam and ice therapy here is incredible. It's become an essential part of my self-care routine. The staff is so professional and welcoming.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Amit Verma",
    role: "Tech Entrepreneur",
    content: "As someone who sits at a desk all day, the jacuzzi therapy has been a game-changer for my back pain. Plus, it's the perfect way to destress after work.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "Marathon Runner",
    content: "The recovery combo packages are worth every penny. My post-run recovery time has been cut in half. This place understands what athletes need.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  },
];

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-gradient-to-b from-frost to-background">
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
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-6">
            What Our <span className="text-ocean-deep">Community</span> Says
          </h2>
          <p className="text-muted-foreground text-lg">
            Join hundreds of satisfied clients who have transformed their wellness journey with us.
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-card rounded-3xl p-8 md:p-12 shadow-card overflow-hidden">
            {/* Decorative quote */}
            <Quote className="absolute top-8 right-8 w-24 h-24 text-ice/10" />

            <div className="relative z-10">
              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-warmth fill-warmth" />
                ))}
              </div>

              {/* Content */}
              {/* Content */}
              <motion.blockquote
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-2xl text-foreground font-light leading-relaxed mb-8 flex-grow"
              >
                "{testimonials[currentIndex].content}"
              </motion.blockquote>

              {/* Navigation */}
              <div className="flex items-center justify-end">
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-2 rounded-full border border-border hover:bg-secondary transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2 rounded-full border border-border hover:bg-secondary transition-colors"
                  >
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>

            {/* Progress dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentIndex ? "w-8 bg-ocean-deep" : "bg-border"
                    }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mini testimonial cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {testimonials.slice(0, 3).map((testimonial, i) => (
            <div
              key={testimonial.id}
              className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${i === currentIndex
                ? "border-ice bg-ice/5"
                : "border-border hover:border-ice/50"
                }`}
              onClick={() => setCurrentIndex(i)}
            >
              <div className="flex items-center gap-3">
                {/* Removed name and image */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-warmth fill-warmth" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link to="/testimonials">
            <Button variant="outline" size="lg">
              View All Testimonials
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};