import { motion } from "framer-motion";
import { CheckCircle, Home, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const BookingSuccess = () => {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />

            <main className="flex-grow flex items-center justify-center p-4 relative overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ocean-deep/10 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ice/10 rounded-full blur-3xl animate-pulse delay-1000" />
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 max-w-lg w-full bg-card/50 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl text-center"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <CheckCircle className="w-12 h-12 text-green-500" />
                    </motion.div>

                    <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Booking Confirmed!
                    </h1>

                    <p className="text-muted-foreground text-lg mb-8">
                        Your session has been successfully booked. A confirmation email with all the details has been sent to your inbox.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/">
                            <Button variant="ocean" size="lg" className="w-full sm:w-auto">
                                <Home className="w-4 h-4 mr-2" />
                                Return Home
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
};

export default BookingSuccess;
