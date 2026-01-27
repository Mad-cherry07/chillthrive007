import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Reusing data for now - in a real app this might come from an API or shared file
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
    {
        id: 5,
        name: "Vikram Malhotra",
        role: "Crossfit Coach",
        content: "I recommend Chill Thrive to all my clients. The contrast therapy is exactly what high-intensity athletes need for optimal recovery.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    },
    {
        id: 6,
        name: "Ananya Gupta",
        role: "Wellness Enthusiast",
        content: "A sanctuary in the middle of the city. The facilities are pristine and the vibe is so calming. I leave feeling like a new person every time.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
};

const Testimonials = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-32 pb-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-accent font-medium text-sm uppercase tracking-widest mb-4 block">
                            Community Stories
                        </span>
                        <h1 className="font-serif text-4xl md:text-6xl font-semibold text-foreground mb-6">
                            Real Results, <span className="text-ocean-deep">Real People</span>
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Discover how Chill Thrive is helping people achieve their peak performance and wellness goals.
                        </p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                    >
                        {testimonials.map((testimonial) => (
                            <motion.div
                                key={testimonial.id}
                                variants={itemVariants}
                                className="bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all border border-border/50 hover:border-accent/30 group"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <Quote className="w-8 h-8 text-accent/20 group-hover:text-accent/40 transition-colors" />
                                    <div className="flex gap-0.5">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 text-warmth fill-warmth" />
                                        ))}
                                    </div>
                                </div>

                                <p className="text-foreground/80 mb-6 leading-relaxed">
                                    "{testimonial.content}"
                                </p>

                                <div className="flex items-center gap-3">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full object-cover ring-2 ring-background group-hover:ring-accent/20 transition-all"
                                    />
                                    <div>
                                        <h4 className="font-semibold text-foreground text-sm">{testimonial.name}</h4>
                                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Testimonials;
