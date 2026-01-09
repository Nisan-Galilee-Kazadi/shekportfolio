import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Search, Rocket } from 'lucide-react';

const Portfolio = ({ activeTab }) => {
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        if (activeTab) {
            setFilter(activeTab);
        }
    }, [activeTab]);

    const projects = [
        { id: 1, cat: 'design', title: 'Cosmétique Brand', img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=1887&auto=format&fit=crop' },
        { id: 2, cat: 'photography', title: 'Nocturnal Streets', img: 'https://images.unsplash.com/photo-1601058268499-e52658b97987?q=80&w=1887&auto=format&fit=crop' },
        { id: 3, cat: 'design', title: 'Art Exhibition', img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop' },
        { id: 4, cat: 'photography', title: 'Natural Elegance', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop' },
        { id: 5, cat: 'design', title: 'Music App UI', img: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop' },
        { id: 6, cat: 'photography', title: 'Studio Portrait', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop' },
        { id: 7, cat: 'photography', title: 'Kinshasa Vibes', img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2070&auto=format&fit=crop' },
        { id: 8, cat: 'design', title: 'Minimalist Poster', img: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?q=80&w=2029&auto=format&fit=crop' },
        { id: 9, cat: 'photography', title: 'Sunset Magic', img: 'https://images.unsplash.com/photo-1470252649358-96f3c8024219?q=80&w=2070&auto=format&fit=crop' },
    ];

    const filteredProjects = projects.filter(p => filter === 'all' || p.cat === filter);

    return (
        <section id="portfolio" className="section-container bg-white dark:bg-dark py-32 transition-colors duration-300">
            <div className="flex flex-col items-center mb-20 text-center">
                <h4 className="text-primary font-black tracking-[0.4em] uppercase text-xs mb-4">GALERIE D'ART</h4>
                <h2 className="text-5xl md:text-6xl font-black mb-8 dark:text-white">PROJETS RÉCENTS<span className="text-primary">.</span></h2>

                {/* Filter Pills */}
                <div className="flex flex-wrap justify-center gap-4 bg-gray-100 dark:bg-gray-900 p-2 rounded-full overflow-hidden border border-gray-200 dark:border-gray-800">
                    {['all', 'design', 'photography'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-8 py-2 rounded-full text-xs font-black tracking-widest uppercase transition-all duration-300 ${filter === f
                                ? 'bg-primary text-dark shadow-lg scale-105'
                                : 'text-gray-400 dark:text-gray-500 hover:text-dark dark:hover:text-white'
                                }`}
                        >
                            {f === 'photography' ? 'Photographie' : f === 'design' ? 'Design' : 'Tout'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Masonry-like Grid */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode='popLayout'>
                    {filteredProjects.map((project) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ duration: 0.4 }}
                            key={project.id}
                            className="group relative aspect-square overflow-hidden rounded-3xl cursor-pointer bg-gray-200 dark:bg-gray-800"
                        >
                            <img
                                src={project.img}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                            />
                            <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center text-white backdrop-blur-sm px-6">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInHover={{ y: 0, opacity: 1 }}
                                    className="text-center"
                                >
                                    <span className="inline-block bg-primary text-dark text-[10px] font-black px-3 py-1 rounded-full mb-3 tracking-widest uppercase">
                                        {project.cat === 'photography' ? 'Photography' : 'Graphic Design'}
                                    </span>
                                    <h3 className="text-2xl font-black mb-4 tracking-tight leading-tight">{project.title}</h3>
                                    <div className="flex justify-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white text-dark flex items-center justify-center hover:bg-primary transition-colors">
                                            <Search size={18} />
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-white text-dark flex items-center justify-center hover:bg-primary transition-colors">
                                            <ExternalLink size={18} />
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            <div className="mt-20 text-center">
                <button className="btn-outline group">
                    VOIR PLUS SUR BEHANCE
                    <Rocket size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </section>
    );
};

export default Portfolio;
