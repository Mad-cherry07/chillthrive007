import { motion } from "framer-motion";



import { useEffect, useState } from "react";
import { fetchGallery } from "../../lib/api";

const uploadedGalleryImages = [
    { src: "1769271204591-636493046.jpeg", alt: "Guest enjoying a cold plunge", category: "Cold immersion" },
    { src: "1769271538357-200789615.jpeg", alt: "A calm steam bath session", category: "Steam therapy" },
    { src: "1769432336084-65940311.jpeg", alt: "Chill Thrive hydrotherapy space", category: "Our sanctuary" },
    { src: "1769432786453-603795747.jpeg", alt: "Chill Thrive wellness facilities", category: "Our sanctuary" },
    { src: "1769448950776-280851937.jpeg", alt: "Chill Thrive welcome area", category: "At Chill Thrive" },
    { src: "1769453042630-155272720.webp", alt: "Guests enjoying the recovery pools", category: "Cold immersion" },
    { src: "1769453054264-470663559.webp", alt: "Outdoor cold plunge session", category: "Cold immersion" },
    { src: "1769453067546-96122417.jpeg", alt: "Guest relaxing in the ice bath", category: "Cold immersion" },
    { src: "1769453083596-701853970.webp", alt: "Cold plunge at Chill Thrive", category: "Cold immersion" },
    { src: "jacuzzi-therapy.jpg", alt: "Relaxing jacuzzi therapy", category: "Jacuzzi therapy" },
].map((image) => ({
    ...image,
    src: `https://ewaleviionoxsodttzlq.supabase.co/storage/v1/object/public/chill-thrive-assets/uploads/${image.src}`,
}));

export const GallerySection = () => {
    const [galleryImages, setGalleryImages] = useState<any[]>(uploadedGalleryImages);

    useEffect(() => {
        const loadImages = async () => {
            try {
                const data = await fetchGallery();
                if (data && data.length > 0) {
                    setGalleryImages(data);
                }
            } catch (error) {
                console.error("Failed to load gallery", error);
            }
        };
        loadImages();
    }, []);

    return (
        <section id="gallery" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-ocean-deep dark:text-white mb-6">
                            Our Sanctuary
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Step into a space designed for total recovery and rejuvenation.
                            Explore our state-of-the-art facilities.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryImages.map((image, index) => (
                        <motion.div
                            key={image.id || index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative cursor-pointer overflow-hidden rounded-3xl"
                        >
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={image.src.startsWith('http') || image.src.startsWith('/') ? image.src : `/${image.src}`}
                                    alt={image.alt}
                                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="absolute bottom-0 left-0 p-6 w-full">
                                    <span className="inline-block px-3 py-1 mb-2 text-xs font-medium text-white bg-white/20 backdrop-blur-md rounded-full">
                                        {image.category}
                                    </span>
                                    <h3 className="text-xl font-semibold text-white">{image.alt}</h3>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
