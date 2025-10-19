import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const FeaturedCreators = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const sliderImages = [
        '/slider-1.png',
        '/slider-2.png',
        '/slider-3.png',
        '/slider-4.png',
        '/slider-5.png',
        '/slider-6.png',
        '/slider-7.png',
        '/slider-8.png',
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8 sm:mb-12 mt-8 sm:mt-12"
        >
            {/* Desktop View - 3 Images */}
            <div className="hidden md:grid md:grid-cols-3 gap-6">
                {sliderImages.map((image, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + 0.4 }}
                        whileHover={{ scale: 1.02 }}
                        className="relative group cursor-pointer"
                        data-testid={`slider-desktop-${index}`}
                    >
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
                            <motion.img 
                                src={image}
                                alt={`Featured ${index + 1}`}
                                className="w-full h-full object-cover"
                                animate={{ 
                                    scale: [1, 1.1, 1],
                                    x: [0, 10, 0]
                                }}
                                transition={{ 
                                    duration: 12,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: index * 0.5
                                }}
                            />
                            <motion.div 
                                className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent group-hover:from-black/60 transition-all duration-300"
                                animate={{
                                    opacity: [0.6, 1, 0.6]
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            ></motion.div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Mobile Slider */}
            <div className="relative md:hidden">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0, x: 300 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -300 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0"
                            data-testid={`slider-mobile-${currentSlide}`}
                        >
                            <div className="relative h-full rounded-2xl overflow-hidden bg-gray-100">
                                <motion.img 
                                    src={sliderImages[currentSlide]}
                                    alt={`Featured ${currentSlide + 1}`}
                                    className="w-full h-full object-cover"
                                    animate={{ 
                                        scale: [1, 1.08, 1],
                                        x: [0, -8, 0]
                                    }}
                                    transition={{ 
                                        duration: 10,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                />
                                <motion.div 
                                    className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                                    animate={{
                                        opacity: [0.7, 1, 0.7]
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                ></motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Navigation Buttons */}
                <motion.button
                    onClick={prevSlide}
                    data-testid="button-slider-prev"
                    whileHover={{ scale: 1.1, x: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/30 backdrop-blur-md rounded-full p-3 z-30 hover:bg-pink-500/80 transition-all shadow-lg"
                    style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)' }}
                    aria-label="Previous slide"
                >
                    <ChevronLeft className="w-6 h-6 text-white drop-shadow-lg" strokeWidth={2.5} />
                </motion.button>
                <motion.button
                    onClick={nextSlide}
                    data-testid="button-slider-next"
                    whileHover={{ scale: 1.1, x: 2 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/30 backdrop-blur-md rounded-full p-3 z-30 hover:bg-pink-500/80 transition-all shadow-lg"
                    style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)' }}
                    aria-label="Next slide"
                >
                    <ChevronRight className="w-6 h-6 text-white drop-shadow-lg" strokeWidth={2.5} />
                </motion.button>

                {/* Slider Dots */}
                <div className="flex justify-center mt-4 space-x-2">
                    {sliderImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            data-testid={`button-slider-dot-${index}`}
                            className={`h-2 rounded-full transition-all ${
                                index === currentSlide ? 'bg-pink-500 w-6' : 'bg-gray-300 w-2'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default FeaturedCreators;
