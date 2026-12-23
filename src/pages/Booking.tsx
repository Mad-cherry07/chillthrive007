import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { fetchServices, createBooking } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Calendar, Clock, User, Mail, Phone, Sparkles, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const Booking = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { data: services } = useQuery({
        queryKey: ['services'],
        queryFn: fetchServices,
    });

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        serviceId: "",
        optionIndex: 0,
        date: "",
        time: "",
    });

    // Pre-fill from navigation state
    useEffect(() => {
        if (location.state?.serviceId) {
            setFormData(prev => ({
                ...prev,
                serviceId: location.state.serviceId,
                optionIndex: location.state.optionIndex || 0
            }));
        }
    }, [location.state]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createBooking({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                serviceId: formData.serviceId,
                serviceName: selectedService?.title || 'Unknown Service',
                date: formData.date,
                time: formData.time,
                duration: selectedOption?.duration || 'Unknown',
                price: selectedOption?.price || '0'
            });
            navigate("/booking-success");
        } catch (error) {
            toast.error("Failed to submit booking. Please try again.");
        }
    };

    const selectedService = services?.find((s: any) => s.id === formData.serviceId);
    const selectedOption = selectedService?.pricing[formData.optionIndex];

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />

            <main className="flex-grow pt-24 pb-12 relative overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-ocean-deep/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-ice/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-4xl mx-auto"
                    >
                        <div className="grid lg:grid-cols-5 gap-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

                            {/* Left Side - Order Summary */}
                            <div className="lg:col-span-2 bg-ocean-deep/90 p-8 text-white flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-6">
                                        <Sparkles className="w-5 h-5 text-ice" />
                                        <span className="text-sm font-medium uppercase tracking-wider text-ice">Summary</span>
                                    </div>

                                    {selectedService ? (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="space-y-6"
                                        >
                                            <div>
                                                <h3 className="text-2xl font-serif font-semibold mb-2">{selectedService.title}</h3>
                                                <p className="text-white/70 text-sm">{selectedService.subtitle}</p>
                                            </div>

                                            <div className="p-4 bg-white/10 rounded-xl border border-white/10">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-white/60 text-sm">Duration</span>
                                                    <span className="font-medium">{selectedOption?.duration}</span>
                                                </div>
                                                <div className="flex items-center justify-between text-xl font-bold text-ice">
                                                    <span>Total</span>
                                                    <span>{selectedOption?.price}</span>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                {selectedService.benefits.slice(0, 3).map((benefit: any, i: number) => (
                                                    <div key={i} className="flex items-start gap-2 text-sm text-white/80">
                                                        <CheckCircle className="w-4 h-4 text-ice shrink-0 mt-0.5" />
                                                        <span>{benefit.text}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <div className="text-white/50 italic">
                                            Select a service to see details.
                                        </div>
                                    )}
                                </div>

                                <div className="mt-8 text-xs text-white/40">
                                    * Cancellation supported up to 24h before appointment.
                                </div>
                            </div>

                            {/* Right Side - Form */}
                            <div className="lg:col-span-3 p-8 lg:p-12 bg-white/80 dark:bg-slate-900/80">
                                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Book Your Session</h2>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground flex items-center gap-2">
                                                <User className="w-4 h-4 text-muted-foreground" /> Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-ocean-deep/20 outline-none transition-all"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground flex items-center gap-2">
                                                <Phone className="w-4 h-4 text-muted-foreground" /> Phone
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-ocean-deep/20 outline-none transition-all"
                                                placeholder="+91 98765..."
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-muted-foreground" /> Email Address
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-ocean-deep/20 outline-none transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground flex items-center gap-2">
                                                <Sparkles className="w-4 h-4 text-muted-foreground" /> Service
                                            </label>
                                            <select
                                                name="serviceId"
                                                required
                                                value={formData.serviceId}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-ocean-deep/20 outline-none transition-all appearance-none"
                                            >
                                                <option value="">Select Service</option>
                                                {services?.map((s: any) => (
                                                    <option key={s.id} value={s.id}>{s.title}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-muted-foreground" /> Duration
                                            </label>
                                            <select
                                                name="optionIndex"
                                                value={formData.optionIndex}
                                                onChange={e => setFormData(prev => ({ ...prev, optionIndex: parseInt(e.target.value) }))}
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-ocean-deep/20 outline-none transition-all appearance-none"
                                                disabled={!selectedService}
                                            >
                                                {selectedService?.pricing.map((p: any, i: number) => (
                                                    <option key={i} value={i}>{p.duration} - {p.price}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-muted-foreground" /> Preferred Date
                                            </label>
                                            <input
                                                type="date"
                                                name="date"
                                                required
                                                min={new Date().toISOString().split('T')[0]}
                                                value={formData.date}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-ocean-deep/20 outline-none transition-all"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-muted-foreground" /> Preferred Time
                                            </label>
                                            <input
                                                type="time"
                                                name="time"
                                                required
                                                value={formData.time}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-ocean-deep/20 outline-none transition-all"
                                            />
                                        </div>
                                    </div>

                                    <Button type="submit" variant="ocean" size="lg" className="w-full mt-4">
                                        Confirm Booking
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Booking;
