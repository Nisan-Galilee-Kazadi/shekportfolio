import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = ({ onExplore, artistName }) => {
    return (
        <section id="hero" className="relative min-h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-gray-100 dark:bg-dark transition-colors duration-300">
            {/* Left Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-10 md:px-24 pt-24 pb-12 lg:py-0 z-10 bg-white dark:bg-transparent transition-colors duration-300">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl font-bold dark:text-white mb-2 tracking-widest">HI THERE!</h2>
                    <h1 className="text-6xl md:text-8xl font-black mb-4 leading-none uppercase">
                        {artistName ? artistName.split(' ')[0] : 'Shek'} <br />
                        <span className="text-primary">{artistName ? artistName.split(' ')[1] : 'Mpoyi'}</span>
                    </h1>
                    <div className="inline-flex items-center gap-2 bg-primary/10 border-l-4 border-primary px-4 py-2 mb-8">
                        <span className="text-xs font-black tracking-[0.2em] text-dark dark:text-primary uppercase">
                            INFOGRAPHE • PHOTOGRAPHE
                        </span>
                    </div>

                    <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-lg leading-relaxed text-lg">
                        Passionné par l'image sous toutes ses formes. Je transforme vos idées en visuels percutants et capture vos moments les plus précieux avec une signature unique.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5">
                        <button
                            onClick={() => onExplore('photography')}
                            className="btn-primary"
                        >
                            PHOTOGRAPHIE
                            <ArrowDown size={18} className="animate-bounce" />
                        </button>
                        <button
                            onClick={() => onExplore('design')}
                            className="btn-outline"
                        >
                            DESIGN
                            <ArrowDown size={18} className="animate-bounce" />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Right Image Container */}
            <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen bg-gray-200 dark:bg-gray-800 relative overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5 }}
                    className="w-full h-full"
                >
                    <img
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop"
                        alt={artistName}
                        className="w-full h-full object-cover filter grayscale active:grayscale-0 hover:grayscale-0 transition-all duration-1000"
                    />
                    {/* Artistic Overlays */}
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white dark:from-dark to-transparent hidden lg:block"></div>
                    <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white dark:from-dark to-transparent lg:hidden"></div>
                    <div className="absolute bottom-10 left-10 text-white/20 text-7xl md:text-9xl font-black select-none pointer-events-none ">
                        Mr. SHEK
                    </div>
                </motion.div>
            </div>

            {/* Mobile Scroll Indicator */}
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 lg:hidden flex flex-col items-center gap-2 z-20">
                <span className="text-[10px] font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase">Scroll</span>
                <div className="w-[1px] h-12 bg-primary animate-pulse"></div>
            </div>
        </section>
    );
};

export default Hero;
