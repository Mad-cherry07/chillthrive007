import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Clock,
  Check,
  ArrowRight,
  Snowflake,
  Sparkles,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useQuery } from "@tanstack/react-query";
import { fetchServices, fetchCombos } from "@/lib/api";
import { getIcon } from "@/lib/icons";
import { useNavigate, useLocation } from "react-router-dom";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Services = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const ensureList = (data: any) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const { data: services, isLoading: servicesLoading, error: servicesError } = useQuery({
    queryKey: ['services'],
    queryFn: fetchServices,
  });

  const { data: combos, isLoading: combosLoading, error: combosError } = useQuery({
    queryKey: ['combos'],
    queryFn: fetchCombos,
  });

  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: number }>({});

  // Handle hash scrolling when page loads or hash changes
  useEffect(() => {
    if (location.hash && !servicesLoading && !combosLoading) {
      // Wait a bit for content to render
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
    }
  }, [location.hash, servicesLoading, combosLoading]);

  const handleOptionSelect = (serviceId: string, index: number) => {
    setSelectedOptions(prev => ({ ...prev, [serviceId]: index }));
  };

  const handleBook = (service: any) => {
    const selectedIndex = selectedOptions[service.id] ?? service.pricing.findIndex((p: any) => p.popular) ?? 0;
    // const option = service.pricing[selectedIndex];
    // toast.success(`Booking request sent for ${service.title} (${option.duration}) - ${option.price}`);
    navigate("/booking", {
      state: {
        serviceId: service.id,
        optionIndex: selectedIndex
      }
    });
  };

  if (servicesLoading || combosLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (servicesError || combosError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-red-500">
        Error loading data. Please try again later.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-ocean-deep to-ocean-mid relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-ice/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-ice font-medium text-sm uppercase tracking-widest mb-4 block">
              Our Services
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-white mb-6">
              Premium Wellness{" "}
              <span className="text-ice">Therapies</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl">
              Science-backed recovery solutions designed to optimize your physical
              performance and mental well-being.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Individual Services */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-24"
          >
            {services?.map((service: any, index: number) => {
              const Icon = getIcon(service.icon);
              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  variants={itemVariants}
                  className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                    }`}
                >
                  {/* Image */}
                  <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <div className="relative rounded-3xl overflow-hidden shadow-card group">
                      <img
                        src={service.image}
                        alt={service.title}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = service.id === 'jacuzzi'
                            ? 'https://ewaleviionoxsodttzlq.supabase.co/storage/v1/object/public/chill-thrive-assets/uploads/jacuzzi-therapy.jpg'
                            : '/placeholder.svg';
                        }}
                        className="w-full h-80 lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20`} />

                      {/* Floating Icon */}
                      <div className={`absolute top-6 left-6 ${service.iconBg} p-4 rounded-2xl backdrop-blur-sm`}>
                        <Icon className={`w-8 h-8 ${service.iconColor}`} />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                    <span className="text-accent font-medium text-sm uppercase tracking-widest mb-3 block">
                      {service.subtitle}
                    </span>
                    <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground text-lg mb-4">
                      {service.description}
                    </p>
                    <p className="text-muted-foreground mb-8">
                      {service.longDescription}
                    </p>

                    {ensureList(service.features).length > 0 && (
                      <div className="mb-8 space-y-2">
                        {ensureList(service.features).map((feature: string, i: number) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className={`w-1.5 h-1.5 ${service.accentColor ? `bg-${service.accentColor}` : 'bg-foreground'} rotate-45`} />
                            <span className="text-sm font-medium text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Benefits Grid */}
                    <div className="grid sm:grid-cols-2 gap-3 mb-8">
                      {service.benefits.map((benefit: any, i: number) => {
                        const BenefitIcon = getIcon(benefit.icon);
                        return (
                          <div key={i} className="flex items-center gap-3 bg-secondary/50 rounded-xl p-3">
                            <div className={`${service.iconBg} p-2 rounded-lg`}>
                              <BenefitIcon className={`w-4 h-4 ${service.iconColor}`} />
                            </div>
                            <span className="text-sm text-foreground">{benefit.text}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Pricing Options */}
                    <div className="bg-card rounded-2xl p-6 shadow-card mb-6">
                      <h3 className="font-serif text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-accent" />
                        Session Options
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {service.pricing.map((option: any, i: number) => {
                          const effectiveSelectedIndex = selectedOptions[service.id] ?? service.pricing.findIndex((p: any) => p.popular) ?? 0;
                          const isActive = effectiveSelectedIndex === i;
                          return (
                            <button
                              type="button"
                              key={i}
                              onClick={() => handleOptionSelect(service.id, i)}
                              aria-pressed={isActive}
                              className={`relative border rounded-xl p-4 text-left transition-all cursor-pointer ${isActive
                                ? "border-accent bg-accent/10 shadow-md ring-1 ring-accent"
                                : "border-border hover:border-accent/50 hover:bg-accent/5"
                                }`}
                            >
                              {option.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] sm:text-xs font-medium px-3 py-1 rounded-full z-10">
                                  Recommended
                                </div>
                              )}
                              {option.originalPrice && (
                                <div className="absolute -top-3 right-2 bg-ocean-deep text-white text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-md z-10">
                                  {Math.round(((parseInt(option.originalPrice.replace(/[^0-9]/g, '')) - parseInt(option.price.replace(/[^0-9]/g, ''))) / parseInt(option.originalPrice.replace(/[^0-9]/g, ''))) * 100)}% OFF
                                </div>
                              )}
                              <div className="text-center pt-2">
                                <p className="text-muted-foreground text-xs sm:text-sm mb-1">{option.duration}</p>
                                <div className="flex flex-col items-center">
                                  <p className="font-serif text-xl sm:text-2xl font-bold text-foreground leading-tight">{option.price}</p>
                                  {option.originalPrice && (
                                    <p className="text-xs sm:text-sm text-muted-foreground line-through opacity-70">
                                      {option.originalPrice}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Button
                      variant="ocean"
                      size="lg"
                      className="w-full sm:w-auto"
                      onClick={() => handleBook(service)}
                    >
                      Book {service.title}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Combo Packages Section */}
      <section id="combos" className="py-20 lg:py-28 bg-gradient-to-b from-frost to-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-accent font-medium text-sm uppercase tracking-widest mb-4 block">
              Best Value
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mb-6">
              Combo <span className="text-ocean-deep">Packages</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Experience the synergistic benefits of combined therapies with our
              specially curated packages at exclusive prices.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {combos?.map((combo: any) => (
              <motion.div
                key={combo.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all overflow-hidden group"
              >
                {/* Badge */}
                {combo.badge && (
                  <div className="absolute top-4 right-4 bg-ocean-deep text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    {combo.badge}
                  </div>
                )}

                {/* Icon */}
                <div className="bg-ocean-deep/10 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
                  <Sparkles className="w-7 h-7 text-ocean-deep" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                  {combo.title}
                </h3>

                {/* Services Included */}
                <div className="space-y-2 mb-6">
                  {ensureList(combo.services).map((item: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-accent" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Features (Pointed Keywords) */}
                {ensureList(combo.features).length > 0 && (
                  <div className="space-y-2 mb-6 pt-4 border-t border-border">
                    {ensureList(combo.features).map((feature: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-accent rotate-45" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Duration */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Clock className="w-4 h-4" />
                  <span>{combo.duration}</span>
                </div>

                {/* Pricing */}
                <div className="border-t border-border pt-4 mb-4">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-serif text-2xl font-bold text-foreground">
                      {combo.discountedPrice}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      {combo.originalPrice}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-accent">{combo.savings}</span>
                </div>

                {/* CTA */}
                <Button
                  variant="ocean"
                  className="w-full"
                  onClick={() => navigate('/booking')}
                >
                  Book Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                {/* Decorative gradient */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-ocean-deep to-ice opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ / Additional Info */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-ocean-deep to-ocean-mid rounded-3xl p-8 lg:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 right-0 w-96 h-96 bg-ice/30 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <Snowflake className="w-12 h-12 text-ice mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-4">
                Ready to Start Your Recovery Journey?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Book your first session today and experience the transformative
                power of premium wellness therapy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" onClick={() => navigate('/booking')}>
                  Book a Session
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="heroOutline" size="lg" onClick={() => navigate('/#contact')}>
                  Contact Us
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
