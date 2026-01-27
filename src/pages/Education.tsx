import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Snowflake, Flame, RefreshCw, AlertTriangle, Check, X } from "lucide-react";

export default function Education() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-24 pb-16">
                {/* Hero Section */}
                <section className="container mx-auto px-4 lg:px-8 mb-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl mx-auto space-y-6"
                    >
                        <h1 className="text-5xl lg:text-7xl font-serif font-bold text-ocean-deep leading-tight">
                            The Science of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">
                                Recovery
                            </span>
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                            Learn about the proven benefits behind our therapeutic treatments.
                        </p>
                    </motion.div>
                </section>

                {/* Cold Therapy Section */}
                <section className="container mx-auto px-4 lg:px-8 mb-24">
                    <div className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/10 dark:to-transparent rounded-3xl p-8 lg:p-12 border border-blue-100 dark:border-blue-900">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-2xl text-blue-600 dark:text-blue-400">
                                <Snowflake className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-ocean-deep">Cold Therapy: The Ice Bath Science</h2>
                        </div>

                        <p className="text-lg text-muted-foreground mb-8">
                            Cold water immersion (CWI) has been practiced for centuries and is now backed by modern science. When you immerse your body in cold water (typically 50-59°F), several physiological responses occur:
                        </p>

                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { title: "Vasoconstriction", desc: "Blood vessels constrict, reducing inflammation and swelling in muscles." },
                                { title: "Norepinephrine Release", desc: "Up to 530% increase, improving focus, attention, and mood." },
                                { title: "Dopamine Boost", desc: "Studies show a 250% increase lasting 2-3 hours post-immersion." },
                                { title: "Brown Fat Activation", desc: "Increases metabolism and heat production." }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="bg-white dark:bg-card p-6 rounded-xl shadow-sm border border-gray-100 dark:border-border"
                                >
                                    <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Heat Therapy Section */}
                <section className="container mx-auto px-4 lg:px-8 mb-24">
                    <div className="bg-gradient-to-br from-orange-50 to-white dark:from-orange-900/10 dark:to-transparent rounded-3xl p-8 lg:p-12 border border-orange-100 dark:border-orange-900">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 bg-orange-100 dark:bg-orange-900/30 rounded-2xl text-orange-600 dark:text-orange-400">
                                <Flame className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-ocean-deep">Heat Therapy: Jacuzzi & Steam Benefits</h2>
                        </div>

                        <p className="text-lg text-muted-foreground mb-8">
                            Heat therapy increases blood flow, relaxes muscles, and triggers the release of heat shock proteins that help repair cellular damage:
                        </p>

                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { title: "Vasodilation", desc: "Blood vessels expand, improving circulation and nutrient delivery." },
                                { title: "Muscle Relaxation", desc: "Heat reduces muscle spasms and increases flexibility." },
                                { title: "Detoxification", desc: "Sweating eliminates toxins through the skin." },
                                { title: "Stress Reduction", desc: "Promotes parasympathetic nervous system activation." }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="bg-white dark:bg-card p-6 rounded-xl shadow-sm border border-gray-100 dark:border-border"
                                >
                                    <h3 className="text-xl font-semibold text-orange-600 dark:text-orange-400 mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contrast Therapy Section */}
                <section className="container mx-auto px-4 lg:px-8 mb-24">
                    <div className="bg-gradient-to-br from-purple-50 to-white dark:from-purple-900/10 dark:to-transparent rounded-3xl p-8 lg:p-12 border border-purple-100 dark:border-purple-900">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-2xl text-purple-600 dark:text-purple-400">
                                <RefreshCw className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-ocean-deep">Contrast Therapy: The Best of Both Worlds</h2>
                        </div>

                        <p className="text-lg text-muted-foreground mb-8">
                            Alternating between hot and cold creates a "pumping" action in blood vessels, maximizing recovery benefits:
                        </p>

                        <ul className="grid md:grid-cols-2 gap-4 list-disc pl-5 marker:text-purple-500">
                            {[
                                "Enhanced lymphatic drainage and reduced edema",
                                "Accelerated recovery from exercise-induced muscle damage",
                                "Improved immune system function",
                                "Mental resilience and stress adaptation"
                            ].map((item, idx) => (
                                <li key={idx} className="text-lg text-muted-foreground p-2">{item}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Myths vs Facts */}
                <section className="container mx-auto px-4 lg:px-8 mb-24">
                    <h2 className="text-4xl font-serif font-bold text-center text-ocean-deep mb-12">Myths vs Facts</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-red-50 dark:bg-red-900/10 p-8 rounded-2xl border border-red-100 dark:border-red-900">
                            <div className="flex items-center gap-2 mb-4 text-red-600 font-bold">
                                <X className="w-6 h-6" />
                                <h3>Myth</h3>
                            </div>
                            <p className="font-semibold mb-2">Ice baths are dangerous</p>
                            <p className="text-muted-foreground text-sm">Fact: When done properly under guidance, cold immersion is safe for most healthy adults. We always assess your health before sessions.</p>
                        </div>

                        <div className="bg-red-50 dark:bg-red-900/10 p-8 rounded-2xl border border-red-100 dark:border-red-900">
                            <div className="flex items-center gap-2 mb-4 text-red-600 font-bold">
                                <X className="w-6 h-6" />
                                <h3>Myth</h3>
                            </div>
                            <p className="font-semibold mb-2">More time is always better</p>
                            <p className="text-muted-foreground text-sm">Fact: Research shows 2-3 minutes of cold exposure provides significant benefits. Longer isn't always better.</p>
                        </div>

                        <div className="bg-green-50 dark:bg-green-900/10 p-8 rounded-2xl border border-green-100 dark:border-green-900">
                            <div className="flex items-center gap-2 mb-4 text-green-600 font-bold">
                                <Check className="w-6 h-6" />
                                <h3>Fact</h3>
                            </div>
                            <p className="font-semibold mb-2">Consistency matters most</p>
                            <p className="text-muted-foreground text-sm">Regular sessions (2-3x per week) provide cumulative benefits for mental and physical health.</p>
                        </div>
                    </div>
                </section>

                {/* Disclaimer */}
                <section className="container mx-auto px-4 lg:px-8">
                    <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start">
                        <AlertTriangle className="w-8 h-8 text-yellow-600 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold text-yellow-800 dark:text-yellow-200 mb-2">Medical Disclaimer</h4>
                            <p className="text-sm text-yellow-700 dark:text-yellow-300/80 leading-relaxed">
                                The information provided is for educational purposes only and is not intended as medical advice. Always consult with a healthcare professional before starting any new wellness regimen. Cold and heat therapies may not be suitable for individuals with certain medical conditions including cardiovascular issues, pregnancy, or Raynaud's disease.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
