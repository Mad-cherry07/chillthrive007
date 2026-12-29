import { motion } from "framer-motion";



import { useEffect, useState } from "react";
import { fetchGallery } from "../../lib/api";

export const GallerySection = () => {
    const [galleryImages, setGalleryImages] = useState<any[]>([]);

    useEffect(() => {
        const loadImages = async () => {
            try {
                const data = await fetchGallery();
                if (data && data.length > 0) {
                    setGalleryImages(data);
                } else {
                    // Fallback or empty? content is cleaner if empty or we could keep hardcoded as default if DB is empty.
                    // But user wants to DELETE, so let's respect DB state even if empty.
                    // However, to avoid broken look on first load before they add anything, 
                    // maybe I should keep the hardcoded list as a default ONLY if the fetch returns nothing AND 
                    // we want to show something. But safer to just show what's in DB.
                    // actually, I'll keep the hardcoded array as a fallback CONSTANT in case we want to revert, 
                    // but for now set state to data.
                    setGalleryImages([]);
                }
            } catch (error) {
                console.error("Failed to load gallery", error);
            }
        };
        loadImages();
    }, []);

    // If no images in DB, show nothing or maybe a message? 
    // Or we can leave the hardcoded ones if DB is empty to prevent empty section on first run?
    // Let's rely on DB. If empty, section is hidden or empty grid.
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
                {galleryImages.length === 0 && (
                    <p className="mt-8 text-center text-muted-foreground">
                        Gallery photos are coming soon.
                    </p>
                )}
            </div>
        </section>
    );
};
