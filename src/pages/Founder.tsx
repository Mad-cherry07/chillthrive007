import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Quote, Heart, Users, Sparkles, Target } from "lucide-react";

// Placeholder image from Unsplash for the founder
const FOUNDER_IMAGE = "/founder.png";

export default function Founder() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-24 pb-16">
                {/* Hero Section */}
                <section className="container mx-auto px-4 lg:px-8 mb-24">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="w-full lg:w-1/2 relative"
                        >
                            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                                <img
                                    src={FOUNDER_IMAGE}
                                    alt="Founder of Chill Thrive"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Decorative background element */}
                            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-ocean-deep/20 rounded-2xl z-0 hidden lg:block" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="w-full lg:w-1/2 space-y-8"
                        >
                            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-ocean-deep leading-tight">
                                Meet the <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">
                                    Visionary
                                </span>
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                "Wellness isn't just a practice; it's a return to yourself. I founded Chill Thrive to create a sanctuary where recovery meets rejuvenation."
                            </p>
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-ocean-deep">Saurav Jhawar</h3>
                                <p className="text-teal-600 font-medium">Founder & Wellness Director</p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* The Story */}
                <section className="bg-secondary/20 py-24 mb-24 relative overflow-hidden">
                    <div className="container mx-auto px-4 lg:px-8 relative z-10">
                        <div className="max-w-4xl mx-auto text-center space-y-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <h2 className="text-4xl font-serif font-bold text-ocean-deep mb-8 relative inline-block">
                                    The Journey
                                    <span className="absolute bottom-0 left-0 w-full h-1 bg-teal-500/30 rounded-full"></span>
                                </h2>
                                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed text-left">
                                    <p>
                                        My journey into wellness began not as a profession, but as a personal necessity. After years of high-pressure corporate life, I found myself burned out, disconnected, and physically exhausted. I tried everything to recover—diet changes, exercise regimens, supplements—but true restoration remained elusive.
                                    </p>
                                    <p>
                                        It wasn't until I discovered the ancient practices of contrast therapy—alternating between heat and cold—that I felt a shift. The extreme cold woke up my nervous system, while the heat allowed me to finally release tension I'd been holding for years. It was transformative.
                                    </p>
                                    <p>
                                        I realized that modern life demands a deep, intentional pause. Chill Thrive was born from this vision: to bring accessible, science-backed recovery methods to our community in a space that feels like a retreat, not a clinic.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Mission & Values */}
                <section className="container mx-auto px-4 lg:px-8 mb-24">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif font-bold text-ocean-deep mb-4">Our Mission & Values</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            We exist to empower you to reclaim your vitality through the power of elemental therapy.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: Heart,
                                title: "Holistic Wellness",
                                desc: "Looking at the whole person—mind, body, and spirit—in every treatment."
                            },
                            {
                                icon: Users,
                                title: "Community",
                                desc: "Creating a safe, welcoming space where everyone belongs and connects."
                            },
                            {
                                icon: Sparkles,
                                title: "Excellence",
                                desc: "Committing to the highest standards of cleanliness, safety, and service."
                            },
                            {
                                icon: Target,
                                title: "Transformation",
                                desc: "Believing in the body's innate ability to heal and thrive given the right tools."
                            }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 dark:border-zinc-800 text-center group"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <item.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Quote Section */}
                <section className="container mx-auto px-4 lg:px-8 mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-ocean-deep rounded-3xl p-12 lg:p-20 relative overflow-hidden text-center"
                    >
                        <Quote className="absolute top-10 left-10 w-24 h-24 text-white/5" />
                        <Quote className="absolute bottom-10 right-10 w-24 h-24 text-white/5 rotate-180" />

                        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                            <h2 className="text-2xl lg:text-4xl font-serif font-medium text-white leading-relaxed">
                                "We don't just want you to survive your week. We want you to thrive in your life. That's the Chill Thrive promise."
                            </h2>
                            <div className="w-16 h-1 bg-teal-500 mx-auto rounded-full" />
                            <p className="text-teal-100 font-medium tracking-wide uppercase">Saurav Jhawar, Founder</p>
                        </div>
                    </motion.div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
